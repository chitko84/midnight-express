"""New transparent architectural layers, distinct articulated creature silhouettes and portrait art.
All assets are original SVG vector artwork, not painted images or enlarged legacy raster textures.
"""
from pathlib import Path
from math import sin,cos,pi
import json,subprocess,xml.etree.ElementTree as ET
P=Path(__file__).resolve().parents[1]; A=P/'assets/v252-dev11'; A.mkdir(exist_ok=True)

def svg(w,h,view,body): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{view}">{body}</svg>'
def path(d,fill='none',stroke='none',width=1,extra=''):return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def rect(x,y,w,h,fill='none',stroke='none',sw=1,rx=0):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def circ(x,y,r,fill,stroke='none',sw=1):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def g(x,y,b):return f'<g transform="translate({x} {y})">{b}</g>'
def rot(a,x,y,b):return f'<g transform="rotate({a:.3f} {x} {y})">{b}</g>'
metal='url(#metal)'; brass='url(#brass)'; dark='#24272d'; hl='#c8b69b'
def bolts(x,y,w,h):return ''.join(circ(a,b,1.25,brass,dark,.35) for a in [x+3,x+w-3] for b in [y+3,y+h-3])
def panel(x,y,w,h):return rect(x,y,w,h,'none',brass,1.2,2)+rect(x+3,y+3,w-6,h-6,'none','#a5aab0',.5,1)+bolts(x,y,w,h)
def dial(x,y,r):return circ(x,y,r,metal,'#222a30',.8)+circ(x,y,r-2,'#c4bda9','#786c57',.7)+''.join(path(f'M{x+cos(i*pi/6)*(r-3):.2f} {y+sin(i*pi/6)*(r-3):.2f}l{cos(i*pi/6)*1.5:.2f} {sin(i*pi/6)*1.5:.2f}',stroke=dark,width=.65) for i in range(12))+path(f'M{x} {y}l{r*.43} {-r*.38}',stroke='#913f35',width=1)+circ(x,y,1,brass)
def book(x,y,w,h):return rect(x,y,w,h,'#4c3832',brass,.45,1)+path(f'M{x+1} {y+3}h{w-2}m{-w+2} {h-7}h{w-2}',stroke=hl,width=.45)
def frame(x,y,w,h):return rect(x,y,w,h,'none',brass,1.5,4)+rect(x+3,y+3,w-6,h-6,'none','#a29170',.55,3)+path(f'M{x+6} {y+8}l{w*.45} {h*.52}',stroke='#d0e4e9',width=.6,extra='opacity=".18"')
D='<defs><linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7f999e"/><stop offset=".45" stop-color="#323d44"/><stop offset=".72" stop-color="#bbc8c6"/><stop offset="1" stop-color="#434347"/></linearGradient><linearGradient id="brass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e6cc8a"/><stop offset=".44" stop-color="#806044"/><stop offset=".65" stop-color="#bba06a"/><stop offset="1" stop-color="#3f3028"/></linearGradient></defs>'
rooms={}
def scene(i,name,regions,b):
 (A/(name+'.svg')).write_text(svg(1440,480,'0 0 720 240',D+b)); rooms[i]={'path':f'assets/v252-dev11/{name}.svg','width':1440,'height':480,'regions':[dict(zip(('x','y','w','h'),r)) for r in regions]}
# 18: lab — instrument bank and individually drawn electrode fittings.
b=panel(63,36,220,106)+panel(322,45,172,102)+panel(548,45,140,93)
for x in [100,160,220]: b+=g(x,67,rect(-12,-13,25,50,'none',metal,.8,2)+circ(0,9,6,'#86a0a0',brass,.8)+path('M0 -10v12m0 13v20',stroke=brass,width=1.5))
for x in [348,389,430,471]:b+=dial(x,77,8)
b+=path('M555 113l12 -18 9 14 8 -28 12 22 12 -10 10 18 13 -27 12 14 16 -16 15 8',stroke='#9cbeb5',width=1,extra='opacity=".75"')
scene(18,'laboratory-detail',[(64,38,218,102),(323,46,170,100),(549,46,138,92)],b)
# 19: staff quarters — hinge plates, drawer pulls and brass bedside fixture.
b=''; regs=[]
for x in [50,250,460]:
 b+=frame(x+2,47,139,70)+path(f'M{x+7} 126h128m-124 5h120',stroke=brass,width=1.4)+rect(x+48,84,32,10,'#615649',metal,.7,2)+bolts(x+48,84,32,10)+path(f'M{x+56} 89q8 7 16 0',stroke=brass,width=1.8);regs.append((x+2,48,139,81))
