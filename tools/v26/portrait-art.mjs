// Offline portrait painter (Chromium canvas). Exports 384x480 busts from the shared cast design.
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),cl=v=>Math.max(0,Math.min(255,Math.round(v)));
export const mix=(a,b,t)=>'#'+hx(a).map((v,i)=>cl(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const dark=(a,t)=>mix(a,'#0b0a12',t),lite=(a,t)=>mix(a,'#fff0d8',t),al=(h,a)=>h+cl(a*255).toString(16).padStart(2,'0');
function rng(seed){let s=[...seed].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261);return()=>{s=Math.imul(s^(s>>>15),2246822507)>>>0;s=Math.imul(s^(s>>>13),3266489909)>>>0;return((s^=s>>>16)>>>0)/4294967296;};}
const EX=[ // brow lift, brow tilt(+angry), eye open, smile, mouth open, gaze
 {b:0,t:0,e:1,m:.05,o:0,g:0},{b:-1,t:-.1,e:.88,m:1,o:0,g:0},{b:2.5,t:.75,e:.8,m:-.55,o:0,g:0},{b:-2,t:-.8,e:.74,m:-.75,o:0,g:3},
 {b:-7,t:-.2,e:1.32,m:-.1,o:1,g:0},{b:-3,t:-.55,e:1.02,m:-.35,o:0,g:-3},{b:1.5,t:.4,e:.72,m:-.15,o:0,g:2},{b:-6,t:-.75,e:1.42,m:-.6,o:.65,g:0}];
export function paint(cv,id,s,expression){
 const W=384,H=480,c=cv.getContext('2d'),R=rng(id),E=EX[expression];cv.width=W;cv.height=H;
 const P=d=>new Path2D(d),f=(d,col)=>{c.fillStyle=col;c.fill(d instanceof Path2D?d:P(d));},st=(d,col,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(d instanceof Path2D?d:P(d));};
 const soft=(d,col,b,al=1)=>{c.save();c.globalAlpha*=al;c.filter=`blur(${b}px)`;f(d,col);c.restore();},softS=(d,col,w,b,al=1)=>{c.save();c.globalAlpha*=al;c.filter=`blur(${b}px)`;st(d,col,w);c.restore();};
 const inside=(d,fn)=>{c.save();c.clip(d instanceof Path2D?d:P(d));fn();c.restore();};
 const lin=(x,y,x2,y2,...k)=>{const g=c.createLinearGradient(x,y,x2,y2);k.forEach((v,i)=>g.addColorStop(i/(k.length-1),v));return g;},rad=(x,y,r,a,b)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
 // carriage window at night with bokeh
 c.fillStyle=lin(0,0,W,H,'#1b1722','#0c0d15');c.fillRect(0,0,W,H);
 c.save();c.filter='blur(7px)';c.fillStyle=lin(0,20,0,330,'#16243a','#2a3b4e');c.fillRect(226,18,190,300);c.strokeStyle='#4b3423';c.lineWidth=16;c.strokeRect(226,14,190,308);c.fillStyle='#3b2519';c.fillRect(0,330,W,150);c.fillStyle='#4c1d27';c.beginPath();c.moveTo(196,0);c.quadraticCurveTo(262,140,212,330);c.lineTo(176,330);c.lineTo(176,0);c.fill();c.restore();
 for(let i=0;i<10;i++){c.fillStyle=rad(240+R()*140,60+R()*220,5+R()*13,al(i%3?'#f0b566':'#9fc0dd',.34),'#00000000');c.fillRect(0,0,W,H);}
 c.fillStyle=rad(52,86,190,'#f3a95570','#00000000');c.fillRect(0,0,W,H);
 const child=!!s.child,fem=!!s.female,age=s.age||0;c.save();c.translate(192,250);c.scale(1.2,1.2);c.translate(-191,-242);
 if(child){c.translate(192,480);c.scale(.95,.95);c.translate(-192,-462);}else if(!fem){c.translate(192,480);c.scale(1.04,1.02);c.translate(-192,-480);}
 const skin=s.skin,hw=fem?53:58,jaw=child?39:fem?33:43,chin=child?284:fem?294:299,cx=190;
 // hair mass behind the head
 const hair=s.hair,behind={long:`M${cx-66} 176C${cx-84} 260 ${cx-82} 350 ${cx-70} 410L${cx+74} 410C${cx+88} 340 ${cx+82} 250 ${cx+66} 176Z`,waves:`M${cx-68} 170C${cx-98} 240 ${cx-70} 290 ${cx-92} 372Q${cx-60} 400 ${cx-36} 380L${cx+44} 380Q${cx+80} 402 ${cx+92} 366C${cx+74} 300 ${cx+100} 240 ${cx+68} 170Z`,braid:`M${cx-62} 180Q${cx-76} 250 ${cx-60} 300L${cx+62} 300Q${cx+78} 250 ${cx+62} 180Z`,bob:`M${cx-66} 172C${cx-82} 230 ${cx-78} 280 ${cx-62} 306L${cx+64} 306C${cx+80} 280 ${cx+82} 230 ${cx+66} 172Z`,fringe:`M${cx-66} 172C${cx-84} 260 ${cx-80} 320 ${cx-66} 352L${cx+68} 352C${cx+82} 320 ${cx+84} 260 ${cx+66} 172Z`}[s.style];
 const strands=(path,n,x0,x1,y0,y1,sway=8)=>inside(path,()=>{for(let i=0;i<n;i++){const x=x0+R()*(x1-x0),y=y0+R()*(y1-y0)*.4,k=R();st(`M${x} ${y}C${x+(R()-.5)*sway} ${y+50} ${x+(R()-.5)*sway*2} ${y+100} ${x+(R()-.5)*sway*2} ${y1}`,al(k>.62?lite(hair,.05+R()*.13):dark(hair,.3+R()*.4),.3+R()*.3),.6+R()*1.7);}});
 if(behind){f(behind,lin(110,0,280,0,dark(hair,.25),dark(hair,.62)));strands(behind,120,100,285,170,400,14);}
 if(s.style==='bun'||s.style==='updo'){const y=s.style==='bun'?122:128,b=`M${cx-4} ${y+4}a36 31 0 1 1 1 0Z`;c.save();c.translate(s.style==='bun'?14:26,s.style==='bun'?4:14);f(b,lin(160,90,230,150,lite(hair,.12),dark(hair,.5)));strands(b,40,150,226,84,150,30);c.restore();}
 c.save();c.translate(0,-30);
 // shoulders, coat
 const sh=fem?s.child?92:104:126,coat=s.coat,body=`M${cx-24} 338C${cx-50} 356 ${cx-sh+18} 360 ${cx-sh} 392Q${cx-sh-16} 430 ${cx-sh-20} 500H${cx+sh+20}Q${cx+sh+16} 430 ${cx+sh} 392C${cx+sh-18} 360 ${cx+50} 356 ${cx+24} 338Z`;
 c.save();c.shadowColor='#000b';c.shadowBlur=26;f(body,lin(cx-sh,350,cx+sh,470,lite(coat,.10),coat,dark(coat,.62)));c.restore();
 inside(body,()=>{for(let i=0;i<900;i++){const x=R()*W,y=340+R()*140;c.fillStyle=al(R()>.5?lite(coat,.3):dark(coat,.6),.10);c.fillRect(x,y,1+R()*2,1);}
  for(let i=0;i<9;i++){const x=cx-sh+R()*sh*2;softS(`M${x} ${372+R()*20}Q${x+(R()-.5)*50} 430 ${x+(R()-.5)*40} 490`,i%2?dark(coat,.65):lite(coat,.16),7,5,.55);}
  softS(`M${cx-sh+14} 372Q${cx-sh-10} 410 ${cx-sh-12} 480`,'#ffc27c',7,5,.42);softS(`M${cx+sh-10} 376Q${cx+sh+12} 420 ${cx+sh+14} 480`,'#7fb0df',5,3,.5);});
 // neck
 const nw=fem?26:33,neck=`M${cx-nw} 262C${cx-nw+1} 318 ${cx-nw-3} 334 ${cx-nw-20} 352Q${cx} 398 ${cx+nw+20} 352C${cx+nw+3} 334 ${cx+nw-1} 318 ${cx+nw} 262Z`;
 f(neck,lin(cx-30,0,cx+34,0,skin,dark(skin,.52)));inside(neck,()=>{soft(`M${cx-50} 262H${cx+60}V314Q${cx+6} 334 ${cx-44} 306Z`,dark(skin,.72),9,.85);if(!fem)softS(`M${cx+4} 326q5 8 1 15`,dark(skin,.6),3,2,.6);softS(`M${cx-12} 352q14 12 26 0`,dark(skin,.55),3,2,.6);});
 // collar, lapels
 const shirt=s.labcoat?mix(coat,'#d8d4c8',.2):s.gown?coat:'#cdc5b2';
 if(s.gown){st(`M${cx-42} 352Q${cx} 410 ${cx+42} 352`,dark(coat,.45),4);}
 else{const v=fem?424:436;f(`M${cx-34} 346L${cx} ${v}L${cx+34} 346Q${cx} 392 ${cx-34} 346Z`,lin(cx-30,350,cx+30,420,shirt,dark(shirt,.5)));
  if(!fem&&!s.scarf){f(`M${cx-9} 380L${cx+10} 380L${cx+6} 394L${cx+13} 446L${cx} 462L${cx-12} 446L${cx-5} 394Z`,lin(cx-10,0,cx+12,0,s.trim,dark(s.trim,.6)));}
  f(`M${cx-34} 344L${cx-4} 384L${cx-26} 398L${cx-46} 354Z`,lin(cx-40,350,cx-10,390,lite(shirt,.2),dark(shirt,.25)));f(`M${cx+34} 344L${cx+4} 384L${cx+26} 398L${cx+46} 354Z`,dark(shirt,.42));
  const lap=s.labcoat?'#c9ccc8':coat;for(const q of[-1,1]){const L=`M${cx+q*44} 350L${cx+q*76} 384L${cx+q*62} 402L${cx+q*70} 412L${cx+q*6} 484L${cx+q*22} 402Z`;c.save();c.shadowColor='#0009';c.shadowBlur=9;c.shadowOffsetY=4;f(L,lin(cx+q*70,360,cx,470,q<0?lite(lap,.16):dark(lap,.35),dark(lap,.55)));c.restore();st(L,al(q<0?lite(lap,.4):dark(lap,.7),.55),1.2);}
  if(s.labcoat)inside(body,()=>soft(`M${cx-sh-20} 340H${cx-60}L${cx-14} 500H${cx-sh-30}Z`,'#c9ccc8',4,.62));}
 if(s.uniform){for(const q of[-1,1]){f(`M${cx+q*(sh-34)} 366L${cx+q*(sh+2)} 384L${cx+q*(sh-1)} 396L${cx+q*(sh-38)} 378Z`,lin(0,366,0,396,lite(s.trim,.3),dark(s.trim,.5)));}
  for(let i=0;i<3;i++)for(const q of[-1,1]){const x=cx+q*(36-i*7),y=424+i*22;c.fillStyle=rad(x-1,y-1,6,lite(s.trim,.5),dark(s.trim,.45));c.beginPath();c.arc(x,y,4.4,0,7);c.fill();}}
 if(s.scarf){const S=`M${cx-46} 332Q${cx} 374 ${cx+48} 332Q${cx+62} 352 ${cx+48} 372Q${cx} 410 ${cx-48} 372Q${cx-60} 352 ${cx-46} 332Z`;f(S,lin(cx-50,330,cx+50,390,lite(s.scarf,.18),dark(s.scarf,.55)));inside(S,()=>{for(let i=0;i<34;i++){const y=330+R()*70;st(`M${cx-60} ${y-10}Q${cx} ${y+34} ${cx+60} ${y-10}`,al(R()>.5?lite(s.scarf,.3):dark(s.scarf,.6),.35),1.3);}});f(`M${cx+14} 380L${cx+44} 372L${cx+50} 470L${cx+22} 474Z`,lin(cx+14,0,cx+50,0,s.scarf,dark(s.scarf,.6)));}
 if(s.strap)st(`M${cx-sh+16} 366L${cx+60} 500`,dark(s.trim,.35),13),st(`M${cx-sh+18} 362L${cx+66} 500`,al(lite(s.trim,.2),.5),1.5);
 c.restore();
 // head
 const face=`M${cx-hw} 188C${cx-hw-1} 226 ${cx-hw+4} 246 ${cx-jaw-5} 266C${cx-jaw+4} 282 ${cx-20} ${chin} ${cx+1} ${chin}C${cx+22} ${chin} ${cx+jaw-3} 282 ${cx+jaw+6} 266C${cx+hw-3} 246 ${cx+hw+1} 226 ${cx+hw} 188C${cx+hw} 140 ${cx+34} 118 ${cx} 118C${cx-34} 118 ${cx-hw} 140 ${cx-hw} 188Z`;
 for(const q of[-1,1]){const e=`M${cx+q*(hw-2)} 204q${q*15} -11 ${q*13} 9q${q*-2} 24 ${q*-13} 25Z`;f(e,q<0?mix(skin,'#c8604a',.18):dark(skin,.5));st(`M${cx+q*(hw+3)} 208q${q*6} 3 ${q*1} 18`,al(dark(skin,.6),.6),1.6);if(s.earrings){c.fillStyle=rad(cx+q*(hw+5),243,5,'#fff3c9',s.trim);c.beginPath();c.arc(cx+q*(hw+5),243,3.6,0,7);c.fill();}}
 f(face,lin(cx-hw,150,cx+hw,270,lite(skin,.16),skin,dark(skin,.42)));
 const ey=212,ex=24,gx=E.g*.7;
 inside(face,()=>{
  soft(`M${cx+18} 110H${cx+90}V310H${cx+6}Q${cx+44} 270 ${cx+36} 236Q${cx+24} 200 ${cx+30} 160Z`,dark(skin,.72),13,.62); // form shadow
  soft(`M${cx-hw-6} 250Q${cx-28} 268 ${cx-16} 300L${cx-70} 310Z`,dark(skin,.6),10,.5);
  soft(`M${cx-46} 224q18 -4 26 12q-10 16 -26 6Z`,mix(skin,'#d0503f',.55),9,s.pale?.12:.32);soft(`M${cx+26} 224q18 -4 24 8q-8 16 -24 8Z`,mix(skin,'#b0443c',.5),9,s.pale?.08:.22);
  soft(`M${cx-34} 138q28 -14 52 0q-4 26 -26 28q-22 0 -26 -28Z`,lite(skin,.5),12,.42);
  for(const q of[-1,1])soft(`M${cx+q*ex-20} ${ey-12}q20 -13 40 0q2 20 -20 21q-22 0 -20 -21Z`,dark(skin,s.pale?.74:.56),6,q<0?.44:.6);
  soft(`M${cx-5} 196L${cx+3} 196L${cx+15} 252L${cx+2} 260Z`,dark(skin,.6),5,.5);softS(`M${cx-3} 200Q${cx-3} 232 ${cx-1} 245`,lite(skin,.6),5,3,.55); // nose bridge
  soft(`M${cx-15} 287q16 -9 32 0q-16 11 -32 0Z`,lite(skin,.3),5,.3);
  if(age){for(const q of[-1,1]){softS(`M${cx+q*13} 250Q${cx+q*27} 260 ${cx+q*26} 276`,dark(skin,.62),2.2,1.2,.32*age);softS(`M${cx+q*(ex-14)} ${ey+13}q${q*14} 8 ${q*26} 0`,dark(skin,.6),2,1.2,.34*age);}for(let i=0;i<2+age;i++)softS(`M${cx-30} ${150+i*9}q30 -7 58 1`,dark(skin,.5),1.6,1,.22*age);}
 });
 // nose tip
 softS(`M${cx-10} 251q2 8 9 7q9 3 13 -6`,dark(skin,.62),2.6,1,.75);soft(`M${cx-7} 254a2.6 1.7 0 1 0 .1 0ZM${cx+8} 254a2.6 1.7 0 1 0 .1 0Z`,'#22100f',.8,.75);soft(`M${cx-4} 241a4 3.4 0 1 0 .1 0Z`,lite(skin,.75),2,.6);
 // eyes
 const iris=['#5c4632','#4b6675','#55684c','#6b5236'][Math.floor(R()*4)];
 for(const q of[-1,1]){const x=cx+q*ex+1,w=fem||child?14.5:13.5,o=(child?10.4:fem?9.4:8.1)*E.e,eye=`M${x-w} ${ey+2}Q${x-3} ${ey-o*1.5} ${x+w} ${ey-(fem?1.6:0)}Q${x+2} ${ey+o*1.12} ${x-w} ${ey+2}Z`;
  f(eye,q<0?'#d9d2c8':'#a9a4a2');inside(eye,()=>{const ix=x+gx,iy=ey-.4,r=6.7;c.fillStyle=rad(ix,iy+2,r,s.pale?'#b9c6cc':lite(iris,.3),dark(iris,.45));c.beginPath();c.arc(ix,iy,r,0,7);c.fill();c.strokeStyle='#15101a';c.lineWidth=1.1;c.stroke();c.fillStyle='#08070b';c.beginPath();c.arc(ix,iy,E.e>1.2?2.3:2.9,0,7);c.fill();softS(`M${x-w} ${ey-o*.6}Q${x} ${ey-o*1.5} ${x+w} ${ey-o*.6}`,'#120b10',5,2,.7);c.fillStyle='#fff8e6';c.beginPath();c.arc(ix-2.2,iy-2.4,1.5,0,7);c.fill();c.globalAlpha=.4;c.beginPath();c.arc(ix+2.4,iy+2.2,.9,0,7);c.fill();c.globalAlpha=1;});
  st(`M${x-w-1} ${ey+2}Q${x-3} ${ey-o*1.55} ${x+w+1.5} ${ey-(fem?3:.5)}`,'#1c1114',fem?2.7:2);st(`M${x-w+3} ${ey+3.5}Q${x+2} ${ey+o*1.25} ${x+w-1} ${ey+.6}`,al(dark(skin,.7),.55),1);
  st(`M${x-w+1} ${ey-o-3.5}Q${x} ${ey-o*1.5-6} ${x+w} ${ey-o-2.5}`,al(dark(skin,.65),.55),1.2);
  // brows as hairs
  const by=ey-(fem?21:19)+E.b,inn=q<0?1:-1;for(let i=0;i<(fem?26:40);i++){const u=i/(fem?26:40),bx=x-inn*(-15+u*32),yy=by+(1-u)*E.t*9*1+(-Math.sin(u*2.3)*4.4)+(R()-.5)*(fem?2:4.2)*(1-u*.55);st(`M${bx} ${yy+1}q${-inn*3} -2.6 ${-inn*7} -1.6`,al(dark(age>1?mix(hair,'#6b6464',.3):hair,.35),.72),fem?1.05:1.4);}
 }
 if(E.t>.5)for(const q of[-1,1])softS(`M${cx+q*4} ${ey-17}v11`,dark(skin,.65),1.8,.8,.6);
 // mouth
 const my=child?266:271,mw=fem?17:19,lift=E.m*4.2,op=E.o*9,lipc=mix(skin,fem?'#8e2f36':'#7d3d38',fem?.58:.36),lp=s.pale?mix(lipc,'#777079',.4):lipc;
 if(op>1){f(`M${cx-mw+4} ${my-lift}Q${cx} ${my-6} ${cx+mw-3} ${my-lift}Q${cx} ${my+op*1.9} ${cx-mw+4} ${my-lift}Z`,'#22090d');f(`M${cx-9} ${my-2.4}q10 -2 19 0l-2 2.6q-8 1 -15 0Z`,'#bdb3a6');}
 f(`M${cx-mw} ${my-lift}Q${cx-7} ${my-6.4} ${cx+.5} ${my-3.6}Q${cx+8} ${my-6.4} ${cx+mw+1} ${my-lift}Q${cx} ${my+2.2+lift*.7-op*.3} ${cx-mw} ${my-lift}Z`,dark(lp,.18));
 f(`M${cx-mw+2} ${my-lift+op*.5}Q${cx} ${my+1.5+lift*.8+op} ${cx+mw-1} ${my-lift+op*.5}Q${cx+1} ${my+11+lift*.7+op*1.25} ${cx-mw+2} ${my-lift+op*.5}Z`,lin(0,my,0,my+11+op,lp,lite(lp,.14)));
 if(op<=1)st(`M${cx-mw-1} ${my-lift-.4}Q${cx} ${my+1.6+lift*.85} ${cx+mw+2} ${my-lift-.4}`,'#3a1719',1.5);
 soft(`M${cx-6} ${my+5+op}q7 3 13 0q-6 5 -13 0Z`,'#ffe9d2',1.5,.4);softS(`M${cx-9} ${my+15+op}q10 5 20 0`,dark(skin,.6),3,2.2,.55);
 if(E.m>.6)for(const q of[-1,1])softS(`M${cx+q*17} 252Q${cx+q*30} 262 ${cx+q*26} 276`,dark(skin,.55),2.2,1.3,.55);
 // beard
 const hairs=(n,fx,fy,l,col)=>{for(let i=0;i<n;i++){const u=R(),v=R(),x=fx(u,v),y=fy(u,v);st(`M${x} ${y}q${(x-cx)*.05+(R()-.5)*3} ${l*.6} ${(x-cx)*.03+(R()-.5)*4} ${l*(.7+R()*.6)}`,al(R()>.55?lite(col,.22):dark(col,.42),.55),.9+R()*.8);}};
 const mo=()=>{soft(`M${cx-24} ${my-2}Q${cx-10} ${my-17} ${cx} ${my-11}Q${cx+11} ${my-17} ${cx+25} ${my-2}Q${cx+10} ${my-4} ${cx} ${my-5}Q${cx-10} ${my-4} ${cx-24} ${my-2}Z`,dark(hair,.25),1.4,.95);for(let i=0;i<90;i++){const q=R()>.5?1:-1,u=R();st(`M${cx+q*(1+u*9)} ${my-13+u*3+R()*3}q${q*9} 1 ${q*(12+u*5)} ${9+R()*4}`,al(R()>.5?lite(hair,.25):dark(hair,.4),.6),1.1);}};
 if(s.beard==='full'||s.beard==='short'){const L=s.beard==='full'?chin+38:chin+8,b=`M${cx-hw+1} 226Q${cx-hw+5} 268 ${cx-jaw} 282Q${cx-26} ${L} ${cx+1} ${L}Q${cx+28} ${L} ${cx+jaw+1} 282Q${cx+hw-5} 268 ${cx+hw-1} 226Q${cx+44} 262 ${cx+25} 262Q${cx} 256 ${cx-23} 262Q${cx-42} 262 ${cx-hw+1} 226ZM${cx-15} ${my-3}Q${cx} ${my+13} ${cx+16} ${my-3}Q${cx} ${my-8} ${cx-15} ${my-3}Z`,bp=P(b);c.save();c.filter='blur(1.6px)';c.fillStyle=lin(cx-50,0,cx+50,0,hair,dark(hair,.6));c.fill(bp,'evenodd');c.restore();c.save();c.clip(bp,'evenodd');hairs(420,u=>cx-hw+u*hw*2,(u,v)=>226+v*(L-236),15,hair);c.restore();mo();}
 if(s.beard==='moustache')mo();if(s.beard==='goatee'){mo();soft(`M${cx-15} ${my+13}Q${cx} ${my+8} ${cx+16} ${my+13}Q${cx+12} ${chin+9} ${cx} ${chin+10}Q${cx-12} ${chin+9} ${cx-15} ${my+13}Z`,dark(hair,.2),1.6,.95);}
 else if(!fem&&!child&&!s.beard)inside(face,()=>{for(let i=0;i<650;i++){const x=cx-46+R()*92,y=252+R()*46;if(y>262||Math.abs(x-cx)>24){c.fillStyle=al(dark(hair,.4),.16);c.fillRect(x,y,1,1.4);}}});
 // front hair
 const top=s.hat==='cap'?150:0;let fr;
 const S={swept:`M${cx-hw-5} 204C${cx-hw-16} 150 ${cx-46} 92 ${cx+8} 92C${cx+56} 92 ${cx+hw+13} 132 ${cx+hw+5} 206Q${cx+hw} 178 ${cx+44} 160Q${cx+2} 158 ${cx-26} 138Q${cx-42} 168 ${cx-hw-5} 204Z`,side:`M${cx-hw-4} 206C${cx-hw-12} 150 ${cx-44} 98 ${cx+4} 98C${cx+50} 98 ${cx+hw+10} 136 ${cx+hw+4} 206Q${cx+hw-1} 172 ${cx+34} 146Q${cx-14} 164 ${cx-44} 156Q${cx-hw+4} 176 ${cx-hw-4} 206Z`,short:`M${cx-hw-3} 208C${cx-hw-10} 150 ${cx-40} 104 ${cx+2} 104C${cx+44} 104 ${cx+hw+9} 150 ${cx+hw+3} 208Q${cx+hw-3} 176 ${cx+46} 156Q${cx} 140 ${cx-46} 156Q${cx-hw+3} 176 ${cx-hw-3} 208Z`,receding:`M${cx-hw-4} 214C${cx-hw-16} 156 ${cx-44} 104 ${cx} 104C${cx+46} 104 ${cx+hw+15} 156 ${cx+hw+4} 214Q${cx+hw-2} 176 ${cx+44} 150Q${cx+30} 126 ${cx+4} 132Q${cx-24} 122 ${cx-44} 150Q${cx-hw+2} 176 ${cx-hw-4} 214Z`,curls:`M${cx-hw-6} 202C${cx-hw-22} 176 ${cx-hw-16} 128 ${cx-42} 112C${cx-30} 84 ${cx+6} 80 ${cx+20} 90C${cx+52} 86 ${cx+hw+18} 124 ${cx+hw+12} 154C${cx+hw+18} 176 ${cx+hw+8} 192 ${cx+hw+4} 204Q${cx+hw-2} 170 ${cx+42} 154Q${cx+18} 164 ${cx} 150Q${cx-20} 164 ${cx-42} 156Q${cx-hw+4} 172 ${cx-hw-6} 202Z`,bob:`M${cx-hw-12} 262C${cx-hw-20} 150 ${cx-46} 94 ${cx+4} 94C${cx+54} 94 ${cx+hw+20} 150 ${cx+hw+13} 262Q${cx+hw} 236 ${cx+hw-3} 200Q${cx+46} 160 ${cx-12} 142Q${cx-36} 170 ${cx-hw+3} 204Q${cx-hw} 238 ${cx-hw-12} 262Z`,updo:`M${cx-hw-5} 214C${cx-hw-20} 150 ${cx-44} 92 ${cx+4} 92C${cx+52} 92 ${cx+hw+18} 150 ${cx+hw+5} 214Q${cx+hw-1} 178 ${cx+38} 152Q${cx+4} 140 ${cx-20} 146Q${cx-46} 166 ${cx-hw-5} 214Z`};
 S.long=S.waves=S.braid=S.bob.replace(/262/g,'300');S.bun=S.updo;S.fringe=`M${cx-hw-12} 280C${cx-hw-20} 150 ${cx-46} 94 ${cx+2} 94C${cx+50} 94 ${cx+hw+20} 150 ${cx+hw+13} 280Q${cx+hw} 236 ${cx+hw-4} 196Q${cx+36} 186 ${cx+20} 190Q${cx} 182 ${cx-16} 190Q${cx-36} 184 ${cx-hw+4} 196Q${cx-hw} 238 ${cx-hw-12} 280Z`;
 fr=S[s.style]||S.short;
 inside(face,()=>{c.save();c.translate(3,9);soft(fr,dark(skin,.8),6,.6);c.restore();});
 f(fr,lin(cx-60,96,cx+66,210,lite(hair,.14),hair,dark(hair,.62)));
 inside(fr,()=>{const curl=s.style==='curls';for(let i=0;i<(curl?230:300);i++){const u=R(),x=cx-hw-18+u*(hw*2+36),q=x<cx-22?-1:1,yy=92+R()*(curl?100:26);const col=al(R()>.6?lite(hair,.06+R()*.17):dark(hair,.2+R()*.45),.28+R()*.3);if(curl){c.strokeStyle=col;c.lineWidth=1.3+R()*1.5;c.beginPath();c.arc(x,yy,3+R()*6,R()*6,R()*6+3.6);c.stroke();}else{const px=cx-20+(x-cx)*.35;st(`M${px} ${yy}Q${x+q*7} ${118+R()*22} ${x+q*(6+R()*10)} ${200+R()*(behind?95:24)}`,col,.8+R()*1.5);}}
  softS(`M${cx-48} 146Q${cx-26} 112 ${cx+18} 110`,lite(hair,.62),7,6,.5);softS(`M${cx+hw+2} 140Q${cx+hw+10} 180 ${cx+hw+5} 230`,'#86b4e2',4,2.5,.55);});
 if(s.style==='braid')for(const q of[-1,1])for(let i=0;i<7;i++){const x=cx+q*(hw+6-i*1.5),y=262+i*19;f(`M${x-10} ${y}q10 -9 20 0q0 14 -10 21q-10 -7 -10 -21Z`,lin(x-10,y,x+10,y+16,lite(hair,.16),dark(hair,.5)));st(`M${x-7} ${y+2}q7 8 6 15M${x+7} ${y+2}q-6 5 -7 9`,al(lite(hair,.35),.4),1);}
 if(s.ribbon){for(const q of[-1,1])f(`M${cx+42} 120q${q*20} -22 ${q*26} -4q${q*-2} 18 ${q*-26} 4Z`,lin(cx+20,100,cx+66,130,lite(s.trim,.2),dark(s.trim,.45)));c.fillStyle=dark(s.trim,.3);c.beginPath();c.arc(cx+42,120,5,0,7);c.fill();}
 if(s.glasses){for(const q of[-1,1]){const x=cx+q*ex+1;c.fillStyle=lin(x-16,ey-14,x+16,ey+14,'#d6ecff2e','#d6ecff08');c.beginPath();c.ellipse(x,ey+1,18,15,0,0,7);c.fill();c.strokeStyle='#251c18';c.lineWidth=3;c.stroke();c.strokeStyle='#c39f62';c.lineWidth=1.2;c.stroke();st(`M${x-9} ${ey-7}l8 -4`,'#ffffff8c',2);}st(`M${cx-5} ${ey-1}q6 -5 12 0`,'#9d7c4a',2.4);for(const q of[-1,1])st(`M${cx+q*(ex+18)} ${ey-2}L${cx+q*(hw+2)} ${ey-5}`,'#3a2c22',2.2);}
 if(s.hat==='cap'){const crown=`M${cx-hw-15} 146C${cx-hw-30} 92 ${cx-40} 70 ${cx+2} 70C${cx+44} 70 ${cx+hw+30} 92 ${cx+hw+16} 146Q${cx} 122 ${cx-hw-15} 146Z`,band=`M${cx-hw-9} 142Q${cx} 116 ${cx+hw+10} 142L${cx+hw+8} 166Q${cx} 140 ${cx-hw-7} 166Z`,peak=`M${cx-hw-8} 164Q${cx} 138 ${cx+hw+9} 164Q${cx+40} 190 ${cx} 188Q${cx-40} 190 ${cx-hw-8} 164Z`;
  inside(face,()=>soft(`M${cx-70} 150H${cx+74}V194Q${cx} 212 ${cx-70} 194Z`,dark(skin,.85),7,.72));f(crown,lin(cx-70,80,cx+76,150,lite(coat,.16),coat,dark(coat,.65)));softS(`M${cx-58} 104Q${cx-20} 82 ${cx+16} 82`,'#ffd59b',5,4,.35);f(band,lin(cx-60,0,cx+64,0,dark(coat,.35),dark(coat,.75)));st(`M${cx-hw-9} 145Q${cx} 119 ${cx+hw+10} 145M${cx-hw-7} 163Q${cx} 137 ${cx+hw+8} 163`,s.trim,1.8);f(peak,lin(0,150,0,190,'#2a2830','#07070b'));softS(`M${cx-46} 166Q${cx-10} 158 ${cx+20} 160`,'#fff0d0',3,2,.5);c.fillStyle=rad(cx-3,133,16,lite(s.trim,.55),dark(s.trim,.45));c.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?7:13;c.lineTo(cx+Math.cos(a)*r,136+Math.sin(a)*r);}c.fill();}
 if(s.hat==='nurse'){const n=`M${cx-46} 122Q${cx} 100 ${cx+48} 122L${cx+40} 82Q${cx} 66 ${cx-38} 82Z`;c.save();c.shadowColor='#0008';c.shadowBlur=8;f(n,lin(cx-40,80,cx+46,120,'#f1ece2','#8b8f98'));c.restore();st(`M${cx} 84v20M${cx-10} 94h20`,'#a5343a',5);}
 c.restore();
 // light wrap, grain, vignette
 c.save();c.globalCompositeOperation='screen';c.fillStyle=rad(150,190,210,'#ffb8782e','#00000000');c.fillRect(0,0,W,H);c.restore();
 c.save();c.globalCompositeOperation='soft-light';c.fillStyle=lin(0,60,W,420,'#ffc583c8','#3f62949c');c.fillRect(0,0,W,H);c.restore();
 c.fillStyle=rad(186,216,390,'#00000000','#05060cd0');c.fillRect(0,0,W,H);
 const im=c.getImageData(0,0,W,H),d=im.data;for(let i=0;i<d.length;i+=4){const n=(R()-.5)*9;d[i]+=n;d[i+1]+=n;d[i+2]+=n;}c.putImageData(im,0,0);
}
