import {drawFoe26,ghost26} from './foes-v26.mjs';
import {room26,windows26,LAMPS26} from './scene-v26.mjs';
import {castId26,castOf26,portraitPath26} from './cast-v26.mjs';
import {drawFigure26} from './figure-v26.mjs';
import {drawProp26,drawStation26,sparkle26,focusRing26} from './props-v26.mjs';
import {modularPlayer252,refinedPlayer252} from './modular-v252.mjs';
import {creatureFrame252} from './encounter-presentation252.mjs';
import {completeRailwayLayer252,railwayAtmosphere252} from './railway-layers252.mjs';
import {blackwaterProp,blackwaterSteam,blackwaterClock,blackwaterCorruption} from './blackwater-p1.mjs';
import {vestibuleProp,vestibuleLight,windowMotion,forgottenDust} from './vestibule-b01.mjs';
import {scene252,player252,creature252,PAINTED252,cacheBytes252,phaseClock252,phaseElapsed252} from './artwork-v252.mjs';
import {canvasSize251,textureQuality251,illustratedPath251} from './display-v251.mjs';
import {textureTier25,PREMIUM_TEXTURES_AVAILABLE} from './distribution-v25.mjs';
import {TIERS24,backgroundPath24,outfitPath24,pose24,frame24,AssetCache24} from './polish-v24.mjs';
import {OUTFITS23} from './content-v23.mjs';
import {realityId,outfitOf} from './reality.mjs';
import {avatarId} from './avatars.mjs';
import {effects} from './atmosphere.mjs';
import {people} from './story.mjs';
import {activeObjects,nearest} from './movement.mjs';
import {render as fallback,portrait as fallbackPortrait} from './art.mjs';
export const PRESETS={low:{rain:12,fog:0,lights:false,grain:0},medium:{rain:32,fog:2,lights:true,grain:0},high:{rain:55,fog:3,lights:true,grain:30},ultra:{rain:86,fog:5,lights:true,grain:70}};
export const zoomOf=s=>Math.max(1,Math.min(1.5,Number(s.zoom)||1));
export const cameraTarget=(x,zoom=1)=>Math.max(0,Math.min(1440-960/zoom,x-480/zoom));
export const worldX=(clientX,left,scale,cam,zoom=1)=>(clientX-left)/scale/zoom+cam;
const images={};let compactSprites=true;const realmEntities={},enemySheets={},medicalSprites={},outfitOverlays={};function enemySheet(id){if(typeof Image==='undefined')return null;if(!enemySheets[id]){const im=new Image();im.src=`assets/v10/${id}-sheet-compact.png`;enemySheets[id]=im;}return enemySheets[id];}function realmEntity(realm){if(typeof Image==='undefined')return null;if(!realmEntities[realm]){let im=new Image();im.src=`assets/v9/entity-${realm}.png`;realmEntities[realm]=im;}return realmEntities[realm];}
function asset(key){if(typeof Image==='undefined')return null;if(!images[key]){let im=new Image();im.src=`assets/v7/${key}.png`;images[key]=im;}return images[key];}
let revisedAvatar23=null;function spriteImage(id){const key=id+'-sheet'+(compactSprites?'-compact':'');if(id!==revisedAvatar23)return asset(key);const k='v23-'+key;if(!images[k]&&typeof Image!=='undefined'){const im=new Image();im.src='assets/v23/'+key+'.png';images[k]=im;}return images[k]||asset(key);}
if(typeof Image!=='undefined')asset('entity');
// Only keep two current/recent environment images; the large room backgrounds are loaded on demand.
let revisedBackground23=false;const roomCache=new Map();function roomImage(key,compact=false){if(typeof Image==='undefined')return null;const modern=key.startsWith('realm-');const v23=revisedBackground23&&/^realm-(32|33|34)-ordinary$/.test(key);const v22=modern&&/^realm-(32|33|34)-/.test(key);const v21=modern&&/^realm-(29|30|31)-/.test(key);const v20=modern&&/^realm-2[6-8]-/.test(key);const v19=modern&&/^realm-2[3-5]-/.test(key);const v18=modern&&/^realm-2[0-2]-/.test(key);const v17=modern&&/^realm-1[6-9]-/.test(key);key=key+(compact?'-compact.webp':modern?'.jpg':'.png');const cacheKey=(v23?'v23/':'')+key;if(roomCache.has(cacheKey)){let im=roomCache.get(cacheKey);roomCache.delete(cacheKey);roomCache.set(cacheKey,im);return im;}const im=new Image();im.src=`assets/${v23?'v23':v22?'v22':v21?'v21':v20?'v20':v19?'v19':v18?'v18':v17?'v17':modern?'v9':'v7'}/${key}`;roomCache.set(cacheKey,im);if(roomCache.size>2)roomCache.delete(roomCache.keys().next().value);return im;}
function medicalSprite(id){if(typeof Image==='undefined')return null;if(!medicalSprites[id]){const im=new Image();im.src=`assets/v17/${id}-sprite.png`;medicalSprites[id]=im;}return medicalSprites[id];}
function outfitOverlay(id){if(typeof Image==='undefined')return null;if(!outfitOverlays[id]){const im=new Image();im.src=`assets/${OUTFITS23.some(n=>n.toLowerCase().replace(/^the /,'').replaceAll(' ','-')===id)?'v23':['arrival-steward','dawn-traveller'].includes(id)?'v22':['locomotive-surveyor','railway-steward'].includes(id)?'v21':['memory-cartographer','reconstruction-attendant'].includes(id)?'v20':['archive-custodian','records-investigator'].includes(id)?'v19':['station-surveyor','clockwork-technician'].includes(id)?'v18':'v17'}/${id}-overlay.png`;outfitOverlays[id]=im;}return outfitOverlays[id];}
function drawOutfitOverlay(c,id,x,y,facing){const im=outfitOverlay(id);if(!ready(im))return;c.save();c.translate(Math.round(x),Math.round(y));c.scale(facing,1);c.drawImage(im,-18,-73,36,72);c.restore();}
const ready=i=>i?.complete&&i.naturalWidth>0;
const r=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))};
const line=(c,x,y,x2,y2,color,w=.5)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()};
const rnd=n=>{const x=Math.sin(n*91.7+17.3)*43758.5453;return x-Math.floor(x)};
function glow(c,x,y,radius,core){let g=c.createRadialGradient(x,y,1,x,y,radius);g.addColorStop(0,core);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-radius,y-radius,radius*2,radius*2)}