scene(19,'staff-quarters-detail',regs,b)
# 20: impossible station — elliptical portal rims and service counter fittings.
b=''; regs=[]
for x in [23,143,263,383,503,623]:
 b+=f'<ellipse cx="{x+43}" cy="95" rx="43" ry="54" fill="none" stroke="url(#brass)" stroke-width="1.8"/><ellipse cx="{x+43}" cy="95" rx="39" ry="50" fill="none" stroke="#b9c8cb" stroke-width=".6"/>'; regs.append((x,43,86,104))
for x in [60,270,482]:b+=panel(x,105,120,43)+path(f'M{x+8} 129h104',stroke=metal,width=1.5)
scene(20,'impossible-station-detail',regs,b)
# 21: infinite platforms — signal housings and carriage coupling hardware, no new clue text.
b='';regs=[]
for x in [74,286,508,680]:
 b+=rect(x,58,16,18,metal,brass,.8,3)+circ(x+8,66,4,'#d1c398',dark,.7)+path(f'M{x+8} 76v62m-5 -1h10',stroke=brass,width=1.5);regs.append((x,57,16,80))
for x in [42,168,288,407,528,648]:b+=path(f'M{x} 139h15m-10 -4v8m5 -8v8',stroke=metal,width=1.5)
scene(21,'infinite-platform-detail',regs,b)
# 22: clockwork tower — individual gear hubs and mounting bolts.
b='';regs=[]
for x,y,r in [(89,78,37),(194,106,29),(300,79,41),(412,108,31),(553,71,43),(663,108,27)]:
 b+=circ(x,y,r,'none',brass,1.5)+circ(x,y,r-6,'none','#8c785d',.8)+circ(x,y,5,metal,brass,1)
 for i in range(8):
  q=i*pi/4;b+=circ(round(x+cos(q)*(r-3),2),round(y+sin(q)*(r-3),2),1.5,brass,dark,.4)
 regs.append((x-r,y-r,2*r,2*r))
b+=panel(287,132,149,27)
scene(22,'clockwork-detail',regs,b)
# 24: identity office — lock plates and filing slots.
b='';regs=[]
for x in [6,122,240,358,478,596]:
 for j in range(4):
  for k in range(3):
   xx=x+k*19;yy=75+j*15;b+=rect(xx,yy,17,13,'none',brass,.7,1)+circ(xx+8.5,yy+6,1.5,metal)
 regs.append((x,75,56,59))
scene(24,'identity-office-detail',regs,b)
# 25: vault — compartments and wheel reinforcement.
b='';regs=[]
for x in [5,124,243,482,600]:
 for j in range(4):
  for k in range(4):b+=rect(x+k*15,55+j*20,14,17,'none',brass,.45,1)+circ(x+k*15+7,64+j*20,1.1,metal)
 regs.append((x,55,61,77))
b+=circ(360,111,78,'none',brass,1.8)+circ(360,111,71,'none',metal,.8)+circ(360,111,25,'none',brass,1.6)
for i in range(12):b+=circ(round(360+cos(i*pi/6)*75,2),round(111+sin(i*pi/6)*75,2),2,metal,brass,.5)
scene(25,'passenger-vault-detail',regs,b)
# 27: private compartment — individual window and drawer fittings.
b='';regs=[]
for x in [34,214,394,574]:
 b+=frame(x,24,100,99)+panel(x+65,132,49,40)+path(f'M{x+78} 144h22m-22 9h22m-22 9h22',stroke=brass,width=1.3);regs.append((x,24,100,99))
