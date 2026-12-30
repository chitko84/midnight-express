import test from 'node:test';
import assert from 'node:assert/strict';
import {initial} from '../src/story.mjs';
import {ARRIVAL_ROUTES252,arrivalStage252,arrivalScene252} from '../src/arrival-routes252.mjs';
import {STATIONS24,moveArrival24,atArrivalStation24} from '../src/polish-v24.mjs';
import {ENDINGS23} from '../src/content-v23.mjs';
test('all five original endings have distinct two-stage renderer routes',()=>{
 assert.deepEqual(Object.keys(ARRIVAL_ROUTES252).sort(),Object.keys(ENDINGS23).sort());
 const signatures=new Set();
 for(const [id,route] of Object.entries(ARRIVAL_ROUTES252)){
  assert.equal(route.length,2);
  assert.notEqual(`${route[0].room}:${route[0].realm}`,`${route[1].room}:${route[1].realm}`);
  signatures.add(route.map(r=>`${r.room}:${r.realm}`).join('>'));
 }
 assert.equal(signatures.size,5);
});
test('arrival routes transition after the second station, maintain coordinates and do not mutate the campaign',()=>{
 for(const id of Object.keys(ENDINGS23)){
  const s=initial();s.room=34;s.x=987;const before=JSON.stringify(s);
  const run={id,visited:[],x:0};
  for(let i=1;i<=4;i++){
   for(let step=0;step<1200&&!atArrivalStation24(run);step++)moveArrival24(run,1,.05);
   assert.ok(atArrivalStation24(run));
   run.position24=STATIONS24[i];const scene=arrivalScene252(s,run);
   assert.equal(scene.x,STATIONS24[i]);assert.equal(scene.endingStage252,i<=2?0:1);
   assert.equal(scene.endingMarkers24.length,2);
   assert.ok(scene.endingMarkers24.some(m=>m.x===STATIONS24[i]));
   run.visited.push(i);run.x=i;
  }
  assert.equal(JSON.stringify(s),before);
 }
});
test('restored arrival progress derives the same stage and position without extra save schema',()=>{
 const s=initial();
 for(const id of Object.keys(ENDINGS23)){
  const run={id,visited:[1,2],x:2,position24:720};
  const restored=JSON.parse(JSON.stringify(run));
  assert.deepEqual(arrivalStage252(restored),arrivalStage252(run));
  assert.deepEqual(arrivalScene252(s,restored),arrivalScene252(s,run));
 }
});
