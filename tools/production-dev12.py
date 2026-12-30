"""Original scene detail layers and creature designs; shared motion rig, distinct silhouettes."""
from pathlib import Path
import json, subprocess, math
# Load only the prior drawing primitives (not its asset generation).
exec((Path(__file__).with_name('production-dev11.py')).read_text().split('# 18: lab')[0])
A=P/'assets/v252-dev12';A.mkdir(exist_ok=True);rooms={}
def scene(i,name,regions,b):
 (A/(name+'.svg')).write_text(svg(1440,480,'0 0 720 240',D+b));rooms[i]={'path':f'assets/v252-dev12/{name}.svg','width':1440,'height':480,'regions':[dict(zip(('x','y','w','h'),r)) for r in regions]}
# All geometry deliberately confined to wall/ceiling/furniture regions, not the floor.
b='';regs=[]
for x in range(18,700,116):
 b+=path(f'M{x} 24h92m-88 3h84',stroke=brass,width=1.1)+circ(x+7,26,1,metal)+circ(x+85,26,1,metal);regs.append((x,21,92,9))
scene(0,'passenger-brass-rails',regs,b)
b='';regs=[]
for x in [110,332,554]:
 b+=path(f'M{x} 10h56q4 0 4 3h-64q0-3 4-3Z',brass,'#372e2b',.5)+circ(x+4,12,1,metal)+circ(x+52,12,1,metal);regs.append((x,8,56,8))
scene(1,'vestibule-ceiling-fasteners',regs,b)
b='';regs=[]
for x in [18,220,430,628]:
 b+=path(f'M{x} 7h58m-55 4h52',stroke=metal,width=1.1)+circ(x+4,9,1.1,brass)+circ(x+53,9,1.1,brass);regs.append((x,5,58,10))
scene(9,'station-canopy-fasteners',regs,b)
# Archive and theatre already contain inherited detailed art: restrained trim avoids obscuring it.
b=path('M96 16h112M295 16h140M496 16h104',stroke=brass,width=1.1)
for x in [96,208,295,435,496,600]:b+=circ(x,16,1.4,metal,brass,.4)
scene(23,'archive-gallery-rail',[(96,12,112,8),(295,12,140,8),(496,12,104,8)],b)
b=path('M29 19q46 3 79 21M691 19q-46 3-79 21',stroke=brass,width=1.2)+path('M29 22q46 3 79 21M691 22q-46 3-79 21',stroke='#ae8760',width=.6)
scene(26,'theatre-curtain-cords',[(29,16,80,29),(611,16,80,29)],b)
b='';regs=[]
for x in [12,194,384,564]:
 for y in [104,121,138,155]:b+=rect(x+15,y,76,12,'none',brass,.55,1)+path(f'M{x+48} {y+5}h10',stroke=metal,width=1.4)
 regs.append((x+15,104,76,63))
scene(30,'conductor-file-drawers',regs,b)
b='';regs=[]
for x,y,r in [(106,100,32),(360,100,54),(614,100,32)]:
 b+=circ(x,y,r,'none',brass,1.1)+circ(x,y,r*.75,'none',metal,.7)
 for j in range(12):
  a=j*pi/6;b+=circ(round(x+cos(a)*(r-3),2),round(y+sin(a)*(r-3),2),1.2,brass,dark,.4)
 regs.append((x-r,y-r,r*2,r*2))
scene(31,'control-gear-rims',regs,b)
b='';regs=[]
for x in [7,127,247,367,487,607]:
 b+=path(f'M{x+7} 116v51h98v-51',stroke=brass,width=1.1)+path(f'M{x+11} 121v42h90v-42',stroke=metal,width=.55)
 for j in range(1,5):b+=path(f'M{x+11+j*18} 121v42',stroke='#a99c80',width=.45)
 regs.append((x+7,116,98,51))
scene(32,'threshold-panel-mouldings',regs,b)
b='';regs=[]
for x in [18,258,498]:
 b+=path(f'M{x} 145h64m-61 4h58m-55 4h52',stroke=brass,width=1.1)+path(f'M{x+7} 157v14m50-14v14',stroke=metal,width=1.5);regs.append((x,144,64,28))
scene(33,'arrival-bench-fittings',regs,b)
b=path('M98 156h54m-52 4h50m-47 4h44M104 167v12m42-12v12',stroke=brass,width=1.1)+path('M516 155q18 9 36 0m-42 13q24 10 48 0m-55 8q31 8 62 0',stroke='#c9d5d1',width=.85)
scene(34,'garden-bench-fountain',[(98,155,54,24),(504,155,61,26)],b)
(A/'room-manifest.json').write_text(json.dumps(rooms,indent=2))
# 26 individually specified creature bodies, based on actual legacy creature silhouettes.
# Shared motion rig, separate masks/props and geometry per identity.
def robe(d,edge):return path(d,'url(#body)',edge,1.35)
def face(x=64,y=35,rx=18,ry=24,col='#b9a9a4'):
 return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{col}" stroke="#71626d" stroke-width="1.2"/>'
