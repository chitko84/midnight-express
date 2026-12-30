import {activeArrivalTrail252} from './arrival-trail252.mjs';
// V25.2 accelerated arrival presentation: use existing locations, not new campaign rooms.
// The route is presentation-only. It never mutates campaign room, evidence or eligibility.
import {arrivalScene24,STATIONS24} from './polish-v24.mjs';
export const ARRIVAL_ROUTES252=Object.freeze({
 beginning:Object.freeze([{room:33,realm:'ordinary',label:'Arrival terminal'},{room:34,realm:'ordinary',label:'Departure garden'}].map(Object.freeze)),
 farewell:Object.freeze([{room:34,realm:'ordinary',label:'Garden shelter'},{room:34,realm:'memory',label:'Remembrance path'}].map(Object.freeze)),
 truth:Object.freeze([{room:30,realm:'ordinary',label:'Conductor’s office'},{room:33,realm:'ordinary',label:'Public arrival terminal'}].map(Object.freeze)),
 eternal:Object.freeze([{room:32,realm:'corrupted',label:'Return carriage'},{room:0,realm:'corrupted',label:'The repeating passenger carriage'}].map(Object.freeze)),
 beyond:Object.freeze([{room:33,realm:'reflection',label:'Separated reflection'},{room:34,realm:'memory',label:'Independent destination'}].map(Object.freeze))
});
export function arrivalStage252(run){
 const route=ARRIVAL_ROUTES252[run.id];
 if(!route)return null;
 const index=(run.visited?.length||0)>=2?1:0;
 return {index,...route[index]};
}
export function arrivalScene252(s,run){
 const scene=arrivalScene24(s,run),stage=arrivalStage252(run);
 if(!stage)return scene;
 return {...scene,room:stage.room,reality9:{...scene.reality9,current:stage.realm},midnight:stage.realm==='corrupted',
  endingStage252:stage.index,endingMarkers24:STATIONS24.slice(1).flatMap((x,i)=>Math.floor(i/2)===stage.index?[{x,done:run.visited.includes(i+1),objective:i+1}]:[])};
}

// Stage-local presentation: traverse a full scene twice without changing persisted logical positions.
export function arrivalLocalX252(x,stage){
 const lo=stage===1?STATIONS24[2]:STATIONS24[0],hi=stage===1?STATIONS24[4]:STATIONS24[2];
 const u=Math.max(0,Math.min(1,((Number.isFinite(x)?x:lo)-lo)/(hi-lo)));
 return STATIONS24[0]+u*(STATIONS24[4]-STATIONS24[0]);
}
export function arrivalExpandedScene252(s,run){
 const scene=arrivalScene252(s,run),stage=scene.endingStage252??0;
 const trail=activeArrivalTrail252(run);const markers=trail?[{x:trail.x,trail:true,done:false}]:scene.endingMarkers24;
 return {...scene,x:arrivalLocalX252(scene.x,stage),endingMarkers24:markers.map(m=>({...m,x:arrivalLocalX252(m.x,stage)}))};
}
export function arrivalTravelScale252(run){
 return ((run.visited?.length||0)>=2?STATIONS24[4]-STATIONS24[2]:STATIONS24[2]-STATIONS24[0])/(STATIONS24[4]-STATIONS24[0]);
}
