// V26 entities: tall, ragged silhouettes with one lit detail each. World units, feet at y=0, facing right.
// id: [build, height, head, eye colour, cloth colour, held or worn detail]
export const FOES26=Object.freeze({
'the-limner':['robe',86,'mask','#ffd37a','#2b2530','brush'],'the-red-widow':['robe',88,'veil','#ff5a52','#5b1420','thorns'],'glass-child':['gaunt',56,'shards','#bfeaff','#33495a','shards'],'the-hollow-ticket':['robe',84,'void','#d8e6ff','#3b3a44','tickets'],
'moss-conductor':['robe',90,'cap','#b8e08a','#27361f','lantern'],'the-bell-eater':['bulk',84,'maw','#ffcf6a','#33291c','bell'],'memory-stag':['robe',92,'antlers','#ffb3cf','#3a2434','none'],'the-unwritten':['smoke',86,'void','#f2e6d0','#3a3540','tickets'],
'the-night-porter':['robe',88,'cap','#ff6a4a','#2a1a26','lantern'],'the-last-arrival':['robe',90,'hat','#ffe2a0','#22222c','case'],'the-sleepless':['gaunt',84,'manyeyes','#fff2c4','#2c2a38','none'],'the-mourning-woman':['robe',86,'veil','#ff8b84','#18131b','candle'],
'the-doppelganger':['gaunt',80,'hair','#ff5a62','#23212c','none'],'the-crawling-shadow':['crawl',38,'void','#d6e59a','#101213','none'],'the-architect':['robe',96,'mask','#ffc0b0','#33262f','compass'],'the-rustbound':['bulk',86,'grille','#ff9a4a','#4c2c1a','chains'],
'the-unclaimed':['robe',82,'void','#ffc4d2','#3a2b33','case'],'the-glassborn':['gaunt',92,'shards','#c8f0ff','#2c4252','shards'],'the-faceless-echo':['smoke',84,'mask','#cfe2ff','#2b3444','none'],'the-mirror-sovereign':['robe',98,'crown','#d6f4ff','#26384c','shards'],
'the-bedbound':['crawl',42,'hair','#ffb09a','#6a5d58','chains'],'the-night-nurse':['robe',86,'nurse','#ff6f6a','#7a7772','syringe'],'the-first-patient':['gaunt',86,'wrapped','#ffd0c0','#77706a','chains'],'the-hourless':['robe',90,'clock','#ff7a5a','#2c1d20','none'],
'the-last-signalman':['robe',90,'cap','#a7ff9a','#28301f','signal'],'the-repeater':['smoke',84,'manyeyes','#bcd9ff','#27303f','none'],'the-chronarch':['robe',98,'clock','#ffd58a','#3a2531','pendulum'],'the-eraser':['smoke',88,'maw','#ffffff','#121016','none'],
'the-nameless':['robe',84,'void','#e8eeff','#2a3040','tickets'],'the-keeper-of-names':['robe',94,'hat','#ffd9a8','#33242e','book'],'the-fractured':['gaunt',88,'split','#ff6a5a','#3a1a20','shards'],'the-false-familiar':['robe',80,'mask','#d9ecff','#304050','none'],
'the-buried-one':['crawl',44,'wrapped','#ffc8a0','#3b2c28','chains'],'the-iron-sentinel':['bulk',94,'grille','#ff5a3a','#2f3036','signal'],'the-last-second':['gaunt',90,'clock','#c8e8ff','#27323f','pendulum'],'the-unending-journey':['bulk',92,'lamp','#ffe0a0','#33222c','case'],
'the-threshold-keeper':['robe',96,'hat','#ff7d5e','#241820','keys'],'the-final-hour':['robe',98,'clock','#d8ecff','#1f2838','scythe'],'the-midnight-itself':['smoke',108,'crown','#ffc2d8','#15101c','clockhalo']});
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h;},rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const tone=(h,k,l=0)=>'rgb('+rgb(h).map(v=>Math.round(Math.min(255,v*k+l))).join(',')+')',glow=(h,a)=>`rgba(${rgb(h).join(',')},${a})`;
export function drawFoe26(c,id,x,y,{t=0,phase='patrol',facing=1,scale=1}={}){
 const f=FOES26[id];if(!f)return false;const [build,H,head,eye,cloth,prop]=f,h=hash(id),S=Math.sin,hunt=/hunt|chase|attack|warning/.test(phase),breathe=S(t*1.7+h%9)*.8,twitch=S(t*9+h)>.965?1.6:0;
 c.save();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
 const halo=(a,b,r,col,al)=>{const g=c.createRadialGradient(a,b,.4,a,b,r);g.addColorStop(0,glow(col,al));g.addColorStop(1,glow(col,0));c.fillStyle=g;c.fillRect(a-r,b-r,r*2,r*2);};
 c.fillStyle='#020206a6';c.beginPath();c.ellipse(0,0,H*.23,3,0,0,7);c.fill();c.scale(facing*scale,scale);if(hunt)c.rotate(.06);
 const line=(col,w,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();},shape=(fill,p)=>{c.fillStyle=fill;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();};
 const dark=tone(cloth,.42),mid=tone(cloth,.95,8),rimc=glow(eye,.55);
 // drifting soot behind every entity keeps the outline readable on dark rooms
 halo(0,-H*.55,H*.62,cloth,.5);halo(2,-H*.8,H*.3,eye,hunt?.24:.12);
 for(let i=0;i<9;i++){const u=(t*.22+i/9+h%7*.1)%1,a=(1-u)*.34;c.fillStyle=`rgba(6,5,10,${a})`;c.beginPath();c.arc(-6-u*20+S(i*2.4+t)*7,-H*(.1+i%5*.17)-u*12,3+u*7,0,7);c.fill();}
 const crawl=build==='crawl',hx=crawl?21:build==='bulk'?5:4.5,hy=crawl?-H*.62:-H+9+breathe,sh=crawl?-H*.6:-H+21+breathe;
 const hand=(a,b,ang,L=6)=>{for(let i=-1.5;i<=1.5;i++)line('#0a0910',1.15,[a,b],[a+Math.cos(ang+i*.24)*L*.55,b+Math.sin(ang+i*.24)*L*.55],[a+Math.cos(ang+i*.13+.25)*L,b+Math.sin(ang+i*.13+.25)*L]);};
 const arm=(ox,oy,ex,ey,hx2,hy2,w,back)=>{line('#07060c',w+1.4,[ox,oy],[ex,ey],[hx2,hy2]);line(back?dark:mid,w,[ox,oy],[ex,ey],[hx2,hy2]);hand(hx2,hy2,Math.atan2(hy2-ey,hx2-ex),build==='gaunt'?9:7);};
 const reach=hunt?1:.25+.1*S(t*1.3+h);let hp=[17+reach*8,-H*.46-reach*H*.2];
 if(crawl){const g=S(t*3+h);for(const [a,q]of[[-17,-g],[-9,g]]){line('#07060c',5,[a,-H*.42],[a-6,-H*.66],[a-9+q*4,-1]);line(dark,3.6,[a,-H*.42],[a-6,-H*.66],[a-9+q*4,-1]);}
  c.fillStyle=mid;c.strokeStyle='#07060c';c.lineWidth=1.3;c.beginPath();c.moveTo(-25,-H*.34);c.quadraticCurveTo(-14,-H*1.02+breathe,8,-H*.84);c.quadraticCurveTo(24,-H*.72,21,-H*.44);c.quadraticCurveTo(4,-H*.24,-14,-H*.2);c.closePath();c.fill();c.stroke();for(let i=0;i<7;i++)line(dark,1,[-17+i*5,-H*.76-Math.sin(i*.6)*4],[-15+i*5,-H*.36]);
  arm(9,-H*.58,19,-H*.72,24+g*5,-1.5,4,false);arm(2,-H*.5,12,-H*.62,14-g*5,-1.5,3.6,true);}
 else{
  arm(-3,sh+3,-13-S(t)*1.4,sh+H*.27,-9+twitch,sh+H*.52,build==='bulk'?7:3.4,true);
  const wS=build==='bulk'?17:build==='gaunt'?8:10.5,wH=build==='gaunt'?7.5:build==='smoke'?15:build==='bulk'?17:16.5,n=13,hem=[];
  for(let i=0;i<=n;i++){const u=i/n,sway=S(t*2+i*.9)*1.5;hem.push([wH-u*wH*2-(1-Math.abs(u-.5))*2+sway-(build==='smoke'?4:0),(i%2?-1.5:build==='smoke'?-13-S(i*3+h)*6:-7-((h>>i)%5))]);}
  if(build==='gaunt')for(const [a,k]of[[-3.4,0],[3.6,Math.PI]]){const q=S(t*3.4+k)*5;line('#07060c',4.4,[a,-H*.44],[a+q*.4+2,-H*.22],[a+q,-1]);line(k?mid:dark,3,[a,-H*.44],[a+q*.4+2,-H*.22],[a+q,-1]);line('#07060c',2.4,[a+q,-1],[a+q+5,-.4]);}
  const g=c.createLinearGradient(-14,0,14,0);g.addColorStop(0,dark);g.addColorStop(.6,mid);g.addColorStop(1,tone(cloth,1.3,16));c.fillStyle=g;c.strokeStyle='#07060c';c.lineWidth=1.3;c.beginPath();c.moveTo(-wS*.4,sh-4);c.quadraticCurveTo(-wS-1,sh-1,-wS*.92,sh+9);c.quadraticCurveTo(-wS*.5,-H*.42,build==='gaunt'?-7:-wH,build==='gaunt'?-H*.36:-6);if(build==='gaunt'){c.lineTo(-3,-H*.32);c.lineTo(0,-H*.38);c.lineTo(4,-H*.31);c.lineTo(7,-H*.37);}else for(const q of hem.reverse())c.lineTo(q[0],q[1]);c.quadraticCurveTo(wS*.55,-H*.42,wS*.86,sh+9);c.quadraticCurveTo(wS+1,sh,wS*.6,sh-4);c.closePath();c.fill();c.stroke();
  c.save();c.clip();if(build==='smoke'){const q=c.createLinearGradient(0,-H*.5,0,-4);q.addColorStop(0,'#07060c00');q.addColorStop(1,'#07060cdd');c.fillStyle=q;c.fillRect(-30,-H*.5,60,H*.5);}for(let i=0;i<6;i++){c.strokeStyle='#07060c8c';c.lineWidth=.9+(i%3)*.4;c.beginPath();c.moveTo(-5+i*2.2,sh+6);c.quadraticCurveTo(-7+i*3,-H*.4,-13+i*5.2+S(t*2+i),0);c.stroke();}
  if(build==='gaunt')for(let i=0;i<5;i++)line('#07060ca0',1,[-5,sh+7+i*4],[5,sh+5+i*4]);if(build==='bulk')for(let i=0;i<4;i++){line('#07060cb0',1.1,[-18,sh+12+i*13],[18,sh+10+i*13]);for(let k=0;k<4;k++){c.fillStyle=glow(eye,.28);c.beginPath();c.arc(-12+k*8,sh+15+i*13,.8,0,7);c.fill();}}c.restore();
  c.strokeStyle=rimc;c.lineWidth=.8;c.beginPath();c.moveTo(wS*.6,sh-3.4);c.quadraticCurveTo(wS+.8,sh,wS*.84,sh+9);c.quadraticCurveTo(wS*.55,-H*.42,build==='gaunt'?7:wH-1,build==='gaunt'?-H*.38:-9);c.stroke();
  arm(3,sh+3,11+reach*3,sh+H*.23-reach*9,hp[0],hp[1],build==='bulk'?7:3.6,false);line('#07060c',4.4,[1,sh-1],[hx-2,hy+5]);}
 // head, always a dark hollow around the lit eyes
 c.save();c.translate(hx+twitch,hy);c.rotate(S(t*.9+h)*.07+(hunt?.1:0));
 const skull=(fill,w=6,k=8)=>{c.fillStyle=fill;c.strokeStyle='#07060c';c.lineWidth=1.1;c.beginPath();c.moveTo(-w,-1);c.bezierCurveTo(-w-.6,-k-1.5,w+.4,-k-1.5,w,-1);c.quadraticCurveTo(w-.6,k*.8,1,k);c.quadraticCurveTo(-w+1,k*.7,-w,-1);c.closePath();c.fill();c.stroke();};
 const pale=tone('#a39a92',.85),eyes=(a=1.1,b=4,q=-1.4,r=1)=>{for(const e of[a-1.6,b-.6]){halo(e,q,5.5,eye,hunt?.75:.5);c.fillStyle='#050408';c.beginPath();c.ellipse(e,q,1.75,1.45,0,0,7);c.fill();c.fillStyle=eye;c.beginPath();c.arc(e+.2,q,r*(hunt?.95:.72),0,7);c.fill();}},mouth=(d=2)=>{c.fillStyle='#050408';c.beginPath();c.ellipse(1.6,4.2,1.7,d*(hunt?1.25:.7),0,0,7);c.fill();};
 const hood=()=>{c.fillStyle=mid;c.strokeStyle='#07060c';c.lineWidth=1.2;c.beginPath();c.moveTo(-9,11);c.bezierCurveTo(-13,-6,-6,-14,2,-12.5);c.bezierCurveTo(9,-11,8.5,0,6,9);c.quadraticCurveTo(0,13,-9,11);c.fill();c.stroke();c.fillStyle='#050409';c.beginPath();c.ellipse(1.8,-.5,5.2,8.2,-.06,0,7);c.fill();c.strokeStyle=rimc;c.lineWidth=.6;c.beginPath();c.moveTo(4,-11.6);c.quadraticCurveTo(8.6,-8,7,5);c.stroke();};
 if(head==='void'){hood();eyes();}
 else if(head==='mask'){hood();skull('#cfc5b4',4.6,7);eyes();line('#5b2a2a',.6,[-1,1],[-1.6,6]);line('#7b6f61',.5,[0,4.4],[3.4,4]);}
 else if(head==='veil'){skull(pale);eyes();mouth(2.4);c.fillStyle=glow(cloth,.72);c.beginPath();c.moveTo(-8,20);c.bezierCurveTo(-12,-6,-5,-13,1,-12);c.bezierCurveTo(9,-11,8,2,8,17);c.quadraticCurveTo(0,13,-8,20);c.fill();for(let i=0;i<4;i++)line('#07060c66',.5,[-5+i*3,-10],[-7+i*4.4,16]);eyes(1.1,4,-1.4,.8);}
 else if(head==='cap'||head==='hat'||head==='nurse'){skull(pale);eyes();mouth(1.7);if(head==='nurse'){shape('#c4beb4',[[-6,-7],[6,-7.5],[5,-13],[-5,-12.4]]);line('#a5242c',1.3,[0,-12],[0,-8]);line('#a5242c',1.3,[-2,-10],[2,-10]);shape('#d2cbc0',[[-2,2.4],[5.6,2],[4.6,7],[0,7.6]]);}else{const w=head==='hat'?11:8;shape('#0c0a11',[[-6,-6],[-6.4,head==='hat'?-18:-12.5],[6.4,head==='hat'?-18.6:-13.5],[6,-6]]);shape('#0c0a11',[[-w+2,-4.6],[w,-5.4],[w,-7.4],[-w+2,-6.8]]);line(glow(eye,.7),1,[-6,-8.3],[6,-8.8]);}}
 else if(head==='antlers'){skull('#b9ab98',4.8,10);eyes();for(const q of[-1,1]){const a=q*3;line('#8d7a68',1.7,[a,-6],[a+q*6,-15],[a+q*5,-25],[a+q*9,-31]);line('#8d7a68',1.2,[a+q*6,-15],[a+q*13,-19],[a+q*14,-25]);line('#8d7a68',1,[a+q*5,-22],[a+q*.5,-28]);}}
 else if(head==='crown'){skull('#aeb4bd',5,9);eyes();for(let i=0;i<7;i++){const a=-9+i*3;shape(i%2?glow(eye,.85):tone(cloth,1.6,40),[[a-1.4,-6],[a+(i-3)*.6,-17-(i%2)*7],[a+1.6,-6]]);}}
 else if(head==='clock'){halo(1,-1,17,eye,.35);c.fillStyle='#d8c79e';c.strokeStyle='#3b2817';c.lineWidth=2;c.beginPath();c.arc(1,-1,9,0,7);c.fill();c.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;line('#2a1c14',.7,[1+Math.cos(a)*6.6,-1+S(a)*6.6],[1+Math.cos(a)*8,-1+S(a)*8]);}line('#1a100d',1.2,[1,-1],[1+S(t*.7)*3.4,-1-Math.cos(t*.7)*3.4]);line('#1a100d',.9,[1,-1],[1+S(-t*2)*6,-1-Math.cos(t*2)*6]);line('#2a1c14',.8,[-3,-9],[-1,-4],[-5,0]);}
 else if(head==='grille'||head==='lamp'){shape('#0d0c11',[[-8,-9],[7,-10],[9,8],[-7,9]]);if(head==='lamp'){halo(3,-1,24,eye,.6);c.fillStyle=eye;c.beginPath();c.arc(2,-1,5.4,0,7);c.fill();c.strokeStyle='#6d4f30';c.lineWidth=1.6;c.stroke();}else{halo(1,0,13,eye,.5);for(let i=0;i<5;i++)line(i===1&&hunt?'#fff':eye,1.1,[-4.6+i*2.7,-5],[-4.4+i*2.8,6]);line('#0d0c11',1.6,[-7,0],[8,-.6]);}line(tone(cloth,1.6,30),1,[-8,-9],[7,-10],[9,8]);}
 else if(head==='manyeyes'){skull('#1b1822',7,10);for(const [a,b,r]of[[-3,-4,.8],[1,-6,1.1],[4,-2,1],[0,0,1.4],[-3.4,3,.8],[3,4,.9],[.4,6,.6]]){const o=S(t*1.7+a*3)>-.8;halo(a,b,4,eye,.4);if(o){c.fillStyle=eye;c.beginPath();c.ellipse(a,b,r*1.3,r,0,0,7);c.fill();c.fillStyle='#050408';c.beginPath();c.arc(a+.3,b,r*.45,0,7);c.fill();}}}
 else if(head==='maw'){skull('#17131c',8,12);c.fillStyle='#040307';c.beginPath();c.ellipse(1,2,5,hunt?8:6.4,0,0,7);c.fill();for(let i=0;i<7;i++){const a=-3.4+i*1.5;shape('#cfc3a6',[[a-.6,-4+Math.abs(i-3)*.7],[a+.7,-4+Math.abs(i-3)*.7],[a,-1]]);shape('#cfc3a6',[[a-.6,8-Math.abs(i-3)*.7],[a+.7,8-Math.abs(i-3)*.7],[a,5]]);}eyes(.6,4.4,-7);}
 else if(head==='shards'){for(const [p,k]of[[[[-6,-2],[-2,-13],[2,-4]],.5],[[[2,-4],[3,-15],[7,-3]],.8],[[[-6,-2],[2,-4],[1,8]],.65],[[[2,-4],[7,-3],[1,8]],.95]])shape(glow(eye,k*.72),p);for(const q of[[-6,-2],[2,-4],[7,-3]])line('#f4fcff',.5,q,[1,8]);eyes(1.2,4.4,-1.2,.8);}
 else if(head==='wrapped'){skull('#a89a86',6,9);for(let i=0;i<6;i++)line('#5c4f42',.8,[-6,-6+i*2.7],[6,-7.4+i*2.7+(i%2)*2]);eyes(3.6,4.4,-1.6);mouth(2);}
 else if(head==='split'){for(const q of[-1,1]){c.save();c.translate(q*(1.6+S(t*2)*.6),q);c.beginPath();c.rect(q<0?-14:1,-18,13,36);c.clip();skull(pale,6.4,9);eyes();mouth(2.6);c.restore();}line(eye,1,[1,-10],[2.4,-3],[0,3],[2,9]);halo(1,0,9,eye,.4);}
 else{skull(pale);eyes();mouth(2);c.fillStyle='#0b090f';c.beginPath();c.moveTo(-7,10);c.bezierCurveTo(-11,-8,-4,-13,2,-11);c.bezierCurveTo(8,-10,6,-4,6.6,-3);c.quadraticCurveTo(0,-8,-2.6,-1);c.quadraticCurveTo(-3,6,-4,17);c.closePath();c.fill();}
 c.restore();
 const [a,b]=crawl?[24,-3]:hp;c.save();c.translate(a,b);
 if(prop==='lantern'||prop==='signal'||prop==='candle'){const l=prop==='signal'&&S(t*4)<0?'#ff4a3a':eye;halo(3,10,30,l,.42);line('#2a211d',.9,[1,0],[3,5]);shape('#1a1512',[[-1,5],[7,5],[7.6,16],[-1.6,16]]);c.fillStyle=l;c.fillRect(.4,7,5,7);}
 else if(prop==='case'){line('#1a1210',1,[-2,2],[4,2]);shape('#3a2418',[[-9,4],[11,4],[11,18],[-9,18]]);line('#8a6237',.8,[-9,9],[11,9]);}
 else if(prop==='scythe'){line('#3a2c24',1.6,[-5,34],[5,-34]);c.fillStyle='#a9b4c0';c.beginPath();c.moveTo(5,-34);c.quadraticCurveTo(24,-34,28,-14);c.quadraticCurveTo(18,-28,4,-29);c.fill();}
 else if(prop==='pendulum'||prop==='bell'){const q=S(t*2.4)*.5;c.rotate(q);line('#9a7a44',.8,[2,0],[2,20]);c.fillStyle='#c49a52';c.beginPath();if(prop==='bell'){c.moveTo(-4,26);c.quadraticCurveTo(-3,15,2,15);c.quadraticCurveTo(7,15,8,26);}else c.arc(2,23,4.4,0,7);c.fill();}
 else if(prop==='keys')for(let i=0;i<4;i++)line('#b98f4d',1,[2,0],[-3+i*3+S(t*3+i),10],[-1+i*3+S(t*3+i),10]);
 else if(prop==='syringe'){line('#c8d4d6',2,[1,1],[9,-4]);line('#eef6f8',.6,[9,-4],[15,-7.6]);}
 else if(prop==='brush'||prop==='compass'){line('#a9824a',1.1,[0,2],[9,-12]);if(prop==='compass')line('#a9824a',1.1,[9,-12],[14,4]);else line(eye,2.4,[9,-12],[11,-15]);}
 else if(prop==='book'){shape('#4b2027',[[-3,-6],[11,-9],[13,3],[-1,6]]);shape('#d8c79e',[[-1,-5],[10,-7.4],[11,1],[0,4]]);}
 c.restore();
 if(prop==='tickets')for(let i=0;i<6;i++){const q=t*.7+i*1.05;c.save();c.translate(Math.cos(q)*(19+i%3*3),-H*.5+S(q*1.3+i)*H*.26);c.rotate(q);c.fillStyle='#cdbb91b8';c.fillRect(-3,-1.6,6,3.2);c.restore();}
 if(prop==='shards')for(let i=0;i<7;i++){const q=t*.5+i*.9,e=Math.cos(q)*(18+i%3*4),k=-H*.55+S(q*1.4+i)*H*.33;shape(glow(eye,.55),[[e,k-3.4],[e+1.8,k+1],[e-1.3,k+2.6]]);}
 if(prop==='chains')for(const q of[-1,1])for(let i=0;i<7;i++){c.strokeStyle='#7b7168';c.lineWidth=.8;c.beginPath();c.ellipse(q*(crawl?16:9)+S(t*2+i*.5)*1.4,-H*.42+i*4,1.1,2.2,i%2,0,7);c.stroke();}
 if(prop==='thorns')for(let i=0;i<9;i++)line('#1c060a',1.3,[-14+i*3.4,-5],[-17+i*4.4+S(t+i)*2,-H*.2-(i%4)*4]);
 if(prop==='clockhalo'){c.globalAlpha=.6;c.strokeStyle=eye;c.lineWidth=1;c.beginPath();c.arc(hx,hy,21,0,7);c.stroke();for(let i=0;i<12;i++){const q=i*Math.PI/6;line(eye,i%3?.8:1.8,[hx+Math.cos(q)*17.6,hy+S(q)*17.6],[hx+Math.cos(q)*21,hy+S(q)*21]);}line(eye,1.2,[hx,hy],[hx+S(t*.4)*16,hy-Math.cos(t*.4)*16]);}
 c.restore();return true;
}
export function ghost26(c,realm,x,y,t){const id={reflection:'the-glassborn',forgotten:'the-hollow-ticket',memory:'the-unwritten'}[realm]||'the-limner';c.save();c.globalAlpha*=.8;drawFoe26(c,id,x,y,{t});c.restore();}
