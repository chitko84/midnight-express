import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {scene252,PAINTED252} from '../src/artwork-v252.mjs';
import {windowMotion,vestibuleLight} from '../src/vestibule-b01.mjs';
import {initial} from '../src/story.mjs';

test('Phase 1 Reflection artwork resolves all five presets with and without optional pack',()=>{
 for(const pack of [true,false])for(const q of ['low','medium','high','ultra','maximum']){
  const a=scene252(1,'reflection',q,pack);assert.equal(a.origin,'painted252-p1');
  assert.ok(a.width<=2172 && a.height<=724);assert.equal(a.width,3*a.height);
  assert.ok(existsSync(new URL('../'+a.path,import.meta.url)));
 }
 assert.ok(PAINTED252['1:ordinary']);assert.ok(PAINTED252['1:corrupted']);
 assert.equal(scene252(1,'forgotten','medium').origin,'painted252-p1b');
 assert.equal(scene252(2,'memory','medium').origin,'legacy24');
});
test('Phase 1 mirror motion is clipped, reduced-motion safe and distinct from ordinary scenery',()=>{
 const calls=[];const c=new Proxy({}, {get(o,k){return o[k]??((...args)=>calls.push([k,...args]));}});
 const w=PAINTED252['1:reflection'].windows[0];
 windowMotion(c,w,2,{rain:55},true,true,'reflection');assert.equal(calls.length,0);
 windowMotion(c,w,2,{rain:55},false,false,'reflection');assert.equal(calls.length,0);
 windowMotion(c,w,2,{rain:55},false,true,'reflection');
 assert.deepEqual(calls.find(x=>x[0]==='rect'),['rect',w.x,w.y,w.w,w.h]);
 assert.ok(calls.some(x=>x[0]==='clip'));assert.equal(calls.filter(x=>x[0]==='fillRect').length,8);
 assert.ok(!calls.some(x=>x[0]==='lineTo'));assert.equal(calls.at(-1)[0],'restore');
 assert.notDeepEqual(vestibuleLight('reflection'),vestibuleLight('ordinary'));
 assert.notDeepEqual(vestibuleLight('reflection'),vestibuleLight('corrupted'));
});
test('Phase 1 mocked renderer uses Reflection painting and independent prop with legacy option',async()=>{
 const draws=[];globalThis.Image=class{complete=true;naturalWidth=2172;naturalHeight=724;src='';};
 try {
 const {render}=await import('../src/art-v7.mjs?phase1Reflection');
 const gradient={addColorStop(){}};
 const c=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,drawImage(im,...args){draws.push([im.src,...args]);}},{get(o,k){return k in o?o[k]:()=>{}},set(o,k,v){o[k]=v;return true}});
 const canvas={width:960,height:480,clientWidth:1280,clientHeight:640,getContext:()=>c};
 const s=initial();s.room=1;s.midnight=true;s.reality9={current:'reflection',unlocked:true};
 const settings={quality:'high',premium24:true,nativeArt251:true,reduced:true};
 render(canvas,s,0,1,settings,false,1);
 assert.ok(draws.some(d=>d[0]==='assets/v252-p1/vestibule-reflection-native.jpg'));
 assert.ok(draws.some(d=>d[0]==='assets/v252-b01/prop-case.svg'&&d[1]===139&&d[2]===154));
 draws.length=0;
 render(canvas,s,0,1,{...settings,nativeArt251:false},false,1);
 assert.ok(!draws.some(d=>d[0].includes('v252-p1')));
 }finally{delete globalThis.Image;}
});