const backgrounds24=new AssetCache24(80*1024*1024,5),players24=new AssetCache24(32*1024*1024,8);
const enemies24=new AssetCache24(8*1024*1024,12);
const railwayLayers252=new AssetCache24(16*1024*1024,5);
function load24(path){const im=new Image();im.decoding='async';im.src=path;return im;}
function background24(s,realm,tier){tier=textureTier25(textureQuality251(tier));const p=backgroundPath24(s.room,realm,tier);const d=TIERS24[tier]||TIERS24.high;return typeof Image==='undefined'?null:backgrounds24.get(p,d.width*d.height*4,load24);}
const failedIllustrations251=new Set();
function manifestImage252(entry,cache){
 if(!entry||failedIllustrations251.has(entry.path)||typeof Image==='undefined')return null;
 const im=cache.get(entry.path,cacheBytes252(entry),path=>{const image=new Image();image.decoding='async';image.onerror=()=>failedIllustrations251.add(path);image.src=path;return image;});
 if(im.complete&&!ready(im)){failedIllustrations251.add(entry.path);return null;}return im;
}
function illustrated251(s,realm,tier){
 return manifestImage252(scene252(s.room,realm,tier,PREMIUM_TEXTURES_AVAILABLE),backgrounds24);
}
function illustratedPlayer251(s,modular=false,refined=false){if(modular&&refined){const detail=manifestImage252(refinedPlayer252(avatarId(s.avatar),outfitOf(s)),players24);if(ready(detail))return detail;}if(refined&&outfitOf(s)==='Original'){const im=manifestImage252({path:`assets/v252-dev11/${avatarId(s.avatar)}-original.svg`,width:1024,height:3072},players24);if(ready(im))return im;}const e=(modular?modularPlayer252(avatarId(s.avatar),outfitOf(s)):null)??player252(avatarId(s.avatar),outfitOf(s));return ['vector251','modular252'].includes(e?.origin)?manifestImage252(e,players24):null;}
function player24(s){return typeof Image==='undefined'?null:manifestImage252({...player252(avatarId(s.avatar),outfitOf(s)),path:outfitPath24(s.avatar,outfitOf(s)),width:512,height:1536},players24);}
function creature24(id,native){const e=creature252(id);return typeof Image==='undefined'?null:manifestImage252(native?e:{path:`assets/v24/${id}-creature.png`,width:512,height:576},enemies24);}
let lastPose24=null;
function drawPlayer24(c,im,x,y,t,pose,facing,cell=64){
 const top=cell===128?-67.5:-72;c.save();c.translate(Math.round(x),Math.round(y));c.scale(facing,1);c.fillStyle='#09080d65';c.beginPath();c.ellipse(0,0,12,3,0,0,Math.PI*2);c.fill();
 if(!lastPose24||lastPose24.im!==im)lastPose24={im,clock:null};
 const clock=lastPose24.clock=phaseClock252(lastPose24.clock,pose,t);
 const alpha=Number.isFinite(c.globalAlpha)?c.globalAlpha:1,elapsed=phaseElapsed252(clock,t),blend=t===0?1:Math.min(1,elapsed/.09);
 if(clock.previous!==pose&&blend<1){c.globalAlpha=alpha*(1-blend);c.drawImage(im,frame24(clock.previous,clock.oldTime)*cell,clock.previous*cell*2,cell,cell*2,-18,top,36,72);c.globalAlpha=alpha*blend;}
 c.drawImage(im,frame24(pose,elapsed)*cell,pose*cell*2,cell,cell*2,-18,top,36,72);c.globalAlpha=alpha;c.restore();
}
function reflection252(c,im,x,y,t,pose,facing,cell){c.save();c.translate(x,y);c.scale(facing,1);c.drawImage(im,frame24(pose,t)*cell,pose*cell*2,cell,cell*2,-18,-72,36,72);c.restore();}
const animStates=new Map();
const creatureClocks252=new Map();
function drawEnemy(c,e,t,polish=false,native=false){
 if(!e)return;let entry=native?creature252(e.id):null,upgrade=polish?creature24(e.id,native):null;
 if(polish&&native&&entry?.origin==='vector252'&&!ready(upgrade)){upgrade=creature24(e.id,false);entry=null;}
 const improved=ready(upgrade),im=improved?upgrade:enemySheet(e.id);
 const rows={patrol:0,investigate:1,suspicious:1,search:2,hunt:3,retreat:5};
 const attack=entry?.origin==='vector252'&&e.phase==='hunt'&&e.attackCooldown>3.85;
 const row=attack?4:rows[e.phase]??0,rate=entry?.origin==='vector252'?(e.phase==='hunt'?11:e.phase==='retreat'?5:7):7;
 const local=native&&improved?creatureFrame252(e,t,creatureClocks252.get(e.id)):null;if(local)creatureClocks252.set(e.id,local);const frame=local?.frame??Math.floor(Math.max(0,t)*rate+(e.seed||0)*.001)%8,x=e.x/2,y=200,alpha=e.phase==='retreat'?.78:1;
 c.save();c.globalAlpha=alpha;
 if(ready(im)){const w=improved?(entry?.cellW||64):32,h=improved?(entry?.cellH||96):48;c.drawImage(im,frame*w,(local?.row??row)*h,w,h,x-29,y-91,58,87);}
 else{c.fillStyle='#09070d';c.beginPath();c.ellipse(x,y-45,18,43,0,0,Math.PI*2);c.fill();c.fillStyle='#dca6a1';c.fillRect(x-8,y-67,4,3);c.fillRect(x+4,y-67,4,3);}c.restore();
}
function sprite(c,id,x,y,t,mode=0,facing=1){const im=spriteImage(id);if(!ready(im))return;const sw=compactSprites?128:256,sh=compactSprites?256:512;let st=animStates.get(id);if(!st||t<st.time)st={mode,old:mode,time:t};if(st.mode!==mode)st={mode,old:st.mode,time:t};animStates.set(id,st);const frameFor=m=>Math.floor(t*(m===2?14:m===1?10:m===3?7:m===6?8:5))%8;const frame=frameFor(mode);c.save();c.translate(Math.round(x),Math.round(y));c.scale(facing,1);c.fillStyle='#09080d80';c.beginPath();c.ellipse(0,0,13,3,0,0,Math.PI*2);c.fill();let blend=t===0?1:Math.max(0,Math.min(1,(t-st.time)/.12));let alpha=c.globalAlpha;if(!Number.isFinite(alpha))alpha=1;if(st.old!==mode&&blend<1){c.globalAlpha=alpha*(1-blend);c.drawImage(im,frameFor(st.old)*sw,st.old*sh,sw,sh,-18,-73,36,72);c.globalAlpha=alpha*blend;}c.drawImage(im,frame*sw,mode*sh,sw,sh,-18,-73,36,72);c.globalAlpha=alpha;c.restore()}
const portraitArt252=new Map(),portraitRequest252=new WeakMap();
const dev11Portraits=new Set(["girl", "conductor", "seven", "evelyn", "thomas", "clara", "stranger"]);
const refinedPortraits252=new Set(['rowan','detective','prof',...dev11Portraits]);
const portraits26=new AssetCache24(24*1024*1024,24);
const RIM26={ordinary:'#f0b06a',corrupted:'#e0524f',reflection:'#8fc4ea',forgotten:'#c9c79a',memory:'#f0a9a0'};
/** Conversation portrait from the shared cast; keeps trying until the image has decoded. */
export function portrait26(canvas,id,expression=0){
 const path=portraitPath26(id,expression);if(!path||typeof Image==='undefined')return false;
 const im=portraits26.get(path,384*480*4,load24),token=canvas.token26=path;
 const draw=()=>{if(canvas.token26!==token||!ready(im))return;const c=canvas.getContext('2d');c.imageSmoothingEnabled=true;c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(im,0,0,canvas.width,canvas.height);};
 if(ready(im))draw();else im.addEventListener?.('load',draw,{once:true});return true;
}
const V26_NPC=/^c\d+-npc-/;
function person26(c,o,t,realm,s,speaking,bad){
 const id=castId26(o.id);if(!id)return false;const moving=Math.abs(o.x-(npcLast26.get(o.id)?.x??o.x)),d=moving>.02&&moving<8?Math.sign(o.x-npcLast26.get(o.id).x):0;npcLast26.set(o.id,{x:o.x});
 const near=Math.abs(o.x-s.x)<190,facing=near?(s.x>=o.x?1:-1):d||((o.x*7)%2?1:-1);
 drawFigure26(c,id,o.x/2,199,{t:t+o.x*.013,pose:!near&&d?1:0,facing,rim:RIM26[realm],ambient:bad?.4:.2,speaking:speaking!=null&&castId26(speaking)===id});return true;
}
const npcLast26=new Map();
let preloaded26='';function preload26(s,realm,quality){const k=`${s.room}:${realm}:${quality}`;if(k===preloaded26||typeof Image==='undefined')return;preloaded26=k;for(const n of[s.room+1,s.room-1]){const e=room26(n,realm,quality);if(e)new Image().src=e.path;}}
export function portrait(canvas,id,expression=0,native=true){
 const token={id,expression,native};portraitRequest252.set(canvas,token);
 let im=asset(id+'-portrait');
 if(native&&refinedPortraits252.has(id)&&typeof Image!=='undefined'){
  let candidate=portraitArt252.get(id);
  if(!candidate){candidate=new Image();candidate.decoding='async';portraitArt252.set(id,candidate);candidate.src=`assets/${dev11Portraits.has(id)?'v252-dev11':'v252-dev10'}/${id}-portrait.svg`;}
  if(ready(candidate))im=candidate;
  else if(!candidate.complete){candidate.addEventListener?.('load',()=>{if(portraitRequest252.get(canvas)===token)portrait(canvas,id,expression,native)},{once:true});}
 }
 if(!ready(im))return fallbackPortrait(canvas,id);
 const c=canvas.getContext('2d');c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(im,Math.max(0,Math.min(7,Math.floor(Number(expression)||0)))*384,0,384,480,0,0,canvas.width,canvas.height);
}
function shadow(c,x,y,bad){c.save();c.translate(x,y);c.scale(1,.28);glow(c,4,4,29,bad?'#07040b9a':'#09070b88');c.restore();}
function landscape(c,x,t,kind,bad){c.save();let off=(t*12)%100;let col=bad?'#201925':'#192735';if(kind===1){for(let k=0;k<3;k++){c.beginPath();c.moveTo(x+k*38-25,98);c.lineTo(x+k*38-5,49+k*3);c.lineTo(x+k*38+35,98);c.fillStyle=col;c.fill();}}else if(kind===2){r(c,x,89,82,7,'#46505a');for(let k=0;k<5;k++)r(c,x+k*24-off,91,5,18,'#171b25');}else if(kind===3){r(c,x,37,82,70,'#0c101cbb');for(let k=0;k<5;k++)r(c,x+k*24-off,39,3,65,'#30303a');}else if(kind===4){for(let k=0;k<4;k++){let xx=x+k*30-off;r(c,xx,65,27,34,'#28272d');r(c,xx+5,72,7,9,'#897451');r(c,xx+16,72,6,9,'#615747');}r(c,x,98,82,3,'#635a56');}c.restore();}
function scenery(c,x,t,bad,preset,reduced,a,fx){let tt=reduced?0:t;c.save();c.beginPath();c.rect(x,37,82,70);c.clip();let sky=c.createLinearGradient(0,37,0,107);sky.addColorStop(0,bad?'#401e30':'#142637');sky.addColorStop(1,bad?'#161323':'#344c61');c.fillStyle=sky;c.fillRect(x,37,82,70);r(c,x+60,43,12,12,bad?'#b14955':'#8b9aa6');for(let layer=0;layer<3;layer++){let shift=tt*(3+layer*11),col=['#293748','#1b2938','#111c29'][layer];for(let k=0;k<11;k++){let xx=x+((k*17-shift)%110+110)%110-14,h=10+rnd(k+layer*20)*25+layer*5; c.fillStyle=col;c.beginPath();c.moveTo(xx,97-h);c.lineTo(xx-9-layer,99);c.lineTo(xx+9+layer,99);c.fill();r(c,xx-1,90,2,14,col)}}for(let k=0;k<Math.ceil(preset.rain*(a.intensity||.35));k++){let xx=x+(rnd(k+20)*94+tt*7)%94,yy=37+(rnd(k+90)*90+tt*95)%90;line(c,xx,yy,xx-2-(a.wind||0)*4,yy+7,'#d7e6ed35')};if(preset.fog)for(let k=0;k<preset.fog;k++)glow(c,x+(k*32+tt*4)%82,97,25,'#b5c4d51b');landscape(c,x,tt,a.landscape||0,bad);for(let k=0;k<8;k++){let xx=x+5+rnd(k+16)*72,yy=40+(rnd(k+29)*64+tt*(2+k%3))%64;line(c,xx,yy,xx,yy+3,'#b2c4d04a',.6)}if(preset.fog)glow(c,x+41,105,39,'#a8bcc331');line(c,x+3,41,x+28,65,'#e2e0cf18',1.5);line(c,x+45,42,x+70,67,'#e2e0cf12',1);if(bad&&fx.scares&&(a.event==='window'||Math.sin(tt*.55)>.92)){r(c,x+35,62,8,30,'#161320');r(c,x+35,56,8,9,'#a69a9a');}c.restore();r(c,x+39,37,3,70,'#5e463a');r(c,x+40,37,1,70,'#9c7952');}
// Independently drawn distant landscape and rain, clipped behind the new window frames.
function window251(c,x,t,cam,realm,q,reduced,a){
 const tt=reduced?0:t;
 const colors={ordinary:['#182b3b','#334756','#111e2a'],corrupted:['#27111d','#5b2532','#190d17'],reflection:['#122b41','#426475','#152336'],forgotten:['#283337','#505c5c','#20272a'],memory:['#443042','#98775b','#38232a']}[realm];
 c.save();c.beginPath();c.rect(x+6,40,31,65);c.rect(x+43,40,31,65);c.clip();
 const sky=c.createLinearGradient(0,39,0,106);sky.addColorStop(0,colors[0]);sky.addColorStop(1,colors[1]);c.fillStyle=sky;c.fillRect(x+3,39,76,67);
 for(let layer=0;layer<3;layer++){
  const offset=(tt*(2+layer*6)+(reduced?0:cam)*(0.018+layer*.025))%92;
  c.fillStyle=layer===0?colors[1]:colors[2];c.globalAlpha=.5+layer*.22;
  for(let i=0;i<8;i++){let xx=x+((i*17-offset+184)%92)-10,h=8+rnd(i+layer*33)*24+layer*5;c.beginPath();c.moveTo(xx-12,105);c.lineTo(xx,104-h);c.lineTo(xx+14,105);c.fill();}
 }
 c.globalAlpha=1;
 for(let k=0;k<Math.ceil(q.rain*(a.intensity||.35));k++){
  const xx=x+3+(rnd(k+80)*76+tt*5)%76,yy=40+(rnd(k+31)*70+tt*78)%66;
  line(c,xx,yy,xx-1.8-(a.wind||0)*2,yy+5,'#d6e4ed45',.42);
 }
 if(q.fog)glow(c,x+41,98,45,realm==='memory'?'#edcb8b28':'#a0bdcb20');
 line(c,x+8,42,x+33,72,'#e8e6d044',.6);line(c,x+48,42,x+73,72,'#e8e6d032',.45);
 if(realm==='reflection'){line(c,x+7,41,x+32,103,'#b9e6f478',.6);line(c,x+44,41,x+66,104,'#b9e6f478',.6);}
 c.restore();
}
function foreground251(c,cam,t,reduced,realm){
 // Subtle transparent atmospheric foreground layer, separate from the world base.
 const shift=reduced?0:cam*.055;
 c.save();c.globalAlpha=.40;
 for(let i=0;i<4;i++)glow(c,((i*195+52-shift+800)%800)-20,226+Math.sin(i+t*.3)*3,75,realm==='corrupted'?'#7d19321d':'#b9c4cd13');
 c.restore();
}
function item(c,o,s){let x=o.x/2,y=o.id==='timetable'?84:o.id==='window'?90:o.id==='mirror'?75:o.id==='door'?120:173;let bad=s.midnight;if(o.kind==='v6'){let done=s.inventory6?.opened?.includes(o.id)||s.inventory6?.completed?.includes(o.id);let door=o.id==='v6entry'||o.id==='v6exit';if(door){r(c,x-15,45,30,132,'#362a28');r(c,x-12,48,24,124,'#896244');r(c,x+7,110,3,4,'#ecd39b');}else{r(c,x-14,154,28,21,'#21191b');r(c,x-12,156,24,17,done?'#443e35':'#805b3d');r(c,x-10,156,2,17,'#b49762');r(c,x+8,156,2,17,'#b49762');if(done){r(c,x-12,148,24,7,'#62482f');r(c,x-10,153,20,3,'#251c1d');}else r(c,x-3,162,6,4,'#d0af73');}return;}switch(o.id){case'case':r(c,x-15,159,30,19,'#211a20');r(c,x-13,161,26,15,'#805940');r(c,x-11,161,2,15,'#bd9258');r(c,x+9,161,2,15,'#bd9258');r(c,x-5,156,10,3,'#a07a4e');r(c,x-2,168,4,4,'#c6a05e');break;case'cabinet':r(c,x-19,94,38,80,'#17141c');r(c,x-16,97,32,74,'#5e4b41');r(c,x-13,100,26,28,'#302b30');r(c,x-12,131,24,36,'#463a37');r(c,x+9,134,4,5,'#c8a66d');break;case'mirror':r(c,x-19,48,38,67,'#392b24');r(c,x-17,50,34,63,'#a58559');r(c,x-14,53,28,57,bad?'#634452':'#657987');line(c,x-12,56,x+11,82,'#dce3dd55',1);if(bad&&ready(images.entity))c.drawImage(images.entity,x-11,59,22,45);break;case'door':r(c,x-20,36,40,137,'#241d24');r(c,x-17,39,34,131,'#79533d');r(c,x-14,42,28,38,'#4e352f');r(c,x-14,83,28,82,'#583c34');r(c,x+9,116,4,4,'#d8b579');c.fillStyle='#d4bb93';c.font='8px monospace';c.fillText('07',x-5,70);break;case'window':case'seat':case'sleeper':case'hide':break;case'receiver':r(c,x-11,148,22,21,'#312c30');r(c,x-9,150,18,8,'#8f7854');r(c,x-8,152,10,4,'#171822');r(c,x+5,152,3,3,'#e0a56e');for(let i=0;i<4;i++)r(c,x-7,160+i*2,14,1,'#705e50');break;case'battery':r(c,x-8,163,16,8,'#24252b');r(c,x-6,164,11,6,'#a69258');r(c,x+5,165,2,4,'#d3c7ac');break;case'switch':r(c,x-4,110,8,12,'#b1976c');r(c,x-1,112,2,5,'#26232a');break;case'luggage':r(c,x-13,157,26,18,'#513d35');r(c,x-9,158,2,15,'#a9895e');r(c,x+7,158,2,15,'#a9895e');break;default:r(c,x-8,y-6,16,12,'#221b1e');r(c,x-7,y-7,14,11,'#c8b28c');for(let i=0;i<3;i++)r(c,x-5,y-5+i*3,10-i*2,1,'#6d5042');}
if(o.kind!=='prop'&&!s.clues.includes(o.id)&&!s.solved.includes(o.id)){glow(c,x,y-15,7,'#dfb66d50');r(c,x-1,y-16,2,3,'#ebc98a')}}

