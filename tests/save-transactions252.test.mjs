import test from 'node:test';
import assert from 'node:assert/strict';
import {writeSaveSlot,readSaveSlot,listSaveSlots,deleteSaveSlot,readRecoverySave,readLifetimeProfile,mirrorSaveSlot,LIFETIME_RECORD_ID,FALLBACK_PREFIX} from '../src/save-system.mjs';
import {emptyProfile23,PROFILE_KEY23} from '../src/progression-v23.mjs';
const state=x=>({version:1,x,room:0,clues:[],items:[],talked:[],solved:[]});
const profile=(fact)=>({...emptyProfile23(),facts:[fact]});
function storage(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),m};}
function database(){
 const records=new Map();let fail=false;let transactions=0;
 const db={objectStoreNames:{contains:()=>true},transaction(_name,mode){
  const staged=new Map([...records].map(([k,v])=>[k,structuredClone(v)]));let pending=0,closed=false,failed=false;
  const tx={objectStore(){
   function req(fn){const r={};pending++;queueMicrotask(()=>{
    if(!failed){try{r.result=fn();r.onsuccess?.();}catch(e){failed=true;r.error=e;r.onerror?.();tx.error=e;}}
    pending--;if(!pending&&!closed){closed=true;queueMicrotask(()=>{
     if(failed||mode==='readwrite'&&fail){fail=false;tx.onabort?.();return;}
     if(mode==='readwrite'){records.clear();for(const [k,v] of staged)records.set(k,v);transactions++;}
     tx.oncomplete?.();
    });}
   });return r;}
   return {get:k=>req(()=>structuredClone(staged.get(k))),getAll:()=>req(()=>Array.from(staged.values(),v=>structuredClone(v))),put:v=>req(()=>staged.set(v.id,structuredClone(v))),delete:k=>req(()=>staged.delete(k))};
  }};return tx;
 }};
 return {api:{open(){const r={};queueMicrotask(()=>{r.result=db;r.onsuccess?.();});return r;}},records,failNext(){fail=true},commits:()=>transactions};
}
const opts=(db,storage,now)=>({indexedDBApi:db.api,storage,now,installationId:'ME-1234567890ABCDEF1234'});
test('slot, lifetime record and recovery commit together and survive deletion of original slot',async()=>{
 const db=database(),s=storage();const a=await writeSaveSlot('slot-1',state(150),{...opts(db,s,100),lifetime23:profile('chapter-1')});assert.equal(a.backend,'IndexedDB');
 assert.equal(db.commits(),1);assert.equal(db.records.get('slot-1').state.x,150);assert.ok(db.records.get(LIFETIME_RECORD_ID).profile.facts.includes('chapter-1'));
 await writeSaveSlot('slot-2',state(250),{...opts(db,s,200),lifetime23:profile('chapter-2')});
 assert.deepEqual(new Set(db.records.get(LIFETIME_RECORD_ID).profile.facts),new Set(['chapter-1','chapter-2']));
 await deleteSaveSlot('slot-1',opts(db,s,300));await deleteSaveSlot('slot-2',opts(db,s,300));
 s.m.clear();assert.deepEqual((await listSaveSlots(opts(db,s,300))),[null,null,null]);assert.deepEqual(new Set((await readLifetimeProfile(opts(db,s,300))).facts),new Set(['chapter-1','chapter-2']));
});
test('older write in a different slot does not replace the latest recovery copy',async()=>{
 const db=database(),s=storage();
 await writeSaveSlot('slot-2',state(300),opts(db,s,300));
 await writeSaveSlot('slot-1',state(150),opts(db,s,150));
 assert.equal(db.records.get('recovery').recoveredFrom,'slot-2');
 assert.equal((await readRecoverySave(opts(db,s,400))).state.x,300);
});
test('a newer synchronous mirror blocks stale database writes',async()=>{
 const db=database(),s=storage();
 await writeSaveSlot('slot-1',state(100),opts(db,s,100));
 assert.ok(mirrorSaveSlot('slot-1',state(400),opts(db,s,400)));
 const stale=await writeSaveSlot('slot-1',state(200),opts(db,s,200));
 assert.equal(stale.ok,false);assert.equal(db.records.get('slot-1').state.x,100);
 assert.equal((await readSaveSlot('slot-1',opts(db,s,500))).state.x,400);
 assert.equal((await readRecoverySave(opts(db,s,500))).state.x,400);
});
test('aborted database transaction keeps both prior database state and rewards intact when fallback is blocked',async()=>{
 const db=database(),s=storage();await writeSaveSlot('slot-1',state(100),{...opts(db,s,100),lifetime23:profile('chapter-1')});
 db.failNext();const blocked={getItem:s.getItem,setItem(){throw Error('quota')},removeItem:s.removeItem};
 const result=await writeSaveSlot('slot-1',state(200),{...opts(db,blocked,200),lifetime23:profile('chapter-2')});
 assert.equal(result.ok,false);assert.equal(db.records.get('slot-1').state.x,100);
 assert.deepEqual(db.records.get(LIFETIME_RECORD_ID).profile.facts,['chapter-1']);
});
test('a separate IndexedDB provider is not served by a stale cached database',async()=>{
 const a=database(),b=database(),s=storage(),t=storage();
 await writeSaveSlot('slot-1',state(110),opts(a,s,100));await writeSaveSlot('slot-1',state(220),opts(b,t,200));
 assert.equal((await readSaveSlot('slot-1',opts(a,s,300))).state.x,110);
 assert.equal((await readSaveSlot('slot-1',opts(b,t,300))).state.x,220);
});
test('explicit null database API uses fallback even when global IndexedDB exists',async()=>{
 const db=database(),s=storage();globalThis.indexedDB=db.api;
 try{const r=await writeSaveSlot('slot-3',state(120),{...opts(db,s,100),indexedDBApi:null});assert.equal(r.backend,'LocalStorage fallback');assert.equal(db.records.size,0);}
 finally{delete globalThis.indexedDB;}
});
