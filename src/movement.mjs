import {canEnterRoom} from './campaign-v13.mjs';
import {realityBounds,realityId} from './reality.mjs';
import {behavior} from './npc.mjs';
// V3 deterministic movement/interaction model. World positions use V1 units.
import {width,objects,visible} from './story.mjs';
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const freshMotion=()=>({velocity:0,stamina:100,exhausted:false,crouch:false,hidden:false,noise:0,door:0,pending:0,alert:0,shake:0,encounter:0});
export const walkBounds=Array.from({length:12},()=>({min:35,max:1405}));
// The rear furniture is outside the foreground aisle; end bulkheads constrain the walkable path.
export function stepMotion(s,m,input,dt){
 dt=clamp(dt,0,.05);let dir=clamp(Number(input.dir)||0,-1,1);m.crouch=!!input.crouch||m.hidden;
 if(m.hidden&&Math.abs(dir)>.15){m.hidden=false;m.crouch=!!input.crouch;}
 if(m.door>0){m.door=Math.max(0,m.door-dt);m.velocity=0;if(m.pending&&m.door<=.18){s.room+=m.pending;s.x=m.pending>0?52:width-52;m.pending=0;return {changed:true,running:false,walking:false};}return {changed:false,running:false,walking:false};}
 if(m.stamina<=0)m.exhausted=true;if(m.stamina>=25)m.exhausted=false;
 const running=!!input.run&&!m.crouch&&!m.exhausted&&m.stamina>0&&Math.abs(dir)>.15;let speed=m.crouch?88:running?305:175;
 let target=m.hidden?0:dir*speed;let acceleration=(target===0?1050:850)*dt;m.velocity+=clamp(target-m.velocity,-acceleration,acceleration);
 m.stamina=clamp(m.stamina+(running?-24:Math.abs(dir)<.15?22:12)*dt,0,100);
 m.noise=clamp(Math.abs(m.velocity)/305*(m.crouch?.18:1),0,1);if(m.hidden)m.noise=0;
 const b=realityBounds(s);let next=s.x+m.velocity*dt;
 if(next>b.max&&s.room<2&&canEnterRoom(s,s.room+1)||next<b.min&&s.room>0&&s.room<3){m.pending=next>b.max?1:-1;m.door=.42;m.velocity=0;}
 s.x=clamp(next,b.min,b.max);if((s.x===b.min||s.x===b.max)&&!m.pending)m.velocity=0;
 m.alert=clamp(m.alert+(s.midnight&&s.room===0?m.noise*.32-.11:-.25)*dt,0,1);m.shake=Math.max(0,m.shake-dt*2);m.encounter=Math.max(0,m.encounter-dt);
 return {changed:false,running,walking:Math.abs(m.velocity)>4};
}
export function npcX(o,t,midnight=false,freeze=false){if(o.kind!=='npc'||freeze)return o.x;const phases={prof:0,detective:2,rowan:4,girl:1,conductor:3};let range=o.id==='conductor'?50:o.id==='detective'?34:15;return o.x+Math.sin(t*.42+(phases[o.id]||0))*range*(midnight?.45:1);}
export function activeObjects(s,t=0,freeze=false){return objects.filter(o=>visible(s,o)).map(o=>{if(o.kind!=='npc')return o;let b=behavior(s,o,t);let realm=realityId(s);return {...o,r:!freeze&&s.reality9?.unlocked&&o.id==='stranger'&&realm==='reflection'?6:!freeze&&s.reality9?.unlocked&&o.id==='evelyn'&&realm==='memory'?5:b.room??o.r,x:freeze?o.x:b.x+(realm==='reflection'?18:realm==='memory'?-18:0),mode:realm==='forgotten'?0:b.mode,emotion:b.emotion};}).filter(o=>o.r===s.room);}
export function nearest(s,t=0,freeze=false){return activeObjects(s,t,freeze).filter(o=>Math.abs(o.x-s.x)<95).sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0]||null;}
export function padInput(p){if(!p)return {dir:0,run:false,crouch:false,act:false,journal:false,pause:false,inventory:false};let a=p.axes?.[0]||0,b=i=>!!p.buttons?.[i]?.pressed;return {dir:b(14)?-1:b(15)?1:Math.abs(a)>.2?clamp(a,-1,1):0,run:b(5)||b(2),crouch:b(1),act:b(0),journal:b(3),pause:b(9),inventory:b(4),hold:b(6),survival:b(7)};}
export function toggleHide(m){m.hidden=!m.hidden;m.velocity=0;m.noise=0;return m.hidden;}