def eyes(x=64,y=34,col='#ead8c3'):return path(f'M{x-10} {y}h6m8 0h6',stroke=col,width=2.4)
def hood(col='#302d3e'):return path('M35 49Q37 9 64 5Q92 9 94 49L83 69 45 69Z',col,'#827d8a',1.2)
def mask(col='#101722'):return face(col=col)+path('M49 35h30',stroke='#acbeca',width=1.6)
def ribs(x=64,y=76):return ''.join(path(f'M{x-18} {y+i*9}Q{x} {y+5+i*9} {x+18} {y+i*9}',stroke='#a18d8f',width=.85) for i in range(6))
def clock(x=64,y=34,r=22):return dial(x,y,r)+path(f'M{x} {y}v{-r*.55}m0 {r*.55}l{r*.42} {r*.26}',stroke='#211e23',width=1.4)
def halo(x=64,y=34,r=27):return circ(x,y,r,'none','#9ab9c9',1.1)+circ(x,y,r+5,'none','#647e91',.6)
def lantern(x=105,y=134):return path(f'M{x-6} {y-2}q6-12 12 0m-13 0h14l-2 18h-10Z',brass,'#e7c580',1)+rect(x-4,y+2,8,12,'#e8cc8b','#745f40',.6)
def ledger(x=91,y=118):return rect(x,y,26,36,'#765c44',brass,1.4,2)+path(f'M{x+4} {y+3}v30m4-24h14m-14 5h12m-12 5h14',stroke='#e0c7a0',width=.8)
def shards(coords):return ''.join(path(f'M{x} {y-10}l{w} 10 -{w} 16 -{w} -16Z','#779dab','#d2e8e9',.9) for x,y,w in coords)
C={
 'the-last-arrival':('#6b4146','#292030',robe('M39 57Q65 49 89 57L102 145 87 166 66 154 40 166 26 145Z','#97616a')+face(col='#aa787e')+eyes()+path('M42 65L64 91 86 65M64 91v60',stroke='#b99590',width=1.2),'walk'),
 'the-mourning-woman':('#795168','#392238',robe('M43 58Q64 49 85 58L91 103 111 178Q64 190 17 178L37 103Z','#976a83')+hood('#342338')+face(col='#d0aaa9')+path('M47 35q17 14 34 0M56 42v12m16-12v12',stroke='#8e6d81',width=1.3),'float'),
 'the-doppelganger':('#698ea2','#263c51',robe('M39 58L89 58 96 109 79 149 49 149 32 109Z','#9ebfce')+shards([(64,35,20)])+path('M49 27l30 18m-30 0l30-18M64 59v82M38 77l26 8 26-8',stroke='#e3f5f6',width=1.3),'walk'),
 'the-architect':('#8a647d','#422a42',robe('M37 61L91 61 105 129 85 153 43 153 23 129Z','#b7979e')+path('M40 15L88 15 85 54 64 62 43 54Z','#251d2c','#aa929d',1.3)+path('M25 38Q64-10 103 38M31 38Q64 1 97 38M64 18v36',stroke=brass,width=1.4)+ribs(),'walk'),
 'the-unclaimed':('#8a929e','#343a4b',robe('M38 58L90 58 106 143 83 158 64 145 45 158 22 143Z','#a5a6a9')+mask()+path('M44 62L64 88 84 62M64 88v54',stroke='#b7b7a9',width=1.1)+ledger(93,115),'walk'),
 'the-glassborn':('#729ab8','#2c526d',robe('M39 62L64 53 91 65 106 112 76 151 49 147 23 112Z','#c0e0ef')+shards([(64,28,19),(38,79,9),(86,103,12)])+path('M39 62L76 151 91 65 23 112 106 112 64 53',stroke='#c6e5f0',width=1.4),'angular'),
 'the-faceless-echo':('#8a7d9d','#43394e',robe('M40 59L88 59 104 140 84 161 64 147 44 161 24 140Z','#c2accc')+hood()+mask('#424150')+halo(64,35,24)+path('M23 36Q64-4 105 36M29 34Q64 6 99 34',stroke='#c7b3ce',width=1.4),'float'),
 'the-mirror-sovereign':('#9988b8','#4c3c67',robe('M37 59L91 59 110 139 88 169 64 151 40 169 18 139Z','#d1bce4')+path('M32 12L49 26 64 5 79 26 96 12 86 52H42Z','#776697','#ddd0f0',1.4)+face(y=43,col='#bcaad8')+eyes(y=42)+circ(64,104,18,'#675c87','#c8c0e4',1.5)+path('M64 87v34',stroke='#f2e1f1',width=1),'float'),
 'the-bedbound':('#8e9286','#3b463f',robe('M39 45Q63 16 90 46L105 114 116 167 90 157 65 175 36 159 13 170 26 106Z','#aab8a2')+eyes(y=48,col='#cddcc4')+path('M40 62Q28 100 36 150M64 65Q50 118 66 168M87 62Q100 108 92 151',stroke='#a9b3a7',width=1.3),'shroud'),
 'the-night-nurse':('#707e8d','#2a3443',robe('M42 61L85 61 93 110 103 176 26 176 37 110Z','#9aabb6')+face(col='#b9a092')+path('M38 19L46 7 81 7 91 19 85 28 43 28Z','#c1c7bd','#77888a',1.2)+path('M64 11v11m-6-5h12',stroke='#a05b62',width=2)+path('M44 64L64 85 83 64M44 102h40v54H44Z','#88979c','#bbc5bf',.7),'walk'),
 'the-first-patient':('#9480a6','#41344f',robe('M40 57Q64 49 88 57L98 108 114 177Q63 186 14 177L30 108Z','#a99ab5')+hood('#43334d')+face(col='#b8a3c4')+eyes(y=37,col='#302735')+path('M52 66v100m25-100v100',stroke='#b6a4be',width=.9),'shroud'),
 'the-hourless':('#aa8f55','#473b2a',robe('M40 60L88 60 96 125 83 153H45L32 125Z','#cfb784')+clock()+path('M50 72h28l-28 48h28Z',brass,'#c9b384',.7),'walk'),
 'the-last-signalman':('#678c7a','#243d37',robe('M37 60L91 60 100 135 83 154H45L28 135Z','#a5b8a3')+hood('#253d39')+mask()+lantern()+path('M37 75h54M64 81v63',stroke='#a5b8a3',width=1.2),'walk'),
 'the-repeater':('#7c9cbd','#2b3c56',robe('M40 60L88 60 102 132 82 155 64 145 46 155 26 132Z','#9fb9d9')+mask()+halo()+halo(55,35,20)+path('M47 75L77 95 47 116 77 136',stroke='#b9d4e6',width=2),'angular'),
 'the-chronarch':('#c2a369','#4b392b',robe('M32 60L96 60 113 133 91 164 64 149 37 164 15 133Z','#d7bf88')+clock()+halo(64,34,27)+circ(64,103,18,'none','#f2d699',2)+path('M64 86v34l8 8',stroke='#e0c387',width=2),'float'),
 'the-eraser':('#9e8a62','#4f4035',robe('M40 58L88 58 100 135 80 156H48L28 135Z','#bba47c')+mask()+rect(39,8,50,12,brass,'#57493b',1)+ledger()+path('M47 75h34m-31 8h27m-25 8h20',stroke='#d0bca0',width=.9),'walk'),
 'the-nameless':('#65968b','#274640',robe('M41 60L87 60 98 131 83 153H45L30 131Z','#9fc6b8')+mask()+halo()+path('M42 69l22 13 22-13M64 82v68',stroke='#94bbb1',width=1.1),'walk'),
 'the-keeper-of-names':('#79a0c2','#30485f',robe('M36 60L92 60 104 134 87 158 41 158 24 134Z','#a8c7de')+clock()+halo()+ledger(16,112)+circ(64,104,16,'none','#b6d3e9',1.7)+path('M64 89v30',stroke='#c4e1ec',width=1.2),'walk'),
 'the-fractured':('#aa8b70','#51413f',robe('M39 61L92 59 100 112 78 148 55 135 38 155 24 111Z','#bfa8a5')+mask()+shards([(82,26,8),(100,67,8),(25,131,9),(75,115,9)])+ledger(92,114),'angular'),
 'the-false-familiar':('#73968a','#2c4144',robe('M38 58L90 58 104 137 85 159 64 149 43 159 24 137Z','#a0beb2')+face(col='#a7aa9c')+path('M46 30Q64 10 82 30L77 51 64 62 51 51Z','#263d3d','#9bb7a9',1.3)+path('M49 37h30M41 64L64 91 87 64',stroke='#bad3c7',width=1.4),'walk'),
 'the-buried-one':('#79758b','#262538',robe('M35 58Q63 33 93 58L109 176 19 176Z','#b0a2b7')+hood()+mask()+path('M34 95l58 16m-59 11 62 16m-66 10 68 14',stroke='#827c94',width=2),'shroud'),
 'the-last-second':('#86b4b4','#304d51',robe('M41 60L87 60 99 133 82 155H46L29 133Z','#a4cbcc')+clock()+halo()+halo(54,31,20)+halo(75,37,20)+path('M46 75l34 66m-34 0 34-66',stroke='#b7dadb',width=1.1),'angular'),
 'the-unending-journey':('#827790','#332b42',robe('M35 57L93 57 109 178H19Z','#b6a9c0')+hood()+mask()+''.join(face(x,101,10,14,'#716b80')+path(f'M{x-6} 101h12',stroke='#d0c3d3',width=1) for x in [37,64,91])+path('M40 122v45m24-45v45m24-45v45',stroke='#b0a2ba',width=.9),'shroud'),
 'the-threshold-keeper':('#6e9790','#2c4846',robe('M37 60L91 60 104 137 84 155 44 155 24 137Z','#a3c2b4')+path('M32 45L64 7 96 45 82 65H46Z','#283e3d','#a6c5b9',1.4)+eyes(y=44)+ribs()+lantern(),'walk'),
 'the-final-hour':('#83b6d3','#304b70',''.join(clock(64,y,r)+halo(64,y,r+3) for y,r in [(34,18),(75,18),(116,16),(153,13)])+shards([(25,65,6),(102,65,6),(20,108,6),(108,108,6),(36,142,5),(92,142,5)]),'orb'),
 'the-midnight-itself':('#9683b2','#332a4b',robe('M64 6L93 32 105 69 120 105 104 140 115 175 75 165 64 182 52 165 13 175 24 140 8 105 23 69 35 32Z','#c9b7dc')+''.join(face(x,y,12,16,'#80718e')+path(f'M{x-7} {y}h14',stroke='#d6c5df',width=.9) for x,y in [(64,27),(40,57),(85,65),(54,95),(88,117),(34,132),(66,151)])+path('M64 7L24 140 104 140 64 7',stroke='#a69abf',width=.8),'shroud'),
}
for id,(light,shadow,body,kind) in C.items():
 defs=D[:-7]+f'<linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{light}"/><stop offset=".45" stop-color="{shadow}"/><stop offset=".8" stop-color="{light}"/><stop offset="1" stop-color="#151823"/></linearGradient></defs>'
 frames=[]
 for row in range(6):
  for i in range(8):
   ph=i*pi/4;stride=sin(ph)*[10,6,14,24,17,10][row];bob=abs(sin(ph))*[1.5,1,2,3,3,2][row];lean=[0,-3,4,8,13,-5][row]
   limbs=''
   if kind in ('walk','angular'):
    limbs=rot(stride,48,140,path('M43 132L55 132 53 169 50 183 34 183 39 170Z','url(#body)',shadow,.8))+rot(-stride,80,140,path('M73 132L85 132 88 169 95 183 78 183 75 171Z','url(#body)',shadow,.8))
    limbs+=rot(-stride-lean,38,68,path('M35 62Q24 73 24 98L15 137 23 144 35 109 46 78Z','url(#body)',light,.8))+rot(stride-lean,90,68,path('M85 62Q102 73 102 98L114 137 106 144 94 109 81 78Z','url(#body)',light,.8))
   elif kind=='float':bob=3+sin(ph)*2;limbs=rot(-stride,40,70,path('M38 65Q18 90 14 128L23 136 45 79Z','url(#body)',light,.9))+rot(stride,88,70,path('M86 65Q110 90 114 128L105 136 82 79Z','url(#body)',light,.9))
   elif kind=='shroud':bob=sin(ph)*2;limbs=path(f'M23 136q{-6+stride*.2:.1f} 15 -7 32m89-32q{6-stride*.2:.1f} 15 7 32',stroke=light,width=1.4)
   else:bob=sin(ph)*4;lean*=.45
   b=f'<g transform="translate(0 {-bob:.2f}) rotate({lean:.2f} 64 146)">{limbs}{body}</g>'
   frames.append(f'<svg id="frame-{row}-{i}" x="{i*128}" y="{row*192}" width="128" height="192" viewBox="0 0 128 192" overflow="hidden">{b}</svg>')
 (A/(id+'-sheet.svg')).write_text(svg(1024,1152,'0 0 1024 1152',defs+''.join(frames)))
(A/'production-manifest.json').write_text(json.dumps({'rooms':list(rooms),'creatures':list(C)},indent=2))
print(len(rooms),len(C))