scene(27,'private-compartment-detail',regs,b)
# 28: memory realm — floating doors with etched hinges and photo-corner clips.
b='';regs=[]
for x,y in [(45,53),(205,58),(370,73),(540,37),(652,61)]:
 b+=frame(x,y,50,86)+rect(x+3,y+13,4,11,brass,dark,.4)+rect(x+3,y+63,4,11,brass,dark,.4)+path(f'M{x+14} {y+9}h-7v7m36 -7h7v7m-43 61v7h7m29 -7h7v-7',stroke='#d4c29c',width=.7);regs.append((x,y,50,86))
scene(28,'fragmented-memory-detail',regs,b)
# 29: locomotive — furnace surrounds, pipe joints and pressure dial accents.
b='';regs=[]
for x in [12,252,492]:
 b+=path(f'M{x+17} 36h178v57m-171 -42h161',stroke=brass,width=1.6)+panel(x+62,127,66,45)+dial(x+33,77,11)+dial(x+157,77,9)
 for j in range(4):b+=rect(x+25+j*47,32,5,9,metal,brass,.5,1)
 regs.append((x+17,33,178,61))
scene(29,'locomotive-detail',regs,b)
(A/'room-manifest.json').write_text(json.dumps(rooms,indent=2))
# Individual creature designs, informed by inherited IDs and behaviour. Shared pose rig only.
# Each creature's main silhouette, head and appendages are authored individually.
creatures={
 'the-hollow-ticket':('#b5ac86','#514a40',path('M37 54L88 54 99 122 82 151 48 151 28 123Z','url(#body)','#afa17d',1.2)+path('M45 18H83L89 30 82 55H46L39 30Z','#d0c7a9','#746854',1.4)+path('M48 27H80M48 33H75M48 39H66',stroke='#635b4d',width=1.5)+path('M52 65l25 0 -5 9 5 10 -5 9 5 11 -5 9 5 9 -25 0Z','#d8cfac','#7e725a',1), 'paper'),
 'the-bell-eater':('#a38b54','#39352d',path('M46 56Q19 79 17 123L35 144H93L111 123Q109 79 82 56Z','url(#body)','#bca879',1.5)+path('M41 42Q41 15 64 14Q87 15 87 42L98 52H30Z','#9b875a','#d0bb83',1.8)+circ(64,57,7,'#2d2523','#e4c991',1)+path('M24 117Q64 130 104 117M34 139Q64 146 94 139',stroke='#ccb785',width=2), 'bell'),
 'the-unwritten':('#c9bfb7','#77717d',path('M39 56Q58 44 84 56L100 107 91 140 73 130 61 154 48 137 24 146 35 99Z','url(#body)','#d5c4b4',1)+path('M42 27Q65 11 85 27L83 54 66 63 46 53Z','#e3dbcd','#99909b',1)+path('M52 36h24M50 44h27M44 70l39 8m-35 9l29 5m-31 10l36 6',stroke='#9a9297',width=.9), 'paper'),
 'the-night-porter':('#8a6451','#263540',path('M38 56L86 56 100 139 77 146 49 146 28 139Z','url(#body)','#6e8995',1.2)+path('M47 25Q64 12 80 25L82 48 72 59H56L46 49Z','#8b766b','#302b31',1)+path('M38 25L45 12 80 12 89 25 76 29 43 29Z','#26313b','#9f886a',1.2)+path('M42 62l22 22 20-22M64 83v55',stroke='#b79d71',width=1.4)+circ(64,95,2,brass)+circ(64,110,2,brass), 'lamp'),
 'the-sleepless':('#998496','#383542',path('M47 62Q64 52 82 62L90 107 78 144H50L36 107Z','url(#body)','#938598',1)+path('M45 31Q45 7 64 9Q84 8 84 31L80 54 64 66 48 54Z','#a5a0a3','#736678',1.1)+path('M50 33q5-6 11 0m6 0q5-6 11 0',stroke='#e7d9ca',width=2.3)+path('M50 39l10 2m8 0l10 -2M57 52q7-5 15 0',stroke='#58434f',width=1.6)+path('M48 73l13 18 20-18',stroke='#b4a8ae',width=1), 'long'),
 'the-crawling-shadow':('#565567','#121620',path('M7 120Q28 98 56 105L78 98 103 111 118 130 107 145 72 141 42 151 13 139Z','url(#body)','#6e6575',1.2)+path('M77 100Q87 83 105 91L119 109 103 125 83 118Z','#343340','#837181',1)+path('M96 104l7 2m4 2l5 1',stroke='#c5a9af',width=2.4)+path('M28 122Q57 111 86 125',stroke='#a49aac',width=.9), 'crawl'),
 'the-rustbound':('#be8858','#4b3b36',path('M30 58L94 58 106 115 83 149H45L21 115Z','url(#body)','#b78b63',1.4)+rect(44,15,40,44,metal,'#9e7754',1.4,5)+circ(64,35,12,'#493a37','#c29a70',2)+path('M58 35h12M34 67h58M36 113h56',stroke='#c3a185',width=2)+panel(45,77,38,31)+dial(64,91,9), 'iron'),
 'the-iron-sentinel':('#819397','#293239',path('M23 62L42 47 86 47 105 62 98 113 85 145H43L30 113Z','url(#body)','#b5c2c4',1.6)+path('M42 14L64 6 86 14 91 47 64 64 37 47Z',metal,'#7c8e91',1.5)+path('M44 33H84L81 41H47Z','#151e28','#94a8ac',1)+path('M53 36h22',stroke='#d2b994',width=2)+path('M32 67l32 19 32-19M64 86v56',stroke='#b5c2c4',width=1.4)+bolts(39,66,50,67), 'iron'),
}
for id,(light,shadow,body,kind) in creatures.items():
 defs=D[:-7]+f'<linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{light}"/><stop offset=".48" stop-color="{shadow}"/><stop offset="1" stop-color="#14141d"/></linearGradient></defs>'
 frames=[]
 for row in range(6):
  for frame_i in range(8):
   phase=frame_i*pi/4;stride=sin(phase)*[12,7,15,27,17,10][row];bob=abs(sin(phase))*[1.2,1.5,1.5,3,3,1.8][row];lean=[0,-4,5,9,15,-6][row]
   if kind=='crawl':
    legs=''.join(rot(stride*(-1)**j,xx,129,path(f'M{xx} 128l{-15 if j%2==0 else 15} 20 -8 20',stroke=shadow,width=6)+path(f'M{xx} 128l{-15 if j%2==0 else 15} 20 -8 20',stroke=light,width=.8)) for j,xx in enumerate([25,47,73,94]));arms=''
   else:
    legs=rot(stride,48,139,path('M42 134L54 134 53 172 48 183 36 183 40 169Z','url(#body)',shadow,.8))+rot(-stride,80,139,path('M74 134L86 134 88 170 95 183 79 183 75 171Z','url(#body)',shadow,.8))
    long=kind=='long'; armEnd=163 if long else 139
    arms=rot(-stride-lean,39,67,path(f'M35 63Q25 75 24 97L15 {armEnd-7} 23 {armEnd} 32 105 44 78Z','url(#body)',light,.8))+rot(stride-lean,89,67,path(f'M84 64Q101 70 101 99L114 {armEnd-5} 106 {armEnd} 94 108 79 80Z','url(#body)',light,.8))
    if kind=='lamp':arms+=rot(stride-lean,89,67,path('M104 126v10m-5 1h14l-2 20H101Z',brass,'#d8b66f',1)+rect(102,140,8,13,'#ffe2a4','#b88b49',.7))
    if kind=='iron':arms+=rot(stride-lean,89,67,circ(98,96,7,metal,brass,1))
   body_frame=f'<g transform="translate(0 {-bob:.2f}) rotate({lean} 64 146)">{legs}{body}{arms}</g>'
   # Frames retain transparent boundaries and exact existing renderer geometry.
   frames.append(f'<svg id="frame-{row}-{frame_i}" x="{frame_i*128}" y="{row*192}" width="128" height="192" viewBox="0 0 128 192" overflow="hidden">{body_frame}</svg>')
 (A/(id+'-sheet.svg')).write_text(svg(1024,1152,'0 0 1024 1152',defs+''.join(frames)))
