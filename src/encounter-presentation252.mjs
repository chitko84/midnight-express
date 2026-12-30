import {ENEMIES} from './enemy-ai.mjs';
const style={
 stalker:[6,10,62,420],ambusher:[5,12,49,300],mirror:[7,11,740,2600],deceiver:[6,10,190,1900],patroller:[6,9,83,650],
 'sound-hunter':[7,12,410,1500],memory:[5,9,330,1600],searcher:[7,11,124,720],pursuer:[8,13,96,900]
};
export const ENTITY_PRESENTATION252=Object.freeze(Object.fromEntries(ENEMIES.map((e,i)=>{
 const a=style[e.style]??[6,10,120,800];return [e.id,Object.freeze({idle:a[0],hunt:a[1],frequency:a[2]*(1+(i%5)*.045),cutoff:a[3],boss:!!e.boss})];
})));
export function creatureFrame252(e,t,prior=null){
 const p=ENTITY_PRESENTATION252[e.id]??{idle:7,hunt:10};
 const phase=e.phase==='hunt'&&e.attackCooldown>3.85?'attack':e.phase;
 const row=({patrol:0,investigate:1,suspicious:1,search:2,hunt:3,attack:4,retreat:5})[phase]??0;
 const clock=Number.isFinite(t)?Math.max(0,t):0;
 const started=prior?.phase===phase&&clock>=prior.started?prior.started:clock;
 const rate=phase==='attack'?12:phase==='hunt'?p.hunt:phase==='retreat'?4:p.idle;
 return {phase,row,started,frame:Math.floor((clock-started)*rate)%8};
}
export function encounterCue252(previous,enemy,room,x,now){
 if(!enemy||enemy.room!==room||!ENTITY_PRESENTATION252[enemy.id])return {state:null,cue:null};
 const p=ENTITY_PRESENTATION252[enemy.id],phase=enemy.phase;
 const same=previous?.id===enemy.id&&previous.room===room;
 const changed=!same||previous.phase!==phase;
 const lastCue=same?previous.lastCue:-Infinity;
 const eligible=['hunt','search','suspicious','investigate'].includes(phase);
 const play=eligible&&changed&&now-lastCue>=1.25;
 return {state:{id:enemy.id,room,phase,lastCue:play?now:lastCue},cue:play?{frequency:p.frequency,cutoff:p.cutoff,pan:Math.max(-1,Math.min(1,(enemy.x-x)/440)),duration:phase==='hunt'?.7:.34,volume:p.boss?.075:.047,phase}:null};
}