function medicalObject(c,o,s){const x=o.x/2,y=200;const id=o.id;
 if(id.includes('puzzle-')){r(c,x-24,145,48,34,'#171a20');r(c,x-21,148,42,28,'#5c5146');r(c,x-16,153,32,4,'#c0a77d');for(let i=0;i<3;i++){r(c,x-13+i*12,162,7,8,'#26313a');r(c,x-12+i*12,164,5,4,'#d6bb82');}return;}
 if(id.includes('door-')||id.includes('enter-')||id.includes('return-')||id.includes('ward-loop')){r(c,x-22,35,44,145,'#1a1b22');r(c,x-18,39,36,137,'#5b4b43');r(c,x-14,43,28,34,'#303a43');r(c,x-14,82,28,90,'#463b37');r(c,x+10,112,3,5,'#c7aa78');return;}
 if(id.includes('cover-')){r(c,x-23,52,46,124,'#34313a');for(let k=0;k<5;k++)r(c,x-19+k*9,55,5,116,k%2?'#8c7b70':'#a08b79');r(c,x-24,52,48,5,'#c2a879');return;}
 if(id.includes('prop-')){r(c,x-20,148,40,28,'#25282c');r(c,x-17,151,34,22,'#6b665d');r(c,x-13,154,26,4,'#a5a093');r(c,x-11,161,22,8,'#343b41');return;}
 if(id.includes('memory-device')){r(c,x-22,111,44,65,'#252a32');r(c,x-18,115,36,57,'#75604a');r(c,x-13,121,26,25,'#263a45');glow(c,x,132,18,'#7cc7c366');r(c,x-13,151,26,3,'#c4a775');for(let i=0;i<3;i++)r(c,x-12+i*10,158,5,5,'#c1a06b');return;}
 if(id.includes('exit')){r(c,x-21,37,42,140,'#1d1d24');r(c,x-17,41,34,132,'#6d5644');r(c,x-13,45,26,124,'#39434a');r(c,x+9,111,3,5,'#d3b783');return;}
 r(c,x-12,156,24,17,'#2b2b31');r(c,x-9,158,18,13,'#c2aa82');r(c,x-6,161,12,2,'#675443');
}
function medicalCharacter(c,o,t){const id=o.id.replace('c17-npc-',''),key=id.replace('17',''),im=medicalSprite(key);const x=o.x/2,y=200+Math.sin(t*2.2)*1.4;if(ready(im)){c.drawImage(im,x-25,y-80,50,80);return;}const palettes={eleanor:['#28323b','#8d7463','#d6bba5'],ashford:['#34323a','#6d645d','#c8a88e'],clara:['#34414b','#a17c64','#d7b9a3'],patient:['#5a5359','#c6c0b9','#c9b09b'],vane:['#2e2937','#80718a','#d4b4a2']};const q=palettes[key]||palettes.patient;r(c,x-13,149,26,32,q[0]);r(c,x-10,122,20,25,q[2]);r(c,x-12,119,24,8,q[1]);r(c,x-7,132,3,2,'#181820');r(c,x+4,132,3,2,'#181820');r(c,x-9,181,7,19,'#25242a');r(c,x+2,181,7,19,'#25242a');}
export function render(canvas,s,cam,t,settings,walking,facing,running=false,speaking=null,transition=0,motion={},npcTime=t,a={}){revisedAvatar23=s.progress23?avatarId(s.avatar):null;revisedBackground23=!!s.progress23;const nextCompact=!['ultra','maximum'].includes(settings.quality);if(nextCompact!==compactSprites){for(let k of Object.keys(images))if(k.includes('-sheet'))delete images[k];compactSprites=nextCompact;}let fx=effects(settings);let realm=realityId(s);let premium=settings.premium24===true;const v26=premium&&settings.v26===true;const relit=v26?manifestImage252(room26(s.room,realm,settings.quality),backgrounds24):null,relitReady=ready(relit);const native=relit?relit:premium&&settings.nativeArt251===true?illustrated251(s,realm,settings.quality):null,nativeReady=ready(native),upgrade=premium&&!nativeReady&&!(v26&&native)?background24(s,realm,native?'low':settings.quality):null,nativePlayer=!v26&&premium&&settings.nativeArt251===true?illustratedPlayer251(s,settings.modular252===true,settings.refinedAnatomy252===true):null,playerNative=ready(nativePlayer),player=playerNative?nativePlayer:premium&&!v26?player24(s):null;let bg=nativeReady?native:v26&&native?null:ready(upgrade)?upgrade:roomImage(s.room<5&&['ordinary','corrupted'].includes(realm)?`room-${s.room}-${Number(realm==='corrupted')}`:`realm-${s.room}-${realm}`, (premium||['low','medium'].includes(settings.quality)));if(v26&&!nativeReady&&(relit||native)){canvasSize251(canvas,settings);const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle='#07070c';c.fillRect(0,0,canvas.width,canvas.height);return;}if(v26&&nativeReady)preload26(s,realm,settings.quality);if(!ready(bg)||(!v26&&!ready(player)&&!ready(spriteImage(avatarId(s.avatar))))){canvasSize251(canvas,settings);return fallback(canvas,s,cam,t,settings,walking,facing);}canvasSize251(canvas,settings);let c=canvas.getContext('2d'),z=zoomOf(settings),q=PRESETS[textureQuality251(settings.quality)]||PRESETS.high,bad=realm!=='ordinary',reduced=settings.reduced,tt=reduced?0:t,painted=relitReady?{lamps:[23,26].includes(s.room)?[]:LAMPS26,windows:windows26(s.room,realm)}:nativeReady?PAINTED252[`${s.room}:${realm}`]:null;
c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingEnabled=settings.smooth251!==false&&premium;c.imageSmoothingQuality=['ultra','maximum'].includes(settings.quality)?'high':'medium';let d=canvas.width/960,shake=!fx.shake?0:(motion.shake||0)*Math.sin(t*53)*3;c.setTransform(2*z*d,0,0,2*z*d,(-cam*z+shake)*d, (1-z)*190*2*d+(fx.motion?Math.sin(t*2.1)*.85*d:0));c.drawImage(bg,0,0,720,240);
if(premium&&q.lights){c.save();let shade=c.createLinearGradient(0,0,0,240);shade.addColorStop(0,'#090b1540');shade.addColorStop(.55,'#00000000');shade.addColorStop(1,'#080b1048');c.fillStyle=shade;c.fillRect(0,0,720,240);c.restore();}if(s.room>=20&&s.campaign18){const f=s.campaign18.flags||{};c.fillStyle=s.campaign18.era==='Past'?'#d5a56c15':s.campaign18.era==='Future'?'#4a9ed52a':'#00000000';c.fillRect(0,0,720,240);if(s.room===21){c.fillStyle=f.gate?'#8ba687':'#6d4949';c.fillRect(665,74,20,90);}if(s.room===22&&f.echo){c.fillStyle='#b6d8d955';c.fillRect(455,65,12,112);}}for(let i=0;i<6;i++){let x=55+i*116;if(!painted&&s.room<3&&(s.room===0||i%2===0)){if(nativeReady&&scene252(s.room,realm,settings.quality,PREMIUM_TEXTURES_AVAILABLE)?.origin==='vector251')window251(c,x,tt,cam,realm,q,reduced,a);else scenery(c,x,tt,bad,q,reduced,a,fx);}if(q.lights&&!painted){shadow(c,x+15,171,bad);shadow(c,x+70,171,bad);let flicker=bad&&fx.flash?.88+.12*Math.sin(t*3+i*9):1;c.save();c.globalAlpha=flicker;glow(c,x+42,32,86,bad?'#b63e4f65':'#f4be7860');glow(c,x+42,195,38,bad?'#8e304236':'#d39c5140');c.restore()}}
if(nativeReady&&!v26){const layer=completeRailwayLayer252(s.room);if(layer){const detail=manifestImage252(layer,railwayLayers252);if(ready(detail))c.drawImage(detail,0,0,720,240);railwayAtmosphere252(c,s.room,realm,tt,q,reduced,fx.motion);}}
if(painted){
 const [lampCore,lampFloor]=vestibuleLight(realm);
 for(const w of painted.windows)windowMotion(c,w,tt,q,reduced,fx.motion,realm);
 if(q.lights)for(const x of painted.lamps){c.save();c.globalAlpha=fx.motion&&!reduced?.92+.08*Math.sin(tt*2+x):.95;glow(c,x,65,78,lampCore);glow(c,x,195,38,lampFloor);c.restore();}
 if(s.room===9){
  const face=blackwaterClock(realm);
  const clock=manifestImage252({path:face.path,width:128,height:128},players24);
  if(ready(clock))c.drawImage(clock,face.x,face.y,face.w,face.h);
  blackwaterSteam(c,tt,q,reduced,fx.motion);
  if(realm==='corrupted')blackwaterCorruption(c,tt,q,reduced,fx.motion);
 }
 if(realm==='forgotten')forgottenDust(c,tt,q,reduced,fx.motion);
 if(realm!=='reflection'&&realm!=='forgotten'&&realm!=='memory'&&!reduced&&fx.motion)for(const w of painted.windows){c.save();c.beginPath();c.rect(w.x,w.y,w.w,w.h);c.clip();for(let k=0;k<Math.ceil(q.rain*.18);k++){const x=w.x+(rnd(k+34)*w.w+tt*4)%w.w,y=w.y+(rnd(k+85)*w.h+tt*64)%w.h;line(c,x,y,x-1.4,y+5,'#d7e6ed35',.4);}c.restore();}
}
for(let o of s.endingPresentation24?[]:activeObjects(s,npcTime,false)){if(v26){if((o.kind==='npc'||V26_NPC.test(o.id))&&person26(c,o,tt,realm,s,speaking,bad))continue;if(o.kind!=='npc'&&!['hide','sleeper','window','seat'].includes(o.id)){const taken=s.inventory6?.opened?.includes(o.id)||s.inventory6?.completed?.includes(o.id)||s.clues?.includes(o.id)||s.solved?.includes(o.id);if(!(s.room===9&&drawStation26(c,o,tt)))drawProp26(c,o,tt,!!taken);sparkle26(c,o.x/2,s.room===9?122:114,t,false,!!taken);continue;}}
if(q.lights&&o.kind==='npc')shadow(c,o.x/2,200,bad);if(o.id.startsWith('c22-npc-'))arrivalCharacter22(c,o,tt);else if(o.kind==='v23'){r(c,o.x/2-7,182,14,9,'#917c53');r(c,o.x/2-5,183,10,6,'#e3cc9b');}else if(o.kind==='v22')medicalObject(c,o,s);else if(o.id.startsWith('c21-npc-'))conductorCharacter21(c,o,tt);else if(o.kind==='v21')medicalObject(c,o,s);else if(o.id.startsWith('c20-npc-'))memoryCharacter20(c,o,tt);else if(o.kind==='v20')medicalObject(c,o,s);else if(o.id.startsWith('c19-npc-'))archiveCharacter(c,o,tt);else if(o.kind==='v19')medicalObject(c,o,s);else if(o.id.startsWith('c18-npc-'))stationCharacter(c,o,tt);else if(o.kind==='v18')medicalObject(c,o,s);else if(o.id.startsWith('c17-npc-'))medicalCharacter(c,o,tt);else if(o.kind==='v17')medicalObject(c,o,s);else if(o.id.startsWith('c16-npc-'))sprite(c,o.id.slice(8)==='rowan16'?'rowan':o.id.slice(8),o.x/2,200,tt,0,1);else if(o.id.startsWith('c15-npc-'))sprite(c,o.id.slice(8),o.x/2,200,tt,0,1);else if(o.id.startsWith('c14-npc-'))sprite(c,o.id.slice(8),o.x/2,200,tt,0,1);else if(o.kind==='npc')sprite(c,o.id,o.x/2,200,tt,speaking===o.id?3:o.mode??(bad?5:4),o.id==='detective'?-1:1);else {
 const p=painted?(s.room===9?blackwaterProp(o):vestibuleProp(o)):null;
 const im=p?manifestImage252({path:p.path,width:p.w*4,height:p.h*4},players24):null;
 if(ready(im))c.drawImage(im,o.x/2-p.w/2,p.y,p.w,p.h);
 else item(c,o,s);
 }}
if(bad&&s.room===0&&fx.scares&&fx.motion&&Math.sin(t*.72)>.92&&ready(images.entity)){c.save();c.globalAlpha=.55+.28*Math.sin(t*5);c.drawImage(images.entity,608,105,52,96);c.restore()}
if(s.campaign22?.pending==='the-threshold-keeper'&&s.room===32){const o={id:'c22-npc-rowan22',x:s.campaign22.escort.x};if(!v26||!person26(c,o,tt,realm,s,null,bad))arrivalCharacter22(c,o,tt);}
if(s.endingPresentation24){for(const marker of s.endingMarkers24||[]){const x=marker.x/2;r(c,x-6,176,12,22,marker.done?'#677e64':marker.trail?'#5c9b9b':'#b49363');r(c,x-4,178,8,4,marker.trail?'#bde6e4':'#dfc999');if(marker.trail){c.strokeStyle='#bde6e4';c.lineWidth=1;c.strokeRect(x-8,173,16,27);}}}
if(v26){c.save();if(motion.hidden)c.globalAlpha=.5;drawFigure26(c,avatarId(s.avatar),s.x/2,200,{t:tt||.01,pose:pose24(motion,walking,running),facing,outfit:outfitOf(s),rim:RIM26[realm],ambient:bad?.32:.12});c.restore();}
else{if(q.lights)shadow(c,s.x/2,200,bad);if(ready(player)){c.save();if(motion.hidden)c.globalAlpha=.45;drawPlayer24(c,player,s.x/2,200,tt,pose24(motion,walking,running),facing,playerNative?128:64);c.restore();}else {if(motion.hidden){c.save();c.globalAlpha=.3;}c.save();if(outfitOf(s)!=='Original')c.filter=({Sepia:'sepia(0.45)',Moonlight:'hue-rotate(35deg)',Crimson:'hue-rotate(-35deg)',Forest:'hue-rotate(85deg) saturate(.8)',Ivory:'saturate(.3) brightness(1.2)',Weathered:'sepia(.45) saturate(.6)',Railworker:'hue-rotate(165deg) saturate(.7)',Silverglass:'saturate(.15) brightness(1.3)',Nocturne:'hue-rotate(45deg) brightness(.72)'})[outfitOf(s)]||'none';sprite(c,avatarId(s.avatar),s.x/2,200,tt,motion.hidden?7:motion.crouch?(walking?6:7):walking?(running?2:1):bad?5:0,facing);if(OUTFITS23.includes(outfitOf(s)))drawOutfitOverlay(c,outfitOf(s).toLowerCase().replace(/^the /,'').replaceAll(' ','-'),s.x/2,200,facing);else if(outfitOf(s)==='Arrival Steward')drawOutfitOverlay(c,'arrival-steward',s.x/2,200,facing);else if(outfitOf(s)==='Dawn Traveller')drawOutfitOverlay(c,'dawn-traveller',s.x/2,200,facing);else if(outfitOf(s)==='Locomotive Surveyor')drawOutfitOverlay(c,'locomotive-surveyor',s.x/2,200,facing);else if(outfitOf(s)==='Railway Steward')drawOutfitOverlay(c,'railway-steward',s.x/2,200,facing);else if(outfitOf(s)==='Memory Cartographer')drawOutfitOverlay(c,'memory-cartographer',s.x/2,200,facing);else if(outfitOf(s)==='Reconstruction Attendant')drawOutfitOverlay(c,'reconstruction-attendant',s.x/2,200,facing);else if(outfitOf(s)==='Ward Attendant')drawOutfitOverlay(c,'ward-attendant',s.x/2,200,facing);else if(outfitOf(s)==='Archive Explorer')drawOutfitOverlay(c,'archive-explorer',s.x/2,200,facing);else if(outfitOf(s)==='Station Surveyor')drawOutfitOverlay(c,'station-surveyor',s.x/2,200,facing);else if(outfitOf(s)==='Clockwork Technician')drawOutfitOverlay(c,'clockwork-technician',s.x/2,200,facing);else if(outfitOf(s)==='Archive Custodian')drawOutfitOverlay(c,'archive-custodian',s.x/2,200,facing);else if(outfitOf(s)==='Records Investigator')drawOutfitOverlay(c,'records-investigator',s.x/2,200,facing);c.restore();if(motion.hidden)c.restore();}}
if(realm==='reflection'&&!motion.hidden){c.save();c.globalAlpha=.26;if(v26)drawFigure26(c,avatarId(s.avatar),s.x/2-24+Math.sin(tt*1.8)*9,166,{t:tt*.65,pose:1,facing:-facing,outfit:outfitOf(s),rim:RIM26.reflection,ambient:.4});else if(ready(player))reflection252(c,player,s.x/2-24+Math.sin(tt*1.8)*9,166,tt*.65,1,-facing,playerNative?128:64);else sprite(c,avatarId(s.avatar),s.x/2-24+Math.sin(tt*1.8)*9,166,tt*.65,1,-facing);c.restore();}
if(s.campaign16&&s.room>=14&&realm==='reflection'&&settings.reflectionEffects16!==false&&settings.realityEffects!==false){c.save();c.globalAlpha=.29;let rx=Number.isFinite(motion.reflectedX)?motion.reflectedX:1440-s.x;if(v26)drawFigure26(c,avatarId(s.avatar),rx/2,166,{t:tt,pose:walking?1:0,facing:-facing,outfit:outfitOf(s),rim:RIM26.reflection,ambient:.4});else if(ready(player))reflection252(c,player,rx/2,164,tt,walking?1:0,-facing,playerNative?128:64);else sprite(c,avatarId(s.avatar),rx/2,164,tt,walking?1:0,-facing);c.restore();}if(s.enemyV10?.active&&s.enemyV10.active.room===s.room){if(s.campaign16&&s.enemyV10.active.id==='the-doppelganger'){c.save();c.globalAlpha=.87;if(v26)drawFigure26(c,{...castOf26(avatarId(s.avatar)),skin:'#8d8f9c',hair:'#0d0c12',coat:'#23212c',trim:'#7a2030'},s.enemyV10.active.x/2,199,{t:tt,pose:1,facing:-facing,rim:'#d04a55',ambient:.4});else{c.filter='saturate(.3) hue-rotate(45deg)';sprite(c,avatarId(s.avatar),s.enemyV10.active.x/2,200,tt,1,-facing);}c.restore();}else if(!v26||!drawFoe26(c,s.enemyV10.active.id,s.enemyV10.active.x/2,199,{t:tt,phase:s.enemyV10.active.phase,facing:s.x>=s.enemyV10.active.x?1:-1}))drawEnemy(c,s.enemyV10.active,tt,premium,settings.nativeArt251===true);}

if(fx.scares&&fx.motion&&realm!=='ordinary'&&realm!=='corrupted'&&Math.sin(tt*.41)>.96){const im=v26?null:realmEntity(realm);if(v26)ghost26(c,realm,realm==='forgotten'?600:realm==='memory'?360+Math.sin(tt*.8)*80:Math.max(30,Math.min(680,s.x/2+100)),194,tt);else if(ready(im)){c.save();c.globalAlpha=.48;c.translate(realm==='forgotten'?600:realm==='memory'?360+Math.sin(tt*.8)*80:Math.max(30,Math.min(680,s.x/2+100)),170);c.scale(realm==='reflection'?-1:1,1);c.drawImage(im,-28,-98,56,98);c.restore();}}
let focus=s.endingPresentation24?null:nearest(s,npcTime);if(focus&&!motion.hidden){let x=focus.x/2;if(v26){focusRing26(c,x,tt);const person=focus.kind==='npc'||V26_NPC.test(focus.id);sparkle26(c,x,person?120:s.room===9?122:114,t,true);}else{c.strokeStyle='#e5c58dba';c.lineWidth=.6;c.strokeRect(x-13,186,26,17);}}
if(motion.door>0){let open=Math.sin(Math.PI*motion.door/.42)*9;for(let x of [0,700]){r(c,x,35,20,143,'#0b0d15');r(c,x,35,Math.max(2,10-open),143,'#8c6449');r(c,x+10+open,35,Math.max(2,10-open),143,'#75523b');}}
if(motion.dim)r(c,0,0,720,240,'#0809147a');
if(bad&&fx.scares&&motion.encounter>0&&ready(images.entity)){c.save();c.globalAlpha=Math.min(.85,motion.encounter);c.drawImage(images.entity,Math.max(24,Math.min(650,s.x/2+85)),85,65,115);c.restore();}
// Layer world-space effects before the screen-space vignette.
if(q.lights){for(let i=0;i<6&&!painted;i++){let x=97+i*116; c.save();c.globalAlpha=.65;glow(c,x,32,112,bad?'#b9344b58':'#ffcb8454');c.restore();}for(let i=0;i<6;i++){let x=55+i*116;if(!painted&&s.room<3&&(s.room===0||i%2===0)){c.save();c.beginPath();c.rect(x,37,82,70);c.clip();if(Math.abs(s.x/2-(x+41))<70&&!motion.hidden){const ref=spriteImage(avatarId(s.avatar));if(ready(ref)){c.globalAlpha=.13;c.drawImage(ref,0,0,compactSprites?128:256,compactSprites?256:512,x+30,49,22,56);}}if(bad&&fx.scares&&a.event==='passenger'&&i===2){c.globalAlpha=.55;glow(c,x+41,76,24,'#bc9ca247');}c.restore();}}}
if(q.fog)for(let i=0;i<q.fog*2;i++)glow(c,(i*113+tt*4)%740,185+Math.sin(i+tt*.1)*9,70,bad?'#9a738a12':'#a8b9c512');
if(bad&&a.event==='object'&&fx.scares){r(c,535,165+Math.sin(tt*3)*2,23,10,'#352632');}
if(bad&&a.event==='shadow'&&fx.scares&&ready(images.entity)){c.save();c.globalAlpha=.36;c.drawImage(images.entity,Math.max(0,s.x/2-85),110,48,88);c.restore();}
if(q.lights&&fx.motion)for(let i=0;i<q.grain/2;i++){let xx=(rnd(i+70)*720+tt*(2+i%4))%720,yy=(rnd(i+92)*240+tt*.8)%240;r(c,xx,yy,.6,.6,'#efd9b34b');}
if(nativeReady&&scene252(s.room,realm,settings.quality,PREMIUM_TEXTURES_AVAILABLE)?.origin!=='legacy24'&&q.fog)foreground251(c,cam,tt,reduced,realm);c.setTransform(d,0,0,d,0,0);let vignette=c.createRadialGradient(480,238,100,480,238,560);vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,bad?'#170a16e0':'#070b13b5');c.fillStyle=vignette;c.fillRect(0,0,960,480);if(q.grain&&!reduced)for(let i=0;i<q.grain;i++)r(c,rnd(i+Math.floor(t*6))*960,rnd(i+330)*480,1,1,'#ffffff12');if(fx.flash&&a.lightning>0)r(c,0,0,960,480,`rgba(180,205,235,${a.lightning*.16})`);
if(bad||motion.dim){r(c,0,0,960,480,bad?'#09081435':'#09091430');}
if(a.flashlight&&a.battery>0&&!motion.hidden){let x=(s.x-cam)*z, y=400+(1-z)*380, strength=Math.max(.25,Math.min(1,Number(settings.brightness)||.7));c.save();c.globalCompositeOperation='screen';c.beginPath();c.moveTo(x,y-70*z);c.lineTo(x+facing*420*z,y-160*z);c.lineTo(x+facing*420*z,y+10*z);c.closePath();c.clip();glow(c,x+facing*100*z,y-70*z,330*z,`rgba(252,229,182,${strength*.38})`);c.restore();}
if(bad&&fx.distort&&fx.scares&&a.event==='shadow'){r(c,0,190+Math.sin(tt*14)*40,960,2,'#a7749c24');}if(transition>0&&fx.flash){c.fillStyle=`rgba(5,6,12,${Math.min(.85,transition)})`;c.fillRect(0,0,960,480)} }