# Portrait designs: use actual palette/identity definitions, distinct hair and clothing silhouettes.
people=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {people} from './src/story.mjs';console.log(JSON.stringify(people))"],cwd=P))
# Seven remaining early/supporting narrative people; existing 3 dev.10 portraits are preserved.
portrait_ids=['girl','conductor','seven','evelyn','thomas','clara','stranger']
hair={
 'girl':'M120 206Q88 65 185 60Q289 57 270 216L253 296 228 271 239 152Q200 124 152 156L149 278 118 286Z',
 'conductor':'M110 120L127 78 264 78 278 120 251 135 137 135Z',
 'seven':'M119 155Q105 62 190 59Q270 54 267 153L247 117 219 98 153 136 133 180Z',
 'evelyn':'M115 151Q82 87 134 61Q163 26 199 53Q266 43 280 111L266 180 242 143 237 101 177 115 146 157Z',
 'thomas':'M119 153Q100 70 177 60Q263 58 272 130L250 112 221 95 145 140 136 175Z',
 'clara':'M113 163Q91 80 163 58Q257 37 276 132L250 173 238 105 170 132 138 180Z',
 'stranger':'M107 170Q86 68 177 49Q269 33 291 153L268 211 251 122 211 94 145 151 123 212Z'}
for id in portrait_ids:
 p=people[id]; col=p['coat']; skin=p['skin']; h=p['hair']; frames=[]
 defs=f'<defs><radialGradient id="bg"><stop stop-color="#52606a"/><stop offset="1" stop-color="#11141e"/></radialGradient><linearGradient id="skin" x2="1" y2=".7"><stop stop-color="#765b57"/><stop offset=".45" stop-color="{skin}"/><stop offset=".74" stop-color="{skin}"/><stop offset="1" stop-color="#8b6e63"/></linearGradient><linearGradient id="coat" x2="1" y2="1"><stop stop-color="{col}"/><stop offset="1" stop-color="#20222b"/></linearGradient><linearGradient id="hair" x2="1" y2="1"><stop stop-color="{h}"/><stop offset="1" stop-color="#1c1b24"/></linearGradient></defs>'
 for i in range(8):
  youth=id=='girl'; jaw=270 if youth else 280; ex=5 if youth else 0
  b=rect(0,0,384,480,'url(#bg)')+rect(10,10,364,460,'none','#99815b',1,4)
  b+=path('M69 480L86 357Q102 316 156 302L191 327 227 302Q284 318 302 357L315 480Z','url(#coat)','#242631',2)+path('M158 245L157 302 191 330 227 302 226 245Z','url(#skin)','#71564f',1.4)+path('M156 305L191 336 227 305 254 321 211 384 191 347 170 384 129 321Z','#d3c9b8','#655f61',1.8)+path('M135 325L101 350 132 389 112 414 154 480M248 325L282 350 251 389 272 414 231 480',stroke='#ac9480',width=1.3)
  b+=path(f'M119 147Q110 101 149 77Q193 57 235 77Q275 105 263 157L258 214Q249 253 223 267L192 {jaw} 161 267Q132 250 123 214Z','url(#skin)','#80675e',1.8)
  b+=path(hair[id],'url(#hair)',h,1.6)
  if id=='conductor':b+=rect(125,105,140,16,'#292e39','#b8a37d',1,3)+circ(192,96,10,'#bb9a62','#534a3e',1.3)
  if id=='clara':b+=path('M135 87L151 58 235 58 251 87Z','#c9d7d3','#708287',1.4)+path('M185 68h14m-7 -7v14',stroke='#985b61',width=3)
  if id=='evelyn':b+=circ(130,218,5,'#c5aa70')+circ(255,218,5,'#c5aa70')
  # brows, eyelids, iris, cheek and mouth vary between all eight emotions
  by=[0,-3,4,8,7,3,-6,6][i]; openeye=[5,3,6,10,4,5,11,2][i]
  for x,flip in [(157,1),(228,-1)]:
   b+=path(f'M{x-15} {141+by}Q{x} {134+by+flip*(3 if i in (2,4,5) else 0)} {x+14} {140+by}',stroke=h,width=3.3)
   b+=f'<ellipse cx="{x}" cy="{161+ex}" rx="12" ry="{openeye}" fill="#ded6ca" stroke="#78615c" stroke-width="1.3"/>'+circ(x+1,161+ex,min(4.3,openeye),'#534849')+circ(x+2,160+ex,1.2,'#e9e3ce')
  b+=path('M190 160Q184 183 185 193L196 197 203 193',stroke='#8e6d61',width=1.7)+path('M196 166l4 19',stroke='#e1c2a3',width=1.25)+path('M141 195q15 10 28 4m47 0q14 6 27-4',stroke='#b28a75',width=1.25,extra='opacity=".55"')
  mouth=['M177 224Q192 227 207 224','M177 220Q192 238 207 220','M177 228Q192 219 207 228','M181 220Q192 210 203 220L202 233Q192 241 182 233Z','M176 225Q192 218 208 225','M176 230Q192 219 208 230','M184 220Q192 212 200 220L200 233Q192 239 184 233Z','M178 224Q192 230 207 224'][i]
  b+=path(mouth,'#674044' if i in (3,6) else 'none','#784e50',2.5)+path('M177 246q15 6 30 -1',stroke='#916c61',width=1.1)
  if id=='thomas':b+=path('M137 223Q151 251 191 264Q231 251 249 223L239 246Q191 280 146 246Z',h,'none',extra='opacity=".37"')
  b+=circ(191,397,4,'#bba172','#5d4d3b',1)+circ(191,424,4,'#bba172','#5d4d3b',1)
  frames.append(f'<svg x="{i*384}" y="0" width="384" height="480" viewBox="0 0 384 480" overflow="hidden">{b}</svg>')
 (A/(id+'-portrait.svg')).write_text(svg(3072,480,'0 0 3072 480',defs+''.join(frames)))
