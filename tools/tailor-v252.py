
"""Offline modular tailoring from the inherited articulated 128x256 SVG pose masters.
Retains all face, hair, limb and pose geometry; authors clipped torso details and cloth palette.
Run from the project root: python tools/tailor-v252.py
"""
import json,re,xml.etree.ElementTree as E
from pathlib import Path
P=Path(__file__).resolve().parents[1]
A=P/'assets/v252-modular'
NS='http://www.w3.org/2000/svg'; E.register_namespace('',NS)
def tag(x):return '{'+NS+'}'+x
def rgb(c):return [int(c[i:i+2],16) for i in (1,3,5)]
def mix(a,b,f):return '#'+''.join(f'{round(x*(1-f)+y*f):02x}' for x,y in zip(rgb(a),rgb(b)))
def add(parent,kind,**kw):return E.SubElement(parent,tag(kind),{k.replace('_','-'):str(v) for k,v in kw.items()})
def path(g,d,fill='none',stroke='none',w=.6):return add(g,'path',d=d,fill=fill,stroke=stroke,stroke_width=w,stroke_linecap='round',stroke_linejoin='round')
designs=json.loads((A/'garment-designs.json').read_text())
for src in sorted((P/'assets/v251').glob('*-original.svg')):
 avatar=src.name.removesuffix('-original.svg')
 for index,design in enumerate(designs,1):
  root=E.parse(src).getroot();defs=root.find(tag('defs'));coat=next(e for e in defs if e.get('id')=='coat')
  old=[x.get('stop-color') for x in coat]
  base=design['colour'];trim=design['trim'];cut=design['cut']
  dark=mix(base,'#10121b',.48);light=mix(base,'#e5d6c1',.34)
  for stop,c in zip(coat,[dark,base,light]):stop.set('stop-color',c)
  for k,g in enumerate(root.findall(tag('g'))):
   body=next(x for x in g if x.get('fill')=='url(#coat)')
   # Preserve actual per-avatar, per-pose torso geometry. Use it as a clipping mask.
   nums=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?',body.get('d'))]
   xs=nums[::2];ys=nums[1::2];cx=(min(xs)+max(xs))/2; y0=min(ys);y1=max(ys);w=max(xs)-min(xs);h=y1-y0
   clip=add(defs,'clipPath',id=f'tailor{k}',clipPathUnits='userSpaceOnUse');add(clip,'path',d=body.get('d'))
   for e in list(g):
    # Only garment/limb strokes and coat details, never face/hair gradients.
    if e.get('stroke') in old and e.get('fill')=='none':e.set('stroke',[dark,base,light][old.index(e.get('stroke'))])
   overlay=E.Element(tag('g'),{'clip-path':f'url(#tailor{k})','opacity':'.94'})
   X=lambda a:round(cx+a*w,3);Y=lambda b:round(y0+b*h,3)
   def line(a,b,c,d,col=trim,weight=.65):path(overlay,f'M{X(a)} {Y(b)} L{X(c)} {Y(d)}',stroke=col,w=weight)
   def rect(a,b,c,d,col,stroke=dark):add(overlay,'rect',x=X(a),y=Y(b),width=round(c*w,3),height=round(d*h,3),rx='.5',fill=col,stroke=stroke,stroke_width='.5')
   # Tailored seam, hem, fabric stitching; attachment coordinates follow each pose.
   line(-.43,.90,.43,.90,light,.6)
   if cut=='single':
    line(.10,.25,.10,.85);rect(-.35,.52,.24,.075,dark);line(-.32,.60,-.14,.60)
   elif cut=='double':
    for a in [-.15,.17]:
     for b in [.31,.43,.55,.67]:add(overlay,'circle',cx=X(a),cy=Y(b),r='.9',fill=trim,stroke=dark,stroke_width='.35')
    line(-.33,.10,.16,.32,light);line(.33,.10,-.12,.32,light)
   elif cut=='patch':
    for a in [-.35,.13]:rect(a,.48,.24,.19,dark);line(a,.50,a+.24,.50,trim)
   elif cut=='mend':
    rect(-.37,.61,.28,.21,mix(base,trim,.20))
    for j in range(5):line(-.36+j*.05,.61,-.34+j*.05,.65,trim,.45)
   elif cut in ['bib','apron']:
    rect(-.29,.24,.58,.68,mix(base,trim,.25));rect(-.19,.57,.38,.23,base)
    for a in [-.25,.25]:line(a,.02,a,.29,trim,1.4)
   elif cut=='glass':
    for j in range(4):line(-.47,.25+j*.18,.44,.03+j*.18,trim,.7)
    rect(-.12,.34,.23,.15,mix(base,trim,.45),trim)
   elif cut in ['scarf','ribbon']:
    path(overlay,f'M{X(-.38)} {Y(.04)} L{X(.38)} {Y(.08)} L{X(.25)} {Y(.24)} L{X(-.32)} {Y(.19)} Z',trim,dark)
    path(overlay,f'M{X(.16)} {Y(.15)} L{X(.32)} {Y(.65)} L{X(.04)} {Y(.62)} L{X(-.06)} {Y(.20)} Z',trim,dark)
   elif cut in ['satchel','strap','map']:
    line(-.40,.08,.34,.78,dark,2.7);line(-.40,.08,.34,.78,trim,.6)
    rect(.05,.64,.39,.26,mix(base,'#684630',.45),trim);line(.06,.75,.43,.75,trim)
    if cut=='map':rect(.13,.66,.24,.10,'#f0d9ab');line(.18,.69,.32,.71,dark)
   elif cut=='keys':
    line(-.29,.42,.29,.71,trim,1)
    for j in range(3):line(.16+j*.07,.65,.16+j*.07,.81,trim,1.2)
   elif cut=='braid':
    for j in range(3):line(-.37,.18+j*.09,-.02,.22+j*.09,trim,1.1)
    line(.32,.08,.32,.89,trim,.9)
   elif cut in ['badge','medals']:
    for j in range(1 if cut=='badge' else 3):
     a=-.30+j*.16;rect(a,.26,.12,.09,trim);add(overlay,'circle',cx=X(a+.06),cy=Y(.39),r='1.2',fill=trim,stroke=dark,stroke_width='.4')
   # Place after torso, before face and arms: hands and moving sleeves remain on top.
   g.insert(list(g).index(body)+1,overlay)
  out=A/f'{avatar}-outfit-{index}.svg';E.ElementTree(root).write(out,encoding='utf-8',xml_declaration=True)

# Generate small first-pose previews from the same fitted masters, not a different wardrobe design.
for src in sorted(x for x in A.glob('*-outfit-*.svg') if not x.stem.endswith('-preview')) + sorted((P/'assets/v251').glob('*-original.svg')):
 root=E.parse(src).getroot()
 root.set('viewBox','0 0 64 128');root.set('width','256');root.set('height','512')
 for g in root.findall(tag('g'))[1:]:root.remove(g)
 defs=root.find(tag('defs'))
 for clip in list(defs):
  if clip.tag==tag('clipPath') and clip.get('id')!='tailor0':defs.remove(clip)
 E.ElementTree(root).write(A/(src.stem+'-preview.svg'),encoding='utf-8',xml_declaration=True)
