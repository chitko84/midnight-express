import test from 'node:test';
import assert from 'node:assert/strict';
import {createLocalInstallationId,makeSaveEnvelope,validateSaveEnvelope,normalizeSlotId,parseImportedSave,exportSaveEnvelope,SAVE_SLOTS} from '../src/save-system.mjs';

function fakeStorage(){const data=new Map();return {getItem:k=>data.has(k)?data.get(k):null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k),data};}
const sample=()=>({version:1,avatar:'hero',playerName:'Traveller',x:135,room:0,midnight:false,clues:[],items:[],talked:[],solved:[],elapsed:20});

test('V10 installation ID is random, anonymous and stable in the same local storage',()=>{
 const storage=fakeStorage();let counter=0;const cryptoApi={randomUUID:()=>`12345678-1234-1234-1234-${String(++counter).padStart(12,'0')}`};
 const first=createLocalInstallationId(storage,cryptoApi),second=createLocalInstallationId(storage,cryptoApi);
 assert.match(first,/^ME-[A-F0-9]{20}$/);assert.equal(first,second);assert.equal(counter,1);
});

test('save envelopes preserve player progress and summary metadata',()=>{
 const env=makeSaveEnvelope('slot-2',sample(),'ME-1234567890ABCDEF1234',1234);
 assert.equal(env.id,'slot-2');assert.equal(env.summary.room,0);assert.equal(env.summary.playerName,'Traveller');assert.equal(env.updatedAt,1234);assert.deepEqual(env.state.clues,[]);
});

test('save envelope validation accepts supported V10 and legacy V9 envelope schema',()=>{
 const env=makeSaveEnvelope('slot-1',sample(),'ME-1234567890ABCDEF1234');
 assert.equal(validateSaveEnvelope(env).ok,true);
 assert.equal(validateSaveEnvelope({...env,schemaVersion:1}).ok,true);
});

test('save validation rejects wrong format, missing arrays and invalid room positions',()=>{
 const env=makeSaveEnvelope('slot-1',sample(),'ME-1234567890ABCDEF1234');
 assert.equal(validateSaveEnvelope({...env,format:'other'}).ok,false);
 assert.equal(validateSaveEnvelope({...env,state:{...env.state,items:null}}).ok,false);
 assert.equal(validateSaveEnvelope({...env,state:{...env.state,room:99}}).ok,false);
});

test('save slots are restricted to three named slots',()=>{
 assert.deepEqual(SAVE_SLOTS,['slot-1','slot-2','slot-3']);assert.equal(normalizeSlotId('slot-3'),'slot-3');assert.equal(normalizeSlotId('admin'),'slot-1');
});

test('JSON export can be imported without losing the state',()=>{
 const env=makeSaveEnvelope('slot-2',sample(),'ME-1234567890ABCDEF1234');
 const text=exportSaveEnvelope(env);const parsed=parseImportedSave(text);
 assert.equal(parsed.ok,true);assert.equal(parsed.envelope.state.playerName,'Traveller');assert.equal(parsed.envelope.id,'slot-2');
});

test('JSON import rejects malformed JSON and incompatible records',()=>{
 assert.equal(parseImportedSave('{broken').ok,false);
 assert.equal(parseImportedSave(JSON.stringify({format:'midnight-express-save',schemaVersion:2,state:{}})).ok,false);
});

test('IndexedDB adapter writes, reads, lists and deletes three-slot records with a recovery copy',async()=>{
 const stores=new Map();
 class FakeTransaction{
  constructor(db){this.db=db;this.pending=0;this.finished=false;}
  objectStore(name){const map=this.db.stores.get(name);const request=(fn)=>{const req={};this.pending++;queueMicrotask(()=>{try{req.result=fn();req.onsuccess?.();}catch(e){req.error=e;req.onerror?.();}this.pending--;if(this.pending===0&&!this.finished){this.finished=true;queueMicrotask(()=>this.oncomplete?.());}});return req;};return {put:v=>request(()=>{map.set(v.id,structuredClone(v));return v.id;}),get:k=>request(()=>map.has(k)?structuredClone(map.get(k)):undefined),getAll:()=>request(()=>[...map.values()].map(value=>structuredClone(value))),delete:k=>{map.delete(k);return {};}};}
 }
 class FakeDB{
  constructor(){this.stores=stores;this.objectStoreNames={contains:n=>stores.has(n)};}
  createObjectStore(n){stores.set(n,new Map());}
  transaction(){return new FakeTransaction(this);}
 }
 const fakeIDB={open(){const req={};queueMicrotask(()=>{req.result=new FakeDB();req.onupgradeneeded?.();req.onsuccess?.();});return req;}};
 const storage=fakeStorage();
 const {writeSaveSlot,readSaveSlot,listSaveSlots,deleteSaveSlot,readRecoverySave}=await import('../src/save-system.mjs');
 const written=await writeSaveSlot('slot-2',sample(),{indexedDBApi:fakeIDB,storage,installationId:'ME-1234567890ABCDEF1234',now:2000});
 assert.equal(written.ok,true);assert.equal(written.backend,'IndexedDB');
 const loaded=await readSaveSlot('slot-2',{indexedDBApi:fakeIDB,storage});assert.equal(loaded.state.playerName,'Traveller');
 const slots=await listSaveSlots({indexedDBApi:fakeIDB,storage});assert.equal(slots[1].id,'slot-2');assert.equal(slots.filter(Boolean).length,1);
 const recovery=await readRecoverySave({indexedDBApi:fakeIDB,storage});assert.equal(recovery.recoveredFrom,'slot-2');
 await deleteSaveSlot('slot-2',{indexedDBApi:fakeIDB,storage});assert.equal(await readSaveSlot('slot-2',{indexedDBApi:fakeIDB,storage}),null);assert.equal(await readRecoverySave({indexedDBApi:fakeIDB,storage}),null);
});

test('legacy V1–V9 LocalStorage checkpoint migrates into a local V10 slot and recovery backup',async()=>{
 const storage=fakeStorage();
 const {migrateLegacySave,readSaveSlot,readRecoverySave,listSaveSlots}=await import('../src/save-system.mjs');
 const result=await migrateLegacySave(JSON.stringify(sample()),{indexedDBApi:null,storage,installationId:'ME-1234567890ABCDEF1234'});
 assert.equal(result.migrated,true);assert.equal(result.backend,'LocalStorage fallback');
 const slot=await readSaveSlot('slot-1',{indexedDBApi:null,storage});assert.equal(slot.state.x,135);
 const recovery=await readRecoverySave({indexedDBApi:null,storage});assert.equal(recovery.recoveredFrom,'slot-1');
 assert.equal((await listSaveSlots({indexedDBApi:null,storage}))[0].id,'slot-1');
});
