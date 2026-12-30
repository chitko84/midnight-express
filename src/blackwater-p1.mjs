// Blackwater departure station: geometry is in logical renderer units (world X / 2).
export const BLACKWATER_PROPS=Object.freeze({
 'chapter13-ledger':{x:150,y:158,w:36,h:28,key:'ledger'},
 'chapter13-bench':{x:280,y:136,w:70,h:58,key:'bench'},
 'chapter13-stub':{x:440,y:153,w:24,h:19,key:'stub'},
 'chapter13-notice':{x:830,y:125,w:24,h:36,key:'notice'},
 'chapter13-schedule':{x:1100,y:120,w:35,h:45,key:'schedule'},
 'chapter13-board':{x:1360,y:137,w:28,h:55,key:'board'}
});
export const BLACKWATER_CLOCK=Object.freeze({path:'assets/v252-blackwater/clock-2357.svg',x:394,y:57,w:32,h:32});
export function blackwaterProp(o){
 const p=BLACKWATER_PROPS[o.id];return p&&o.r===9&&o.x===p.x?{...p,path:`assets/v252-blackwater/prop-${p.key}.svg`}:null;
}
export function blackwaterSteam(c,t,q,reduced,active){
 if(reduced||!active||!Number.isFinite(t))return;
 const count=Math.min(10,Math.max(0,Math.ceil((Number(q.fog)||0)*2)));
 if(!count)return;
 c.save();c.beginPath();c.rect(602,144,118,53);c.clip();
 for(let i=0;i<count;i++){
  const x=720-((i*31+t*(5+i%3))%128+128)%128;
  const y=187-i%3*6-Math.sin(t*.6+i)*4;
  const g=c.createRadialGradient(x,y,0,x,y,14+i%4*3);
  g.addColorStop(0,'#b3c4cb25');g.addColorStop(1,'#b3c4cb00');
  c.fillStyle=g;c.fillRect(x-25,y-25,50,50);
 }
 c.restore();
}

// Separate authored face covers the clock in the Corrupted painting. The
// clock's story time and the interactive notice are independent of scenery.
export const BLACKWATER_CORRUPTED_CLOCK=Object.freeze({path:'assets/v252-blackwater/clock-corrupted-2357.svg',x:391,y:57,w:37,h:37});
export const BLACKWATER_REFLECTION_CLOCK=Object.freeze({path:'assets/v252-blackwater/clock-2357.svg',x:391,y:57,w:37,h:37});
export const BLACKWATER_FORGOTTEN_CLOCK=Object.freeze({path:'assets/v252-blackwater/clock-2357.svg',x:389,y:54,w:44,h:44});
export function blackwaterClock(realm){
 return realm==='corrupted'?BLACKWATER_CORRUPTED_CLOCK:realm==='reflection'?BLACKWATER_REFLECTION_CLOCK:realm==='forgotten'?BLACKWATER_FORGOTTEN_CLOCK:BLACKWATER_CLOCK;
}
// Sparse embers, clipped to the infected canopy; no new collision or state.
export function blackwaterCorruption(c,t,q,reduced,active){
 if(reduced||!active||!Number.isFinite(t))return;
 const count=Math.min(18,Math.max(0,Math.ceil((Number(q.rain)||0)/4)));
 if(!count)return;
 c.save();c.beginPath();c.rect(14,8,692,48);c.clip();
 for(let i=0;i<count;i++){
  const x=14+((i*83.17+t*(2+i%4))%692+692)%692;
  const y=8+((i*17.13-t*(1+i%3))%48+48)%48;
  c.globalAlpha=.15+.12*(1+Math.sin(t*.7+i));
  c.fillStyle=i%3?'#e5424b':'#ffae75';
  c.fillRect(x,y,i%3?1:1.8,i%3?1:1.8);
 }
 c.restore();
}