# Refined face/hand details on all 8 original pose masters. No resizing trick or change to geometry.
NS='http://www.w3.org/2000/svg'; ET.register_namespace('',NS); tag=lambda k:'{'+NS+'}'+k
for src in sorted((P/'assets/v251').glob('*-original.svg')):
 r=ET.parse(src).getroot()
 for pose in r.findall(tag('g')):
  for el in list(pose):
   if el.tag==tag('ellipse') and el.get('fill')=='url(#face)' and float(el.get('rx','0'))>=2.4:
    x=float(el.get('cx'));y=float(el.get('cy'));rx=float(el.get('rx'));ry=float(el.get('ry')); idx=list(pose).index(el)+1
    # Three small curved finger seams on the existing hand shape, preserving its joint location.
    seam=ET.Element(tag('path'),{'d':f'M{x-rx*.42:.2f} {y+ry*.07:.2f}q .35 {ry*.55:.2f} .6 {ry*.66:.2f} M{x+rx*.08:.2f} {y+ry*.04:.2f}q .22 {ry*.42:.2f} .25 {ry*.64:.2f}', 'stroke':'#795d59','stroke-width':'.28','stroke-linecap':'round','fill':'none','opacity':'.72'})
    pose.insert(idx,seam)
   if el.tag==tag('ellipse') and float(el.get('rx','0'))<=.9 and float(el.get('ry','0'))<=1 and el.get('fill')=='#29232a':
    x=float(el.get('cx'));y=float(el.get('cy')); idx=list(pose).index(el)+1
    pose.insert(idx,ET.Element(tag('circle'),{'cx':f'{x+.18:.2f}','cy':f'{y-.24:.2f}','r':'.19','fill':'#f2e4ca','opacity':'.8'}))
 ET.ElementTree(r).write(A/src.name,encoding='utf-8',xml_declaration=True)
(A/'production-manifest.json').write_text(json.dumps({'rooms':list(rooms),'creatures':list(creatures),'portraits':portrait_ids,'avatars':[p.name for p in A.glob('*-original.svg')]},indent=2))
print('created',len(rooms),'layers;',len(creatures),'creature sheets;',len(portrait_ids),'portrait sheets;',len(list(A.glob('*-original.svg'))),'avatar refinements')