const stationSprites={};function stationCharacter(c,o,t){const key=o.id.slice(8);if(!stationSprites[key]&&typeof Image!=='undefined'){let im=new Image();im.src=`assets/v18/${key}-sprite.png`;stationSprites[key]=im;}const im=stationSprites[key],x=o.x/2,y=200+Math.sin(t*2)*1.3;if(ready(im))c.drawImage(im,x-25,y-80,50,80);else{r(c,x-8,y-65,16,18,'#c7a689');r(c,x-14,y-47,28,40,'#3f4650');r(c,x-10,y-7,8,7,'#1c1b20');r(c,x+2,y-7,8,7,'#1c1b20');}}

const archiveSprites={};function archiveCharacter(c,o,t){const key=o.id.slice(8);if(!archiveSprites[key]&&typeof Image!=='undefined'){const im=new Image();im.src=`assets/v19/${key}-sprite.png`;archiveSprites[key]=im;}const im=archiveSprites[key],x=o.x/2,y=200+Math.sin(t*2)*1.3;if(ready(im))c.drawImage(im,x-25,y-80,50,80);else r(c,x-8,y-65,16,18,'#786c55');}

const memorySprites20={};function memoryCharacter20(c,o,t){const k=o.id.slice(8);if(!memorySprites20[k]&&typeof Image!=='undefined'){const im=new Image();im.src=`assets/v20/${k}-sprite.png`;memorySprites20[k]=im;}const im=memorySprites20[k];if(ready(im))c.drawImage(im,o.x/2-25,120+Math.sin(t*2),50,80);}

const conductorSprites21={};function conductorCharacter21(c,o,t){const k=o.id.slice(8);if(!conductorSprites21[k]&&typeof Image!=='undefined'){const im=new Image();im.src=`assets/v21/${k}-sprite.png`;conductorSprites21[k]=im;}const im=conductorSprites21[k];if(ready(im))c.drawImage(im,o.x/2-25,120+Math.sin(t*2),50,80);}

const arrivalSprites22={};function arrivalCharacter22(c,o,t){const k=o.id.slice(8);if(!arrivalSprites22[k]&&typeof Image!=='undefined'){const im=new Image();im.src=`assets/v22/${k}-sprite.png`;arrivalSprites22[k]=im;}const im=arrivalSprites22[k];if(ready(im))c.drawImage(im,o.x/2-25,120+Math.sin(t*2),50,80);}
