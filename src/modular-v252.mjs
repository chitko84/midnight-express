import {AVATARS} from './avatars.mjs';
import {OUTFITS} from './reality.mjs';
export const MODULAR252=Object.freeze(Object.fromEntries(AVATARS.flatMap(a=>OUTFITS.slice(1).map((o,i)=>[`${a.id}:${o}`,Object.freeze({path:`assets/v252-modular/${a.id}-outfit-${i+1}.svg`,width:1024,height:3072,cell:128,origin:'modular252'})]))));
export const modularPlayer252=(id,outfit)=>MODULAR252[`${id}:${outfit}`]??null;
// Optional higher-detail fitted masters. Legacy modular and Original artwork remains available.
export function refinedPlayer252(id,outfit){
 const a=AVATARS.find(a=>a.id===id);if(!a)return null;
 const i=OUTFITS.indexOf(outfit);if(i<0)return null;
 const name=i===0?`${id}-original`:`${id}-outfit-${i}`;
 return {path:`assets/v252-dev12/fitted/${name}.svg`,width:1024,height:3072,cell:128,origin:'refined252'};
}
