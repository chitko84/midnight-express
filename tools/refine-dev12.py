"""Preserve pose geometry and garment masks; refine face, hands and cloth on every fitted master."""
from pathlib import Path
import re,xml.etree.ElementTree as E
P=Path(__file__).resolve().parents[1];A=P/'assets/v252-dev12/fitted';A.mkdir(exist_ok=True);NS='http://www.w3.org/2000/svg';E.register_namespace('',NS);tag=lambda x:'{'+NS+'}'+x
num=lambda s:[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?',s or '')]
def add(g,idx,kind,attrs):g.insert(idx,E.Element(tag(kind),{k:str(v) for k,v in attrs.items()}))
def line(g,idx,d,stroke,width,opacity='.65'):
 add(g,idx,'path',{'d':d,'stroke':stroke,'stroke-width':width,'stroke-linecap':'round','fill':'none','opacity':opacity})
files=[x for x in (P/'assets/v252-modular').glob('*-outfit-*.svg') if not x.stem.endswith('-preview')]+list((P/'assets/v252-dev11').glob('*-original.svg'))
for src in sorted(files):
 r=E.parse(src).getroot();defs=r.find(tag('defs'));assert defs is not None
 for pose in r.findall(tag('g')):
  for el in list(pose):
   idx=list(pose).index(el)+1;fill=el.get('fill');kind=el.tag
   if kind==tag('path') and fill=='url(#face)':
    v=num(el.get('d'));xs=v[::2];ys=v[1::2];x0,x1=min(xs),max(xs);y0,y1=min(ys),max(ys)
    if y1-y0>17 and x1-x0>15: # face contour only, not neck
     x=x0+.43*(x1-x0);y=y0+.63*(y1-y0);w=x1-x0;h=y1-y0
     line(pose,idx,f'M{x:.2f} {y:.2f}q{w*.11:.2f} {h*.17:.2f} {w*.29:.2f} {h*.14:.2f}',el.get('stroke','#745b55'),'.43','.50')
     line(pose,idx+1,f'M{x+w*.09:.2f} {y-h*.17:.2f}q{w*.13:.2f} {-h*.09:.2f} {w*.24:.2f} {-h*.02:.2f}', '#f3d7bd','.35','.43')
   if kind==tag('ellipse') and fill=='url(#face)' and float(el.get('rx','0'))>=2.4:
    x,y,rx,ry=map(float,(el.get('cx'),el.get('cy'),el.get('rx'),el.get('ry')))
    # Curved thumb ridge and knuckle articulation remain within the original hand silhouette.
    line(pose,idx,f'M{x-rx*.65:.2f} {y-ry*.2:.2f}q{rx*.28:.2f} {-ry*.42:.2f} {rx*.55:.2f} 0', '#ead0b4','.38','.72')
    if 'v252-modular' in str(src):
     line(pose,idx+1,f'M{x-rx*.32:.2f} {y+ry*.08:.2f}q.35 {ry*.55:.2f} .6 {ry*.6:.2f} M{x+rx*.16:.2f} {y+ry*.04:.2f}q.2 {ry*.42:.2f} .25 {ry*.60:.2f}', '#795d59','.27','.68')
   if kind==tag('ellipse') and fill=='#29232a' and 'v252-modular' in str(src):
    x,y=map(float,(el.get('cx'),el.get('cy')));add(pose,idx,'circle',{'cx':f'{x+.18:.2f}','cy':f'{y-.24:.2f}','r':'.19','fill':'#f2e4ca','opacity':'.8'})
   if kind==tag('path') and el.get('stroke-width') in ('6.5','5.8') and fill=='none':
    # Secondary low-contrast sleeve/trouser contour follows actual articulated limb path.
    line(pose,idx,el.get('d'),'#c1b7a9','.34','.23')
  for g in pose.findall(tag('g')):
   if g.get('clip-path','').startswith('url(#tailor'):
    for e in list(g):
     if e.tag!=tag('rect') or float(e.get('height','0'))<3:continue
     x,y,w,h=[float(e.get(k)) for k in ('x','y','width','height')]
     line(g,list(g).index(e)+1,f'M{x+.5:.2f} {y+.7:.2f}h{max(.1,w-1):.2f}m{-max(.1,w-1):.2f} {max(.1,h-1.4):.2f}h{max(.1,w-1):.2f}', '#c6b69b','.25','.5')
 E.ElementTree(r).write(A/src.name,encoding='utf-8',xml_declaration=True)
 r.set('width','256');r.set('height','512');r.set('viewBox','0 0 64 128')
 for g in r.findall(tag('g'))[1:]:r.remove(g)
 for clip in list(defs):
  if clip.tag==tag('clipPath') and clip.get('id')!='tailor0':defs.remove(clip)
 E.ElementTree(r).write(A/(src.stem+'-preview.svg'),encoding='utf-8',xml_declaration=True)
print('Refined',len(files),'sheets and matching previews')
