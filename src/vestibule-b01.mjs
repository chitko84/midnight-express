// Separately authored props and aligned, clipped atmospheric overlay.
export const VESTIBULE_PROPS=Object.freeze({
 case:{x:310,y:154,w:32,h:24},
 manifest:{x:470,y:160,w:20,h:16},
 battery:{x:550,y:162,w:20,h:10},
 switch:{x:850,y:108,w:12,h:16},
 cabinet:{x:1050,y:94,w:38,h:80},
 luggage:{x:1220,y:153,w:30,h:22}
});
export function vestibuleProp(o){
 const p=VESTIBULE_PROPS[o.id];return p&&o.r===1&&o.x===p.x?{...p,path:`assets/v252-b01/prop-${o.id}.svg`}:null;
}
export const vestibuleLight=realm=>realm==='memory'?['#ffdb8e46','#e9ad6340']:realm==='forgotten'?['#b8c8a52b','#819b7620']:realm==='reflection'?['#91d9ff48','#4e9cca35']:realm==='corrupted'?['#ef393d45','#a9272b35']:['#f4bb633d','#d39c512a'];
export function windowMotion(c,w,t,quality,reduced,active,realm){
 if(reduced||!active)return;
 c.save();c.beginPath();c.rect(w.x,w.y,w.w,w.h);c.clip();
 if(realm==='memory'){
  // Sparse petals moving behind the painted glass; no rain in this scene.
  const count=Math.min(12,Math.max(0,Math.ceil((Number(quality.rain)||0)/5)));
  for(let i=0;i<count;i++){
   const x=w.x+((i*31.7+t*(2+i%3))%w.w+w.w)%w.w;
   const y=w.y+((i*17.3+t*(3+i%4))%w.h+w.h)%w.h;
   c.globalAlpha=.24+.12*Math.sin(t+i);
   c.fillStyle=i%2?'#f6c8af':'#ffe6b5';
   c.fillRect(x,y,2.2,1.2);
  }
  c.restore();return;
 }
 if(realm==='reflection'){
  // Independent, clipped glints tracking the recursive mirror artwork. No outdoor rain/scenery.
  c.fillStyle='#bce5ff';
  for(let i=0;i<4;i++){
   const travel=((t*(11+i*2)+i*37)% (w.w+20)+w.w+20)%(w.w+20);
   const x=w.x+travel-10;
   c.globalAlpha=.055+.025*Math.sin(t*1.3+i);
   c.fillRect(x,w.y,2,w.h);
   c.globalAlpha=.025;
   c.fillRect(w.x+w.w-(x-w.x),w.y,4,w.h);
  }
  c.restore();return;
 }
 if(realm==='forgotten'){
  // Separate drifting condensation bands, clipped to glass. The painted windows
  // remain intact; no outdoor rain or moving mountains in this abandoned realm.
  for(let i=0;i<4;i++){
   const x=w.x+((t*(2+i)+i*31)%(w.w+30)+w.w+30)%(w.w+30)-15;
   const g=c.createLinearGradient(x,w.y,x+26,w.y);
   g.addColorStop(0,'#9aafab00');g.addColorStop(.5,'#b0c8bd22');g.addColorStop(1,'#9aafab00');
   c.fillStyle=g;c.globalAlpha=.45+.12*Math.sin(t*.6+i);
   c.fillRect(x,w.y,26,w.h);
  }
  c.restore();return;
 }
 // Translucent scenery silhouettes: independent overlay, not a full cutout/matte.
 const dark=realm==='corrupted'?'#100b1b':'#0b1b2b';
 c.globalAlpha=.16;c.fillStyle=dark;
 for(let layer=0;layer<2;layer++)for(let i=0;i<9;i++){
  const stride=22+layer*9,offset=((i*stride-t*(8+layer*16))%(w.w+stride)+w.w+stride)%(w.w+stride);
  const x=w.x+offset-stride/2, h=9+(i*13%17)+layer*6;
  c.beginPath();c.moveTo(x,w.y+w.h);c.lineTo(x+stride*.45,w.y+w.h-h);c.lineTo(x+stride,w.y+w.h);c.fill();
 }
 c.globalAlpha=.22;c.fillStyle='#dbe5ec';
 for(let i=0;i<Math.min(4,Math.ceil(quality.rain/20));i++){
  const x=w.x+((i*37-t*27) % w.w+w.w)%w.w;
  c.fillRect(x,w.y+w.h*.65,1,3);
 }
 c.restore();
}

// Independent dust overlay, deliberately sparse and deterministic. The caller
// controls effects/reduced-motion; no work occurs when disabled.
export function forgottenDust(c,t,quality,reduced,active){
 if(reduced||!active||!Number.isFinite(t))return;
 const count=Math.max(0,Math.min(24,Math.ceil((Number(quality.rain)||0)/3)));
 if(!count)return;
 c.save();c.fillStyle='#d6d4ad';
 for(let i=0;i<count;i++){
  const x=35+((i*137.17+t*(1.8+i%4))%650+650)%650;
  const y=32+((i*47.3+t*.8)%150+150)%150;
  c.globalAlpha=.06+.06*(1+Math.sin(t*.9+i));
  c.fillRect(x,y,i%3===0?1.2:.7,i%3===0?1.2:.7);
 }
 c.restore();
}
