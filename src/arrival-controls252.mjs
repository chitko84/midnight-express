import {atArrivalStation24,STATIONS24} from './polish-v24.mjs';
import {moveEnding23} from './progression-v23.mjs';
// Align both persisted station index and continuous position only after a physical arrival.
export function alignArrivalStation252(state,run,next){
 if(!run||run.done||next!==run.visited.length+1||next<1||next>4||!atArrivalStation24(run))return false;
 if(!Number.isInteger(run.x)||run.x<0||run.x>next)return false;
 while(run.x<next){if(!moveEnding23(state,1))return false;}
 run.position24=STATIONS24[next];return true;
}
export function arrivalKey252(key,settings){
 const k=String(key??'').toLowerCase();
 if(k===settings.interact)return 'interact';
 if(k===settings.left||k==='arrowleft')return 'left';
 if(k===settings.right||k==='arrowright')return 'right';
 return null;
}
export function arrivalDirection252(held,left,right,axis){
 const h=Number(held)||0;if(h)return Math.sign(h);
 // Two opposing keys cancel rather than falling through to the gamepad.
 if(left||right)return Number(!!right)-Number(!!left);
 const a=Number(axis);return Number.isFinite(a)&&Math.abs(a)>.24?Math.max(-1,Math.min(1,a)):0;
}
export function nextCinematicShot252(index,count=4){
 return Number.isInteger(index)&&Number.isInteger(count)&&index>=0&&index+1<count?index+1:null;
}
