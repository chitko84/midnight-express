import {activeArrivalTrail252} from './arrival-trail252.mjs';
// Final-stage mechanisms. No new campaign IDs; progress is part of the existing ending run.
const freeze=o=>Object.freeze(o);
export const ARRIVAL_FINALES252=freeze({
 beginning:freeze({title:'Set the departure interlock',hint:'Enable the public record and voluntary passage. The railway override must stay off.',kind:'switch',labels:['Public record','Voluntary passage','Railway override'],target:[1,1,0]}),
 farewell:freeze({title:'Assemble the farewell memorial',hint:'Read the letter, place the photograph, then light the remembrance lantern.',kind:'order',labels:['Photograph','Lantern','Letter'],target:[2,0,1]}),
 truth:freeze({title:'Sort the authenticated public file',hint:'Signed institutional orders and corroborated findings are public; private passenger names are sealed.',kind:'switch',labels:['Institutional orders public','Private names public','Corroborated finding public'],target:[1,0,1]}),
 eternal:freeze({title:'Set the return clock',hint:'The return begins at 23:57. Record it without claiming that the cycle has ended.',kind:'clock',labels:['Hour','Minute'],target:[23,57]}),
 beyond:freeze({title:'Isolate the independent circuit',hint:'First preserve the memory, then release the return relay, then open voluntary passage.',kind:'order',labels:['Open passage','Preserve memory','Release return relay'],target:[1,2,0]})
});
function initialValues(def){return def.kind==='switch'?[0,0,0]:def.kind==='clock'?[23,55]:[];}
export function enableArrivalFinale252(run){
 const def=ARRIVAL_FINALES252[run?.id];if(!def)return false;
 const old=run.finale252, legacy=!!run.done||run.visited?.includes(4);
 let values=old?.id===run.id&&Array.isArray(old.values)?old.values.slice(0,3):initialValues(def);
 if(def.kind==='switch')values=[0,1,2].map(i=>values[i]===1?1:0);
 if(def.kind==='clock')values=[0,1].map((i)=>Number.isInteger(values[i])&&values[i]>=0&&values[i]<[24,60][i]?values[i]:initialValues(def)[i]);
 if(def.kind==='order')values=[...new Set(values.filter(v=>Number.isInteger(v)&&v>=0&&v<3))];
 const matched=values.length===def.target.length&&values.every((v,i)=>v===def.target[i]);
 run.finale252={id:run.id,values:legacy?[...def.target]:values,done:legacy||!!(old?.id===run.id&&old.done&&matched)};return true;
}
export function pendingArrivalFinale252(run){return !!(run&&run.finale252?.id===run.id&&!run.done&&run.visited?.length===3&&!run.finale252.done);}
export function operateArrivalFinale252(run,action,index){
 if(!pendingArrivalFinale252(run)||run.x!==4||activeArrivalTrail252(run))return false;
 const def=ARRIVAL_FINALES252[run.id],f=run.finale252;if(!def)return false;
 if(action==='reset'){f.values=initialValues(def);return true;}
 if(action==='submit'){if(f.values.length!==def.target.length||!f.values.every((v,i)=>v===def.target[i]))return false;f.done=true;return true;}
 if(!Number.isInteger(index)||index<0||index>=def.labels.length)return false;
 if(def.kind==='switch'&&action==='toggle'){f.values[index]=1-f.values[index];return true;}
 if(def.kind==='order'&&action==='place'&&!f.values.includes(index)){f.values.push(index);return true;}
 if(def.kind==='clock'&&['up','down'].includes(action)){const m=[24,60][index];f.values[index]=(f.values[index]+(action==='up'?1:-1)+m)%m;return true;}
 return false;
}
