
import {initial} from './story.mjs';
import {OUTFITS} from './reality.mjs';
import {AVATARS,avatarId} from './avatars.mjs';
export const TIERS24=Object.freeze({low:{width:960,height:320},medium:{width:1920,height:640},high:{width:3840,height:1280},ultra:{width:7680,height:2560}});
export const FRAME_COUNTS24=[6,8,8,4,6,4,4,6,6,6,4,4];
export const FRAME_RATES24=[4,9,13,4,7,4,9,5,6,6,5,8];
export function backgroundPath24(room,realm,tier){return `assets/v24/realm-${Math.max(0,Math.min(34,Math.trunc(room)||0))}-${['ordinary','corrupted','reflection','forgotten','memory'].includes(realm)?realm:'ordinary'}-${Object.hasOwn(TIERS24,tier)?tier:'high'}.jpg`;}
export function outfitPath24(avatar,outfit){return `assets/v24/${avatarId(avatar)}-outfit-${Math.max(0,OUTFITS.indexOf(outfit))}.png`;}
export function pose24(motion={},walking=false,running=false){return motion.hidden?5:motion.damage24?6:motion.recovery24?8:motion.exhausted?7:motion.crouch?(walking?4:3):walking?(running?2:1):motion.interacting24?9:motion.flashlight24?10:0;}
export function frame24(pose,t){const m=FRAME_COUNTS24[pose]?pose:0;return Math.floor(Math.max(0,t)*FRAME_RATES24[m])%FRAME_COUNTS24[m];}
// LRU reference budget, not a claim about browser decoded memory reclamation.
export class AssetCache24 {
 constructor(maxBytes=80*1024*1024,maxItems=6){this.maxBytes=maxBytes;this.maxItems=maxItems;this.items=new Map();this.bytes=0;}
 get(key,bytes,load){if(this.items.has(key)){const entry=this.items.get(key);this.items.delete(key);this.items.set(key,entry);return entry.value;}
 const value=load(key);this.items.set(key,{value,bytes});this.bytes+=bytes;
 while(this.items.size>1&&(this.bytes>this.maxBytes||this.items.size>this.maxItems)){const k=this.items.keys().next().value;this.bytes-=this.items.get(k).bytes;this.items.delete(k);}return value;}
}
export const END_WORLD24=Object.freeze({beginning:{room:33,realm:'ordinary'},farewell:{room:34,realm:'ordinary'},truth:{room:30,realm:'ordinary'},eternal:{room:0,realm:'corrupted'},beyond:{room:33,realm:'memory'}});
export const STATIONS24=[80,300,610,925,1240];
export function endingPosition24(run){const last=run.visited?.length||0;const limit=STATIONS24[Math.min(4,last+1)];const x=Number.isFinite(run.position24)?run.position24:STATIONS24[Math.max(0,Math.min(4,run.x||0))];return Math.min(limit,Math.max(STATIONS24[last>=2?2:0],x));}
export function moveArrival24(run,dir,dt){if(!run||run.done)return false;const before=endingPosition24(run);const d=Math.max(-1,Math.min(1,Number(dir)||0));const t=Math.max(0,Math.min(.05,Number(dt)||0));const next=Math.min(STATIONS24[Math.min(4,(run.visited?.length||0)+1)],Math.max(STATIONS24[(run.visited?.length||0)>=2?2:0],before+d*175*t));run.position24=next;return before!==next;}
export function atArrivalStation24(run){return !!run&&run.visited.length<4&&Math.abs(endingPosition24(run)-STATIONS24[run.visited.length+1])<=48;}
export function arrivalScene24(s,run){const scene=END_WORLD24[run.id];return {...initial(),room:scene.room,x:endingPosition24(run),avatar:s.avatar,outfit:s.outfit,playerName:s.playerName,reality9:{current:scene.realm,unlocked:true},midnight:scene.realm==='corrupted',endingPresentation24:true,endingMarkers24:STATIONS24.slice(1).map((x,i)=>({x,done:run.visited.includes(i+1)}))};}
