import {AVATARS} from './avatars.mjs';
import {OUTFITS,REALITIES} from './reality.mjs';
import {rooms} from './story.mjs';
import {ENEMIES} from './enemy-ai.mjs';
import {TIERS24,backgroundPath24,outfitPath24} from './polish-v24.mjs';
const asset=(path,width,height,origin)=>Object.freeze({path,width,height,origin});
const tiers=['low','medium','high','ultra'];
export const PAINTED252=Object.freeze({
 '9:forgotten':Object.freeze({
  low:asset('assets/v252-dev13/blackwater-forgotten-low.jpg',960,320,'painted252-blackwater-forgotten'),
  medium:asset('assets/v252-dev13/blackwater-forgotten-medium.jpg',1920,640,'painted252-blackwater-forgotten'),
  high:asset('assets/v252-dev13/blackwater-forgotten-native.jpg',2172,724,'painted252-blackwater-forgotten'),
  ultra:asset('assets/v252-dev13/blackwater-forgotten-native.jpg',2172,724,'painted252-blackwater-forgotten'),
  lamps:Object.freeze([53,180,309,523]),
  windows:Object.freeze([{x:8,y:82,w:91,h:49},{x:446,y:84,w:35,h:45},{x:568,y:78,w:34,h:45}].map(Object.freeze))
 }),
 '9:reflection':Object.freeze({
  low:asset('assets/v252-dev12/blackwater-reflection-low.jpg',960,320,'painted252-blackwater-reflection'),
  medium:asset('assets/v252-dev12/blackwater-reflection-medium.jpg',1920,640,'painted252-blackwater-reflection'),
  high:asset('assets/v252-dev12/blackwater-reflection-native.jpg',2172,724,'painted252-blackwater-reflection'),
  ultra:asset('assets/v252-dev12/blackwater-reflection-native.jpg',2172,724,'painted252-blackwater-reflection'),
  lamps:Object.freeze([64,193,314,526]),
  windows:Object.freeze([{x:9,y:68,w:95,h:62},{x:443,y:77,w:36,h:53},{x:562,y:80,w:36,h:45}].map(Object.freeze))
 }),

 '9:corrupted':Object.freeze({
  low:asset('assets/v252-blackwater/blackwater-corrupted-low.jpg',960,320,'painted252-blackwater-corrupted'),
  medium:asset('assets/v252-blackwater/blackwater-corrupted-medium.jpg',1920,640,'painted252-blackwater-corrupted'),
  high:asset('assets/v252-blackwater/blackwater-corrupted-native.jpg',2172,724,'painted252-blackwater-corrupted'),
  ultra:asset('assets/v252-blackwater/blackwater-corrupted-native.jpg',2172,724,'painted252-blackwater-corrupted'),
  lamps:Object.freeze([64,196,315,522]),
  windows:Object.freeze([{x:9,y:81,w:96,h:48},{x:443,y:85,w:36,h:43},{x:562,y:86,w:36,h:40}].map(Object.freeze))
 }),

 '9:ordinary':Object.freeze({
  low:asset('assets/v252-blackwater/blackwater-ordinary-low.jpg',960,320,'painted252-blackwater'),
  medium:asset('assets/v252-blackwater/blackwater-ordinary-medium.jpg',1920,640,'painted252-blackwater'),
  high:asset('assets/v252-blackwater/blackwater-ordinary-native.jpg',2172,724,'painted252-blackwater'),
  ultra:asset('assets/v252-blackwater/blackwater-ordinary-native.jpg',2172,724,'painted252-blackwater'),
  lamps:Object.freeze([64,202,318,520]),
  windows:Object.freeze([ {x:9,y:60,w:95,h:67},{x:375,y:79,w:106,h:50},{x:556,y:67,w:39,h:60} ].map(Object.freeze))
 }),

 '1:ordinary':Object.freeze({
  low:asset('assets/v252/vestibule-ordinary-low.jpg',960,320,'painted252'),
  medium:asset('assets/v252/vestibule-ordinary-medium.jpg',1920,640,'painted252'),
  high:asset('assets/v252/vestibule-ordinary-native.jpg',2172,724,'painted252'),
  ultra:asset('assets/v252/vestibule-ordinary-native.jpg',2172,724,'painted252'),
  lamps:Object.freeze([98,303,622]),
  windows:Object.freeze([{x:137,y:65,w:114,h:67},{x:354,y:65,w:118,h:67}].map(Object.freeze))
 }),
 '1:corrupted':Object.freeze({
  low:asset('assets/v252-b01/vestibule-corrupted-low.jpg',960,320,'painted252-b01'),
  medium:asset('assets/v252-b01/vestibule-corrupted-medium.jpg',1920,640,'painted252-b01'),
  high:asset('assets/v252-b01/vestibule-corrupted-native.jpg',2172,724,'painted252-b01'),
  ultra:asset('assets/v252-b01/vestibule-corrupted-native.jpg',2172,724,'painted252-b01'),
  lamps:Object.freeze([98,303,622]),
  windows:Object.freeze([{x:137,y:65,w:114,h:67},{x:354,y:65,w:118,h:67}].map(Object.freeze))
 }),
 '1:reflection':Object.freeze({
  low:asset('assets/v252-p1/vestibule-reflection-low.jpg',960,320,'painted252-p1'),
  medium:asset('assets/v252-p1/vestibule-reflection-medium.jpg',1920,640,'painted252-p1'),
  high:asset('assets/v252-p1/vestibule-reflection-native.jpg',2172,724,'painted252-p1'),
  ultra:asset('assets/v252-p1/vestibule-reflection-native.jpg',2172,724,'painted252-p1'),
  lamps:Object.freeze([98,303,625]),
  windows:Object.freeze([{x:141,y:76,w:109,h:56},{x:355,y:76,w:112,h:56}].map(Object.freeze))
 }),
 '1:forgotten':Object.freeze({
  low:asset('assets/v252-p1b/vestibule-forgotten-low.jpg',960,320,'painted252-p1b'),
  medium:asset('assets/v252-p1b/vestibule-forgotten-medium.jpg',1920,640,'painted252-p1b'),
  high:asset('assets/v252-p1b/vestibule-forgotten-native.jpg',2172,724,'painted252-p1b'),
  ultra:asset('assets/v252-p1b/vestibule-forgotten-native.jpg',2172,724,'painted252-p1b'),
  lamps:Object.freeze([98,307,625]),
  windows:Object.freeze([{x:143,y:82,w:108,h:52},{x:357,y:82,w:108,h:52}].map(Object.freeze))
 }),
 '1:memory':Object.freeze({
  low:asset('assets/v252-p1c/vestibule-memory-low.jpg',960,320,'painted252-p1c'),
  medium:asset('assets/v252-p1c/vestibule-memory-medium.jpg',1920,640,'painted252-p1c'),
  high:asset('assets/v252-p1c/vestibule-memory-native.jpg',2172,724,'painted252-p1c'),
  ultra:asset('assets/v252-p1c/vestibule-memory-native.jpg',2172,724,'painted252-p1c'),
  lamps:Object.freeze([98,307,625]),
  windows:Object.freeze([{x:143,y:82,w:108,h:52},{x:357,y:82,w:108,h:52}].map(Object.freeze))
 })
});
const environment={};
for(let room=0;room<rooms.length;room++)for(const realm of REALITIES){
 const key=`${room}:${realm.id}`, entry={};
 for(const tier of tiers){
  const dim=TIERS24[tier];
  const previous=({0:'passenger',9:'blackwater'})[room];
  entry[tier]=PAINTED252[key]?.[tier]??(previous?asset(`assets/v251/${previous}-${realm.id}-${tier}.jpg`,dim.width,dim.height,'vector251'):asset(backgroundPath24(room,realm.id,tier),dim.width,dim.height,'legacy24'));
 }
 environment[key]=Object.freeze(entry);
}
export const ENVIRONMENTS252=Object.freeze(environment);
const players={};
for(const av of AVATARS)for(const outfit of OUTFITS){
 const original=outfit==='Original';
 players[`${av.id}:${outfit}`]=Object.freeze({...asset(original?`assets/v251/${av.id}-original.png`:outfitPath24(av.id,outfit),original?1024:512,original?3072:1536,original?'vector251':'legacy24'),cell:original?128:64});
}
export const PLAYERS252=Object.freeze(players);
export const CREATURES252=Object.freeze(Object.fromEntries(ENEMIES.map(e=>[e.id,Object.freeze(["the-last-arrival", "the-mourning-woman", "the-doppelganger", "the-architect", "the-unclaimed", "the-glassborn", "the-faceless-echo", "the-mirror-sovereign", "the-bedbound", "the-night-nurse", "the-first-patient", "the-hourless", "the-last-signalman", "the-repeater", "the-chronarch", "the-eraser", "the-nameless", "the-keeper-of-names", "the-fractured", "the-false-familiar", "the-buried-one", "the-last-second", "the-unending-journey", "the-threshold-keeper", "the-final-hour", "the-midnight-itself"].includes(e.id)?{...asset(`assets/v252-dev12/${e.id}-sheet.svg`,1024,1152,'vector252'),cellW:128,cellH:192}:["the-hollow-ticket", "the-bell-eater", "the-unwritten", "the-night-porter", "the-sleepless", "the-crawling-shadow", "the-rustbound", "the-iron-sentinel"].includes(e.id)?{...asset(`assets/v252-dev11/${e.id}-sheet.svg`,1024,1152,'vector252'),cellW:128,cellH:192}:["the-limner", "the-red-widow", "glass-child", "memory-stag"].includes(e.id)?{...asset(`assets/v252-dev10/${e.id}-sheet.svg`,1024,1152,'vector252'),cellW:128,cellH:192}:e.id==='moss-conductor'?{...asset('assets/v252/moss-conductor.png',1024,1152,'vector252'),cellW:128,cellH:192}:{...asset(`assets/v24/${e.id}-creature.png`,512,576,'legacy24'),cellW:64,cellH:96})])));
export function scene252(room,realm,quality,premiumPack=true){
 const k=`${room}:${realm}`, e=ENVIRONMENTS252[k];if(!e)return null;
 let tier=quality==='maximum'?'ultra':quality;if(!tiers.includes(tier))tier='medium';
 if(!premiumPack && tier==='ultra')tier=e.high.origin==='legacy24'?'medium':'high';
 if(!premiumPack && tier==='high' && e.high.origin==='legacy24')tier='medium';
 return e[tier];
}
export const player252=(id,outfit)=>PLAYERS252[`${id}:${outfit}`]??null;
export const creature252=id=>CREATURES252[id]??null;
export function phaseClock252(previous,pose,t){
 if(!previous||!Number.isFinite(t)||t<previous.started)return {pose,previous:pose,started:Number.isFinite(t)?t:0,oldTime:0};
 if(previous.pose===pose)return previous;
 return {pose,previous:previous.pose,started:t,oldTime:Math.max(0,t-previous.started)};
}
export const phaseElapsed252=(clock,t)=>Math.max(0,t-clock.started);
export function cacheBytes252(entry){return entry.width*entry.height*4;}
