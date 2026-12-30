// V26 animated travellers. One articulated rig, drawn in world units (feet at y=0, about 68 units tall).
import {castOf26} from './cast-v26.mjs';
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const memo=new Map();
function mix(a,b,t){const k=a+b+t;let v=memo.get(k);if(!v){const A=hx(a),B=hx(b);v='#'+A.map((x,i)=>Math.max(0,Math.min(255,Math.round(x+(B[i]-x)*t))).toString(16).padStart(2,'0')).join('');if(memo.size>4000)memo.clear();memo.set(k,v);}return v;}
const dk=(a,t)=>mix(a,'#0a0910',t),lt=(a,t)=>mix(a,'#fff0d6',t);
export const GARMENTS26=Object.freeze({"Sepia":["#82654a","#d8b887","single"],"Moonlight":["#53647e","#b8c9e0","double"],"Crimson":["#74323d","#e6bfa0","double"],"Forest":["#435e43","#b9b68a","patch"],"Ivory":["#c9c2ae","#817153","single"],"Weathered":["#62594b","#b8a689","mend"],"Railworker":["#374c58","#c3a16d","bib"],"Silverglass":["#8798a0","#e5f4f4","glass"],"Nocturne":["#2b2939","#827b9b","scarf"],"Ward Attendant":["#738b87","#e0ded1","apron"],"Archive Explorer":["#74624a","#d7af6e","satchel"],"Station Surveyor":["#626b51","#d9c79c","strap"],"Clockwork Technician":["#64443b","#d4ad69","bib"],"Archive Custodian":["#4b4a59","#c3a87a","keys"],"Records Investigator":["#465867","#c4b990","satchel"],"Memory Cartographer":["#766046","#e6c78c","map"],"Reconstruction Attendant":["#6d6a79","#e1cdad","apron"],"Locomotive Surveyor":["#484e54","#d8b176","strap"],"Railway Steward":["#3c4c52","#dfb86b","braid"],"Arrival Steward":["#3f465d","#bdc7e4","braid"],"Dawn Traveller":["#937456","#f2dbac","scarf"],"The Dawn Wanderer":["#986d4a","#f3d49c","map"],"The Remembrance Coat":["#624b67","#c9accf","ribbon"],"The Truthkeeper":["#354e58","#d9c791","badge"],"The Midnight Survivor":["#30323c","#aa9b8f","mend"],"The Beyond-Midnight Attire":["#4a486b","#c8baf0","glass"],"The Veteran Traveller":["#554b3e","#d1b075","medals"]});
export const POSES26=['idle','walk','run','crouch','sneak','hide','hurt','tired','recover','reach','torch'];
/** Joint angles in radians for a pose; exported so the gait can be tested without a canvas. */
export function gait26(pose=0,t=0){
 const name=POSES26[pose]||'idle',s=Math.sin,TAU=Math.PI*2,j={lean:0,head:0,drop:0,legs:[[-.05,.04],[.07,.05]],arms:[[-.10,.20],[.13,.24]],sway:s(t*1.1)*.4,breathe:s(t*1.9)*.35};
 const step=(rate,amp,k0,k1,arm,bend,lean)=>{const p=t*TAU*rate;j.legs=[p+Math.PI,p].map(a=>[amp*s(a)+lean*.25,k0+k1*Math.pow(Math.max(0,Math.cos(a)),1.3)]);j.arms=[p,p+Math.PI].map(a=>[arm*s(a)-lean*.2,bend+arm*.35*Math.max(0,s(a))]);j.lean=lean;j.sway=-1.4-amp*2.6+s(p*2)*amp*1.5;j.breathe=0;};
 if(name==='walk')step(1.45,.47,.07,.82,.42,.26,.045);
 else if(name==='run')step(2.05,.80,.16,1.35,.80,1.30,.20);
 else if(name==='sneak'){step(1.0,.38,.95,.55,.20,.85,.42);j.legs=j.legs.map(([a,b])=>[a+.52,b]);j.head=-.28;}
 else if(name==='crouch'||name==='hide'){const h=name==='hide';j.legs=[[h?1.28:.95,h?2.25:1.62],[h?1.05:.62,h?2.35:1.72]];j.lean=h?.62:.42;j.head=h?.12:-.26;j.arms=[[.55,.9],[.75,h?1.5:1.05]];}
 else if(name==='hurt'){j.lean=-.20;j.head=.24;j.legs=[[-.28,.14],[.34,.3]];j.arms=[[-.75,.6],[.62,1.75]];}
 else if(name==='tired'||name==='recover'){const b=s(t*4.4);j.lean=.46+b*.035;j.head=.12+b*.05;j.legs=[[.04,.36],[.42,.6]];j.arms=[[.56,.24],[.80,.16]];j.breathe=b*.9;}
 else if(name==='reach')j.arms=[[-.10,.2],[1.18+s(t*6)*.06,.28]];
 else if(name==='torch')j.arms=[[-.10,.22],[.66,1.0+s(t*1.6)*.03]];
 return j;
}
const THIGH=16.5,SHIN=16,UPPER=12.2,FORE=11;
export function drawFigure26(c,who,x,y,opt={}){
 const base=typeof who==='string'?castOf26(who):who;if(!base)return false;
 const {t=0,pose=0,facing=1,outfit='Original',rim='#f3b56b',ambient=.16,scale=1,speaking=false}=opt,g=GARMENTS26[outfit];
 const spec=g?{...base,coat:g[0],trim:g[1],scarf:g[2]==='scarf'||g[2]==='ribbon'?g[1]:base.scarf}:base,cut=g?.[2]??(base.uniform?'braid':base.strap?'strap':'single');
 const fem=!!spec.female,child=!!spec.child,j=gait26(pose,t),k=scale*(child?.8:fem?.965:1);
 const coat=dk(lt(spec.coat,.09),ambient*.5),skin=dk(spec.skin,ambient*.45),hair=dk(spec.hair,ambient*.35),trous=spec.gown?skin:mix(dk(spec.coat,.4),'#35333d',.5),boot='#1d181b';
 const chain=(ox,oy,[a,b],l1,l2,dir)=>{const kx=ox+Math.sin(a)*l1,ky=oy+Math.cos(a)*l1,f=a+dir*b;return [ox,oy,kx,ky,kx+Math.sin(f)*l2,ky+Math.cos(f)*l2,f];};
 let legs=j.legs.map((l,i)=>chain(i?1:-1,0,l,THIGH,SHIN,-1));const low=Math.max(...legs.map(l=>l[5])),hipY=-(low+2.4);
 c.save();c.translate(x,y);c.fillStyle='#04030875';c.beginPath();c.ellipse(0,.3,(pose===5?13:10)*k,2.3*k,0,0,Math.PI*2);c.fill();c.scale(facing*k,k);c.lineCap='round';c.lineJoin='round';
 const seg=(p,w1,w2,col,hi)=>{c.strokeStyle='#08070c';c.lineWidth=w1+.9;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[2],p[3]);c.lineTo(p[4],p[5]);c.stroke();c.strokeStyle=col;c.lineWidth=w1;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[2],p[3]);c.stroke();c.lineWidth=w2;c.beginPath();c.moveTo(p[2],p[3]);c.lineTo(p[4],p[5]);c.stroke();if(hi){c.strokeStyle=hi;c.globalAlpha*=.5;c.lineWidth=.55;c.beginPath();c.moveTo(p[0]+w1*.36,p[1]);c.lineTo(p[2]+w1*.36,p[3]);c.lineTo(p[4]+w2*.36,p[5]);c.stroke();c.globalAlpha/=.5;}};
 const fill=(col,fn)=>{c.fillStyle=col;c.beginPath();fn(c);c.closePath();c.fill();};
 const edge=(col,w,fn)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();fn(c);c.stroke();};
 const leg=(l,back)=>{const q=[l[0],l[1]+hipY,l[2],l[3]+hipY,l[4],l[5]+hipY];seg(q,fem?4.2:5,fem?3.1:3.9,back?dk(trous,.42):trous,back?null:lt(trous,.3));const fa=Math.max(-.5,Math.min(.75,-l[6]*.75));c.save();c.translate(q[4],q[5]);c.rotate(fa);fill(back?dk(boot,.4):boot,c=>{c.moveTo(-2.3,-3.6);c.lineTo(1.9,-3.6);c.quadraticCurveTo(2.4,-.6,6,.5);c.quadraticCurveTo(7,1.2,6.7,2.4);c.lineTo(-2.4,2.4);});if(!back)edge(mix(boot,rim,.5),.5,c=>{c.moveTo(2.2,-1);c.quadraticCurveTo(3.4,0,5.8,.7);});c.restore();};
 leg(legs[0],true);
 // upper body space, pivoting at the hip
 const top=-(fem?25.5:26.5);c.save();c.translate(0,hipY);c.rotate(j.lean);
 const sleeve=(a,back)=>{const p=chain(back?-2.4:1.2,top+3.4,a,UPPER,FORE,1),col=back?dk(coat,.5):coat;seg(p,fem?4:4.8,fem?3.3:3.9,col,back?null:lt(coat,.35));c.save();c.translate(p[4],p[5]);c.rotate(-p[6]);if(cut==='braid')edge(spec.trim,.8,c=>{c.moveTo(-1.8,-.9);c.lineTo(1.8,-.9);});fill(back?dk(skin,.45):skin,c=>c.ellipse(.1,1.9,1.55,2.2,0,0,Math.PI*2));edge(dk(skin,.55),.35,c=>{c.moveTo(.6,1);c.lineTo(.8,2.9);});c.restore();return p;};
 const back=sleeve(j.arms[0],true);void back;
 const lk=legs.map(l=>l[2]*.86),hemB=Math.min(...lk,-1)-4.4+Math.min(0,j.sway),hemF=Math.max(...lk,1)+4,len=spec.gown?22:child?11:fem?16.5:14.5,crouchy=[3,4,5].includes(pose),hl=crouchy?8:len;
 const sh=fem?5.6:6.9,wa=fem?4.1:5.3,body=c=>{c.moveTo(-sh+.6,top+1.2);c.quadraticCurveTo(-sh-1.2,top+7,-wa-.7,top+16-j.breathe*.4);c.quadraticCurveTo(-wa-1.6,-3,hemB,hl);c.quadraticCurveTo((hemB+hemF)/2,hl+1.6,hemF,hl-.4);c.quadraticCurveTo(wa+2.4,-4,wa+.5+j.breathe*.2,top+16);c.quadraticCurveTo(sh+1.4+j.breathe*.4,top+8,sh-.3,top+1.4);c.quadraticCurveTo(0,top-1.7,-sh+.6,top+1.2);};
 const grad=c.createLinearGradient(-9,0,9,0);grad.addColorStop(0,dk(coat,.60));grad.addColorStop(.48,coat);grad.addColorStop(.82,lt(coat,.13));grad.addColorStop(1,mix(coat,rim,.30));
 c.fillStyle=grad;c.strokeStyle='#08070c';c.lineWidth=.9;c.beginPath();body(c);c.closePath();c.fill();c.stroke();
 c.save();c.beginPath();body(c);c.clip();
 // folds and lower shade
 const lo=c.createLinearGradient(0,-8,0,hl+2);lo.addColorStop(0,'#00000000');lo.addColorStop(1,'#04030a80');c.fillStyle=lo;c.fillRect(-20,-8,40,hl+12);
 for(const [a,b]of[[-2.6,.55],[.9,.32],[3.2,.8]])edge(dk(coat,.62),.7,c=>{c.moveTo(a*.7,top+17);c.quadraticCurveTo(a,-1,hemB+(hemF-hemB)*b,hl+2);});
 // shirt, lapels and tie
 if(!spec.gown){fill(spec.labcoat?mix(spec.coat,'#d8d4c8',.3):'#c9bfa9',c=>{c.moveTo(-1.2,top-.6);c.lineTo(5,top-.2);c.lineTo(3.1,top+9.5);});if(!fem&&!spec.scarf)fill(spec.trim,c=>{c.moveTo(1.6,top+1);c.lineTo(3.4,top+1);c.lineTo(3.5,top+7);c.lineTo(2.6,top+8.6);c.lineTo(1.7,top+7);});
  const lc=spec.labcoat?'#c4c6c1':lt(coat,.12);fill(lc,c=>{c.moveTo(-1.8,top-.4);c.lineTo(-3.4,top+4.2);c.lineTo(-1.6,top+5);c.lineTo(2.9,top+11.5);c.lineTo(.4,top+3);});fill(dk(lc,.25),c=>{c.moveTo(4.6,top-.2);c.lineTo(6.2,top+4);c.lineTo(5,top+5);c.lineTo(3.1,top+11.5);c.lineTo(3.6,top+4);});
  edge(dk(coat,.7),.6,c=>{c.moveTo(3,top+11);c.quadraticCurveTo(3.6,-3,(hemB+hemF*2)/3,hl);});}
 if(spec.labcoat){c.globalAlpha*=.55;fill('#c4c6c1',c=>{c.rect(-14,top+1,14.5,60);});c.globalAlpha/=.55;}
 const tr=spec.trim,dot=(a,b,r=.62)=>{c.fillStyle=tr;c.beginPath();c.arc(a,b,r,0,7);c.fill();};
 if(cut==='double'||cut==='braid')for(let i=0;i<3;i++){dot(1.1,top+12.4+i*3.3);dot(4.6,top+12.4+i*3.3);}else if(cut==='single')for(let i=0;i<2;i++)dot(3.6,top+13+i*4.2,.55);
 if(cut==='braid')edge(tr,.7,c=>{c.moveTo(-5.4,top+2.2);c.lineTo(-1.6,top+3.4);c.moveTo(hemB,hl-1.6);c.quadraticCurveTo(0,hl+.2,hemF,hl-2);});
 if(['satchel','strap','map'].includes(cut))edge(dk(spec.strap?tr:'#6b4a30',.15),1.7,c=>{c.moveTo(-4.6,top+1);c.lineTo(5.4,-6);});
 if(cut==='bib'||cut==='apron'){c.globalAlpha*=.82;fill(cut==='apron'?dk(tr,.2):mix(coat,'#3a2c25',.55),c=>{c.moveTo(-1.8,top+8);c.lineTo(4.2,top+8);c.lineTo(5.4,hl-3);c.lineTo(-3.4,hl-3);});c.globalAlpha/=.82;}
 if(cut==='patch'||cut==='mend'){c.fillStyle=mix(coat,tr,.35);c.fillRect(-4.6,-3,3.6,3.8);edge(tr,.35,c=>{c.rect(-4.6,-3,3.6,3.8);});}
 if(cut==='glass')edge(tr,.45,c=>{for(let i=0;i<4;i++){c.moveTo(-7,top+9+i*6);c.lineTo(6,top+3+i*6);}});
 if(cut==='badge'||cut==='medals')for(let i=0;i<(cut==='badge'?1:3);i++)dot(-2.8+i*1.7,top+7.4,.85);
 if(cut==='keys'){edge(tr,.5,c=>c.arc(4.4,-3.4,1.5,0,7));edge(tr,.6,c=>{c.moveTo(4.2,-2);c.lineTo(3.8,1);c.moveTo(5,-2);c.lineTo(5.4,1);});}
 edge(dk(coat,.66),1,c=>{c.moveTo(-wa-1.4,top+17);c.quadraticCurveTo(0,top+18.6,wa+1.6,top+16.6);});c.restore();
 // light catching the leading edge
 c.globalAlpha*=.72;edge(rim,.62,c=>{c.moveTo(sh-.1,top+2.2);c.quadraticCurveTo(sh+1.3,top+8,wa+.6,top+16);c.quadraticCurveTo(wa+2.3,-4,hemF-.2,hl-.8);});c.globalAlpha/=.72;
 if(['satchel','map'].includes(cut)){fill('#5b3d28',c=>c.rect(-7.6,-6.4,6.6,5.4));edge('#b98f55',.5,c=>{c.moveTo(-7.6,-4);c.lineTo(-1,-4);});}
 // neck and head
 c.save();c.translate(1.1,top-.6);c.rotate(j.head-j.lean*.55+(speaking?Math.sin(t*5)*.035:0));
 fill(dk(skin,.42),c=>{c.moveTo(-1.9,1.6);c.lineTo(-1.6,-3.4);c.lineTo(2,-3);c.lineTo(2.3,1.8);});
 c.translate(.2,-2.2);const hs=child?1.24:1.08;c.scale(hs,hs);
 const long={long:1,waves:1,braid:1,fringe:1,bob:1}[spec.style],sw=Math.min(0,j.sway)*.8;
 const hg=c.createLinearGradient(-6,-12,5,-2);hg.addColorStop(0,lt(hair,.16));hg.addColorStop(.5,hair);hg.addColorStop(1,dk(hair,.4));
 if(long){const L=spec.style==='bob'?1.8:spec.style==='fringe'?6:9.5;c.fillStyle=hg;c.strokeStyle='#08070c';c.lineWidth=.5;c.beginPath();c.moveTo(-3.8,-9);c.bezierCurveTo(-7.6,-6,-6+sw*.4,L*.4,-5.6+sw,L);c.quadraticCurveTo(-3+sw,L+1.6,-.4+sw*.5,L-.4);c.lineTo(1,-4);c.closePath();c.fill();c.stroke();if(spec.style==='braid')edge(lt(hair,.25),.5,c=>{for(let i=0;i<5;i++){c.moveTo(-5.6+sw*i/5,-1+i*2);c.lineTo(-3+sw*i/5,.4+i*2);}});}
 if(spec.style==='bun'||spec.style==='updo'){c.fillStyle=hg;c.strokeStyle='#08070c';c.lineWidth=.5;c.beginPath();c.arc(-4.8,spec.style==='bun'?-9:-6.6,2.6,0,7);c.fill();c.stroke();}
 const fg=c.createLinearGradient(-4,0,5,0);fg.addColorStop(0,dk(skin,.42));fg.addColorStop(.5,skin);fg.addColorStop(1,mix(lt(skin,.18),rim,.22));
 c.fillStyle=fg;c.strokeStyle='#0b080c';c.lineWidth=.55;c.beginPath();c.moveTo(-3.4,-8.6);c.bezierCurveTo(-3.6,-12.4,3.6,-12.6,4.1,-8.6);c.quadraticCurveTo(4.25,-7.2,4.35,-6.5);c.quadraticCurveTo(5.35,-5,5.2,-4.6);c.quadraticCurveTo(4.8,-4.2,4.35,-4.2);c.quadraticCurveTo(4.4,-2.6,3.7,-1.1);c.quadraticCurveTo(2.6,.7,.8,.35);c.quadraticCurveTo(-2.2,-.6,-3,-3.4);c.closePath();c.fill();c.stroke();
 const blink=Math.sin(t*.9+spec.hair.charCodeAt(2))>.985;
 c.fillStyle='#e4dbcf';if(!blink){c.beginPath();c.ellipse(2.75,-6.2,.95,.66,0,0,7);c.fill();c.fillStyle='#120d12';c.beginPath();c.arc(3.05,-6.2,.52,0,7);c.fill();}else edge('#120d12',.4,c=>{c.moveTo(2,-6.1);c.lineTo(3.6,-6.1);});
 edge('#120d12',fem?.45:.36,c=>{c.moveTo(1.7,-6.6);c.quadraticCurveTo(2.7,-7.15,3.7,-6.65);});edge(dk(hair,.3),fem?.45:.66,c=>{c.moveTo(1.4,-7.7);c.quadraticCurveTo(2.7,-8.5,3.95,-7.8);});
 edge(fem?'#8a3a3f':dk(skin,.6),fem?.7:.5,c=>{c.moveTo(2.5,-2.5+(speaking?Math.sin(t*13)*.2:0));c.quadraticCurveTo(3.4,-2.2,4.15,-2.65);});
 if(speaking){fill('#2a0d11',c=>c.ellipse(3.3,-2.3,.7,Math.max(.12,.5*Math.abs(Math.sin(t*11))),0,0,7));}
 fill(dk(skin,.3),c=>c.ellipse(-.9,-5.3,.85,1.35,0,0,7));
 if(spec.age){edge(dk(skin,.5),.3,c=>{c.moveTo(3,-3.9);c.quadraticCurveTo(2.2,-3.2,2.3,-2.1);});}
 if(spec.beard){const full=spec.beard==='full',only=spec.beard==='moustache',goat=spec.beard==='goatee';if(!only&&!goat)fill(hg,c=>{c.moveTo(-1.5,-4.2);c.quadraticCurveTo(-.8,full?3.6:1.8,2.4,full?3.8:1.6);c.quadraticCurveTo(4.4,1,4.4,-3.2);c.quadraticCurveTo(3,-3.6,2,-3.2);c.quadraticCurveTo(0,-2.6,-1.5,-4.2);});if(goat)fill(hair,c=>c.ellipse(3.1,-.4,1.05,1.25,0,0,7));fill(lt(hair,.1),c=>{c.moveTo(1.6,-2.6);c.quadraticCurveTo(3,-4.1,4.7,-3.3);c.quadraticCurveTo(4.4,-2.5,3.4,-2.8);});}
 c.fillStyle=hg;c.strokeStyle='#08070c';c.lineWidth=.45;c.beginPath();
 if(spec.style==='curls'){for(const [a,b,r]of[[-3.6,-7,2.3],[-3.7,-10,2.4],[-1.6,-12.2,2.4],[1.2,-12.8,2.3],[3.5,-11.4,1.9]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7);}c.fill();}
 else if(spec.style==='receding'){c.moveTo(.6,-10.9);c.bezierCurveTo(-2,-13,-6,-11.4,-5.3,-6);c.quadraticCurveTo(-4.8,-3.4,-3,-2.8);c.quadraticCurveTo(-1.6,-5,-1.5,-7.4);c.quadraticCurveTo(-1.2,-9.5,.6,-10.9);c.fill();c.stroke();}
 else if(spec.style==='fringe'){c.moveTo(4.6,-7.8);c.bezierCurveTo(5.4,-14,-6.4,-15,-5.6,-5);c.quadraticCurveTo(-5.2,-2.8,-3.4,-2.6);c.quadraticCurveTo(-1.8,-5,-1.4,-7.6);c.quadraticCurveTo(1.8,-8.4,4.6,-7.8);c.fill();c.stroke();}
 else{c.moveTo(4.3,-9);c.bezierCurveTo(5.4,-11.6,3.2,-14.6,-1,-13.7);c.bezierCurveTo(-6.4,-12.6,-6,-6.6,-5,-3.8);c.quadraticCurveTo(-4.2,-2.4,-2.8,-2.8);c.quadraticCurveTo(-1.5,-5,-1.3,-7.4);c.quadraticCurveTo(-.4,-9.6,1.6,-10);c.quadraticCurveTo(3.2,-10.4,4.3,-9);c.fill();c.stroke();}
 c.globalAlpha*=.55;edge(lt(hair,.45),.5,c=>{c.moveTo(-4,-8);c.quadraticCurveTo(-3,-12,1,-12.6);c.moveTo(-2.8,-7);c.quadraticCurveTo(-2,-10.6,1.4,-11.4);});c.globalAlpha/=.55;
 if(spec.ribbon)fill(spec.trim,c=>{c.moveTo(-3.4,-11.6);c.lineTo(-7,-13.6);c.lineTo(-6.4,-9.8);c.lineTo(-3.4,-11.6);c.lineTo(-.8,-14.4);c.lineTo(-.6,-11.4);});
 if(spec.glasses){edge('#c5a163',.42,c=>{c.arc(2.9,-6.1,1.5,0,7);c.moveTo(1.4,-6.3);c.lineTo(-1,-6.2);});}
 if(spec.hat==='cap'){fill(coat,c=>{c.moveTo(-5.4,-10.2);c.bezierCurveTo(-8,-15,-1,-17.4,4.2,-15.2);c.quadraticCurveTo(6.4,-13.6,4.9,-10.4);});fill(dk(spec.coat,.62),c=>{c.moveTo(-5.4,-11.2);c.lineTo(5,-11.4);c.lineTo(4.8,-9.3);c.lineTo(-5.2,-8.7);});edge(tr,.45,c=>{c.moveTo(-5.3,-11);c.lineTo(5,-11.2);});fill('#0b0a0f',c=>{c.moveTo(2,-9.6);c.quadraticCurveTo(6,-10,8,-7.9);c.quadraticCurveTo(5,-8.3,2,-8.5);});dot(3.4,-12.6,1);edge(rim,.4,c=>{c.moveTo(4.4,-15);c.quadraticCurveTo(6,-13.6,4.9,-11.4);});}
 if(spec.hat==='nurse'){fill('#d9d6cd',c=>{c.moveTo(-4.4,-11.4);c.lineTo(3,-12.8);c.lineTo(2.4,-16);c.lineTo(-3.9,-14.8);});edge('#a5343a',.8,c=>{c.moveTo(-.8,-15);c.lineTo(-.5,-12.8);c.moveTo(-1.8,-13.8);c.lineTo(.5,-14.2);});}
 c.globalAlpha*=.7;edge(rim,.42,c=>{c.moveTo(4.2,-8.4);c.quadraticCurveTo(4.3,-7,4.4,-6.5);c.quadraticCurveTo(5.3,-5,5.2,-4.6);c.moveTo(4.4,-3.6);c.quadraticCurveTo(4.3,-2.2,3.6,-1);});c.globalAlpha/=.7;
 c.restore();
 if(spec.scarf){const s=spec.scarf;fill(s,c=>{c.moveTo(-3.2,top-1.8);c.quadraticCurveTo(1,top+1.4,5.2,top-1.4);c.quadraticCurveTo(6,top+1,4.6,top+2.6);c.quadraticCurveTo(.6,top+4,-3.6,top+1.8);});fill(dk(s,.3),c=>{c.moveTo(-3.4,top+.4);c.lineTo(-8+j.sway*1.6,top+6+Math.sin(t*3)*.8);c.lineTo(-8.6+j.sway*1.8,top+10+Math.sin(t*3+.6));c.lineTo(-5+j.sway,top+9);c.lineTo(-1.4,top+2.4);});edge(lt(s,.35),.4,c=>{c.moveTo(-3,top);c.quadraticCurveTo(1,top+2.6,5,top+.4);});}
 c.restore();leg(legs[1],false);
 // redraw the coat front hem over the leading thigh, then the near arm
 c.save();c.translate(0,hipY);c.rotate(j.lean);c.save();c.beginPath();body(c);c.clip();c.fillStyle=grad;c.globalAlpha*=.95;c.fillRect(-24,-3,48,hl+3);if(spec.labcoat){c.globalAlpha*=.55;c.fillStyle='#c4c6c1';c.fillRect(-20,-3,20.5,hl+3);c.globalAlpha/=.55;}c.fillStyle=lo;c.fillRect(-20,-8,40,hl+12);for(const b of[.3,.62,.85])edge(dk(coat,.6),.6,c=>{c.moveTo((b-.5)*7,-3);c.lineTo(hemB+(hemF-hemB)*b,hl+2);});c.restore();
 const hand=sleeve(j.arms[1],false);
 if(pose===10){c.save();c.translate(hand[4],hand[5]);c.rotate(-j.lean);c.fillStyle='#3a3b41';c.fillRect(0,.4,6.5,2.2);c.fillStyle='#c9a35d';c.fillRect(6,-.2,2,3.4);const gl=c.createRadialGradient(8.6,1.5,.2,8.6,1.5,7);gl.addColorStop(0,'#fff3cfee');gl.addColorStop(1,'#fff3cf00');c.fillStyle=gl;c.fillRect(1.6,-6,14,15);c.restore();}
 c.restore();c.restore();return true;
}
