// V26 room registry: finished lighting for every room/reality that has no standalone painting.
export const REALMS26=Object.freeze(['ordinary','corrupted','reflection','forgotten','memory']);
const PAINTED=new Set(['1:ordinary','1:corrupted','1:reflection','1:forgotten','1:memory','9:ordinary','9:corrupted','9:reflection','9:forgotten']);
export function room26(room,realm,quality='high'){
 if(!Number.isInteger(room)||room<0||room>34||!REALMS26.includes(realm)||PAINTED.has(`${room}:${realm}`))return null;
 const low=quality==='low';return {path:`assets/v26/rooms/${room}-${realm}${low?'-low':''}.webp`,width:low?1080:2160,height:low?360:720,origin:'relit26'};
}
const row=(n,x,step,y,w,h)=>Array.from({length:n},(_,i)=>({x:x+step*i,y,w,h}));
const WINDOWS={0:row(6,61,116,40,70,62),2:row(3,60,232,40,68,60),5:row(5,27,141,45,102,66),10:row(6,20,119.5,46,82,60),12:row(6,20,119,46,78,56),27:row(4,34,180,30,96,78)};
export const windows26=(room,realm)=>realm==='reflection'&&room!==0?[]:WINDOWS[room]??[];
export const LAMPS26=Object.freeze([97,213,329,445,561,677]);
/** Swap an inherited chapter illustration for the matching finished room; other paths pass through. */
const SCENES={'v13/intro-0':'S9','v13/intro-1':'S9','v13/intro-2':'S9','v13/intro-3':'S9','v13/intro-4':'0-ordinary','v13/intro-5':'S9','v13/intro-6':'0-ordinary','v13/intro-7':'0-corrupted','v13/scene-disappearance':'2-ordinary','v13/scene-encounter':'2-corrupted','v13/scene-ending':'2-reflection','v13/scene-midnight':'0-corrupted',
'v14/scene-ending':'11-forgotten','v14/scene-imitation':'10-reflection','v14/scene-mourning':'10-corrupted','v14/scene-opening':'10-ordinary','v14/scene-reflection':'10-reflection','v15/scene-echo':'13-memory','v15/scene-ending':'13-reflection','v15/scene-opening':'12-forgotten','v15/scene-rust':'13-corrupted','v15/scene-unclaimed':'12-memory','v16/scene-double':'15-memory','v16/scene-echo':'14-forgotten','v16/scene-ending':'14-memory','v16/scene-glass':'14-corrupted','v16/scene-identity':'15-reflection','v16/scene-opening':'14-ordinary',
'v17/scene-archive':'17-forgotten','v17/scene-encounters':'16-reflection','v17/scene-ending':'18-ordinary','v17/scene-intake':'16-corrupted','v17/scene-opening':'16-ordinary','v17/scene-resonance':'18-memory','v18/scene-1':'20-memory','v18/scene-2':'21-forgotten','v18/scene-3':'22-memory','v18/scene-4':'22-corrupted','v18/scene-5':'20-reflection','v18/scene-encounter':'21-corrupted','v18/scene-opening':'20-ordinary',
'v19/scene-1':'23-forgotten','v19/scene-2':'24-reflection','v19/scene-3':'24-memory','v19/scene-4':'25-corrupted','v19/scene-5':'25-ordinary','v19/scene-encounter':'25-forgotten','v19/scene-opening':'23-ordinary','v20/scene-1':'26-memory','v20/scene-2':'27-ordinary','v20/scene-3':'28-reflection','v20/scene-4':'28-corrupted','v20/scene-5':'28-memory','v20/scene-encounter':'28-forgotten','v20/scene-opening':'26-ordinary',
'v21/scene-1':'29-corrupted','v21/scene-2':'30-ordinary','v21/scene-3':'31-reflection','v21/scene-4':'31-corrupted','v21/scene-5':'31-memory','v21/scene-encounter':'31-forgotten','v21/scene-opening':'29-ordinary','v22/scene-1':'32-memory','v22/scene-2':'33-forgotten','v22/scene-3':'33-ordinary','v22/scene-4':'33-corrupted','v22/scene-5':'34-ordinary','v22/scene-encounter':'33-corrupted','v22/scene-ending':'34-ordinary','v22/scene-opening':'32-ordinary'};
const STATION='assets/v252-blackwater/blackwater-ordinary-native.jpg';
export function sceneArt26(path){
 const m=/^(.*?)assets\/(v\d+\/[a-z0-9-]+)\.(?:jpg|webp|png)$/.exec(String(path));if(!m)return path;
 const s=SCENES[m[2]];if(s)return m[1]+(s==='S9'?STATION:`assets/v26/rooms/${s}.webp`);
 const r=/^v\d+\/realm-(\d+)-(ordinary|corrupted|reflection|forgotten|memory)(?:-compact|-low|-medium)?$/.exec(m[2]);
 if(r){const a=room26(Number(r[1]),r[2],'low');if(a)return m[1]+a.path;}
 return path;
}
export const SCENE_KEYS26=Object.freeze(Object.keys(SCENES));
