"""V26 scene finishing: relights and textures the flat vector rooms so they sit beside the painted ones.
Needs numpy, scipy, opencv-python-headless.  Usage: python3 tools/relight-v26.py [room ...]
Reads the high resolution masters, writes assets/v26/rooms/{room}-{realm}{,-low}.webp"""
import sys,os
from pathlib import Path
from multiprocessing import Pool
import numpy as np,cv2
from scipy.ndimage import gaussian_filter as G
cv2.setNumThreads(1)
P=Path(__file__).resolve().parents[1];OUT=P/'assets/v26/rooms'
W,H=2160,720;K=3 # 3 px per logical unit (720x240 world)
REALMS=['ordinary','corrupted','reflection','forgotten','memory']
FLOOR={**{i:174 for i in range(7)},7:168,8:178,9:0,10:154,11:156,12:156,13:0,14:166,15:168,16:160,17:160,18:160,19:160,20:160,21:0,22:160,23:0,24:196,25:196,26:0,27:196,28:196,29:192,30:192,31:192,32:188,33:188,34:0}
OUTDOOR={13,21,33,34}
LAMP={'ordinary':(1.0,.66,.34),'corrupted':(1.0,.30,.22),'reflection':(.62,.82,1.0),'forgotten':(.86,.86,.64),'memory':(1.0,.70,.60)}
AMB={'ordinary':(.30,.33,.44),'corrupted':(.33,.17,.23),'reflection':(.24,.34,.50),'forgotten':(.31,.35,.30),'memory':(.40,.30,.44)}
def src(room,realm):
    if room==0:return P/f'assets/v251/passenger-{realm}-high.jpg'
    if room==9:return P/'assets/v252-blackwater/blackwater-ordinary-native.jpg'
    if room in(23,26) or room in range(16,20) and realm in('corrupted','reflection') or room>1 and room<32 and realm=='reflection':realm='ordinary'
    if room in(32,33,34) and realm=='ordinary':return P/f'assets/v23/realm-{room}-ordinary.jpg'
    for v in('v9','v17','v18','v19','v20','v21','v22'):
        f=P/f'assets/{v}/realm-{room}-{realm}.jpg'
        if f.exists():return f
    old=P/f'assets/v7/room-{room}-{int(realm=="corrupted")}.png'
    return old if old.exists() else P/f'assets/v24/realm-{room}-{realm}-medium.jpg'
def noise(rng,sx,sy):
    n=G(rng.standard_normal((H,W),dtype=np.float32),(sy,sx),mode='wrap');return n/(n.std()+1e-6)
WINDOWS={0,2,5,7,8,10,11,12,15,27}
SKY={'ordinary':((.035,.06,.11),(.17,.25,.34)),'corrupted':((.09,.02,.035),(.36,.09,.09)),'reflection':((.03,.08,.14),(.22,.36,.46)),'forgotten':((.08,.09,.08),(.27,.29,.25)),'memory':((.15,.08,.14),(.55,.34,.30))}
def landscape(rng,realm):
    """Moonlit clouds, three ridges of pines, rain streaks and beads on the glass."""
    a,b=[np.array(c,np.float32) for c in SKY[realm]];y=np.linspace(0,1,H,dtype=np.float32)[:,None]*(H/(112*K));t=np.clip(y,0,1)[:,:,None]
    cl=np.clip(noise(rng,70,16)*.35+.5,0,1)[:,:,None];out=a+(b-a)*(t**1.5*.75+cl*.25*(1-t*.5))
    x=np.arange(W)
    for k,(base,amp,shade) in enumerate([(66,9,.62),(80,8,.36),(94,7,.17)]):
        ridge=base*K+G(rng.standard_normal(W),60)*60*amp/3;top=ridge.copy();px=0
        while px<W:
            w=rng.uniform(7,15)*(1+k*.5);hgt=rng.uniform(16,46)*(1+k*.35);c=int(px)
            for q in range(max(0,int(c-w)),min(W,int(c+w))):
                f=1-abs(q-c)/w;top[q]=min(top[q],ridge[c%W]-hgt*f*(.86+.14*np.sin(f*18)))
            px+=rng.uniform(7,20)*(1+k*.3)
        m=np.clip(np.arange(H)[:,None]-G(top,.7)[None,:],0,1)[:,:,None];out=out*(1-m)+(b*shade*.62+a*.18)*m
    rain=np.zeros((H,W),np.float32)
    for _ in range(1500):
        px,py=rng.uniform(0,W),rng.uniform(60,H//2);l=rng.uniform(8,34);cv2.line(rain,(int(px*8),int(py*8)),(int((px-l*.16)*8),int((py+l)*8)),float(rng.uniform(.2,1)),1,cv2.LINE_AA,3)
    beads=np.clip(noise(rng,1.7,2.4)-1.9,0,1)
    return out+(G(rain,.5)*.16+beads*.22)[:,:,None]*np.clip(b*2.2,0,1)
def lum(a):return a@np.array([.3,.59,.11],np.float32)
def growth(rng):
    """Branching veins hanging from the ceiling and climbing from the floor corners."""
    m=np.zeros((H,W),np.float32)
    def walk(x,y,a,w,n):
        for _ in range(n):
            a+=rng.normal(0,.22);nx,ny=x+np.cos(a)*9,y+np.sin(a)*9
            cv2.line(m,(int(x*8),int(y*8)),(int(nx*8),int(ny*8)),1.,max(1,int(round(w))),cv2.LINE_AA,3)
            x,y=nx,ny;w*=.972
            if rng.random()<.11 and w>1.2:walk(x,y,a+rng.choice([-1,1])*rng.uniform(.4,1.1),w*.62,int(n*.55))
    for _ in range(26):walk(rng.uniform(0,W),rng.uniform(-8,20),rng.uniform(.25,2.9),rng.uniform(2.5,8),int(rng.uniform(12,34)))
    for x in(0,W):
        for _ in range(4):walk(x,rng.uniform(300,560),(0 if x==0 else np.pi)+rng.normal(0,.5),rng.uniform(4,9),30)
    return m
def make(job):
    room,realm=job;rng=np.random.default_rng(room*10+REALMS.index(realm))
    im=cv2.imread(str(src(room,realm)));im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32)/255
    flip=realm=='reflection' and room not in(0,9)
    if flip:im=im[:,::-1].copy()
    lamp=np.array(LAMP[realm],np.float32);amb=np.array(AMB[realm],np.float32)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);floor=FLOOR[room]*K
    painted=room in(9,23,26)
    if not painted:
        # a slight wobble removes the ruler-perfect vector edge
        im=cv2.remap(im,xx+noise(rng,10,10)*.38,yy+noise(rng,10,10)*.38,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        g=lum(im);b=cv2.max(im[:,:,2]-im[:,:,0],0) if realm in('ordinary','corrupted') else cv2.max(im[:,:,2]-im[:,:,0]-.12,0)
        view=None
        if room in WINDOWS:
            o=im if realm=='ordinary' or realm=='reflection' else cv2.resize(cv2.imread(str(src(room,'ordinary'))),(W,H),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32)/255
            cold=(o[:,:,2]-o[:,:,0]>.035)
            if room in(0,2):
                box=np.zeros((H,W),bool);step,w0,n=(116,59,6) if room==0 else (232,56,3)
                for i in range(n):box[39*K:104*K,(w0+step*i)*K:(w0+step*i+76)*K]=1
                cold=box&(o[:,:,0]-o[:,:,2]<.10)
            if room==5:
                cold=np.zeros((H,W),bool)
                for i in range(5):cold[44*K:112*K,(25+141*i)*K:(131+141*i)*K]=1
            cold=cv2.morphologyEx(cold.astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9)));cold=cv2.morphologyEx(cold,cv2.MORPH_CLOSE,np.ones((5,5)))
            cold[int(118*K):]=0;view=G(cold.astype(np.float32),1.1);night=landscape(rng,realm)
        glass=G((b>.07).astype(np.float32),2);hot=np.clip((g-.62)*3,0,1)
        # wood grain on walls, boards on floor, broad grime
        grain=noise(rng,1.1,26)*.55+noise(rng,3,60)*.45;boards=noise(rng,60,1.2)*.6+noise(rng,20,3)*.4
        wall=np.ones((H,W),np.float32) if not floor else (yy<floor).astype(np.float32)
        tex=(noise(rng,26,9)*.5 if room in OUTDOOR else grain)*wall+boards*(1-wall);grime=noise(rng,48,38)*.6+noise(rng,9,9)*.4
        im=im*(1+np.clip(tex*.085*(1-glass)+grime*.085+noise(rng,.7,.7)*.022,-.42,.42))[:,:,None]
        # relief: catch light from above, cast soft contact shadow below edges
        h=G(g,1.2);gy=np.gradient(h,axis=0);gx=np.gradient(h,axis=1)
        im*=np.clip(1+gy*5.5,.6,1.55)[:,:,None]
        edge=np.sqrt(gx*gx+gy*gy);sh=np.roll(G(edge,(9,6)),9,0);sh/=np.percentile(sh,99)+1e-6
        im*=(1-.46*np.clip(sh,0,1)*(1-glass*.7))[:,:,None]
        broad=np.clip(G(g,26)/(g.mean()+.02),.55,1.35);im*=(.72+.28*broad)[:,:,None]
        if view is not None:glass=np.maximum(glass*0,view);hot=hot*(1-view)
        # lamps with uneven strength: pools of light and real darkness between them
        light=np.zeros((H,W),np.float32)
        if room in OUTDOOR:
            light+=np.exp(-(((yy-.42*H)/(H*.42))**2))*.95
        for i in range(6):
            x=(97+116*i)*K;s=[1.15,.72,1.05,.58,1.1,.85][(i+room)%6]
            d2=((xx-x)/(185))**2+((yy-32*K)/(330))**2;light+=s*(.5 if room in OUTDOOR else 1)*1.25/(1+d2*1.55)**1.5
        L=amb*.62+light[:,:,None]*(lamp*.72+.28)*1.12
        base=im**1.28*1.34;out=base*L
        if view is None:out+=(im**1.4)*glass[:,:,None]*np.array([.30,.48,.72],np.float32)*(.9 if realm!='corrupted' else .55)
        out+=im*hot[:,:,None]*(lamp*.7+.3)*.75
        if view is not None:out=out*(1-view[:,:,None])+night*view[:,:,None]
        if glass.mean()>.02 and room not in OUTDOOR: # moonlight shafts falling from the windows
            sm=cv2.resize(glass*(g if view is None else .5),(W//4,H//4));ray=np.zeros_like(sm)
            for k in range(1,46):
                M=np.float32([[1,0,k*1.1],[0,1,k*2.0]]);ray+=cv2.warpAffine(sm,M,(W//4,H//4))*(1-k/46)
            ray=cv2.resize(G(ray,3),(W,H));ray/=ray.max()+1e-6
            out+=ray[:,:,None]*np.array([.10,.15,.22],np.float32)*(1 if realm!='corrupted' else .6)
    else:
        out=im**1.05*1.02;tint={'ordinary':(1,1,1),'corrupted':(1.12,.52,.50),'reflection':(.62,.90,1.18),'forgotten':(.80,.86,.70),'memory':(1.10,.82,.98)}[realm]
        g=lum(out)[:,:,None];sat={'ordinary':1,'corrupted':.62,'reflection':.40,'forgotten':.42,'memory':.62}[realm]
        out=(g+(out-g)*sat)*np.array(tint,np.float32)
    # polished floor: blurred mirror image plus lamp streaks broken by the boards
    if floor and not painted:
        n=H-floor;rows=np.clip(floor-1-(np.arange(n)*1.15).astype(int),0,H-1);mir=G(out[rows],(5,2.2,0))
        fall=np.linspace(1,.15,n,dtype=np.float32)[:,None,None];rip=np.clip(.75+noise(rng,40,1.4)[floor:]*.30,.15,1.4)[:,:,None]
        k=.20 if room in range(0,7) else .42
        out[floor:]=out[floor:]*(.80-.1*fall)+mir*k*fall*rip
        for i in range(6):
            x=(97+116*i)*K;s=[1.15,.72,1.05,.58,1.1,.85][(i+room)%6]
            streak=np.exp(-((xx[floor:]-x)/46)**2)*np.exp(-((yy[floor:]-floor)/(n*.75))**2)
            out[floor:]+=streak[:,:,None]*lamp*.17*s*rip
        out*=(1-.5*np.exp(-((yy-floor)/7)**2))[:,:,None]
    if realm=='corrupted':
        m=growth(rng);core=G(m,.8);halo=G(m,9);sh=np.roll(core,5,0)
        out*=(1-.55*np.clip(G(sh,2),0,1))[:,:,None]
        rel=np.clip(.55-np.gradient(G(m,1.6),axis=0)*4,.2,1.4)[:,:,None]
        out=out*(1-core[:,:,None]*.88)+core[:,:,None]*np.array([.34,.045,.06],np.float32)*rel+halo[:,:,None]*np.array([.15,.012,.02],np.float32)
    if realm=='forgotten':
        mould=np.clip(noise(rng,30,46)*.5+noise(rng,7,9)*.4-.75,0,1.2);out*=(1-.38*np.clip(mould,0,1))[:,:,None]
        drip=(0 if room in OUTDOOR else 1)*np.clip(noise(rng,2.2,70)-1.2,0,1.5)*np.clip(1-yy/(H*.7),0,1);out*=(1-.3*drip)[:,:,None]
    if realm=='reflection' and room!=9:
        for _ in range(4):
            cx,cy=rng.uniform(100,W-100),rng.uniform(60,380);m=np.zeros((H,W),np.float32)
            for a in np.linspace(0,6.28,9)[:-1]+rng.normal(0,.2,8):
                p=np.array([cx,cy])
                for _k in range(6):
                    q=p+np.array([np.cos(a),np.sin(a)])*rng.uniform(12,34);a+=rng.normal(0,.18);cv2.line(m,tuple(int(v*8) for v in p),tuple(int(v*8) for v in q),1.,1,cv2.LINE_AA,3);p=q
            out+=m[:,:,None]*np.array([.20,.32,.40],np.float32)+G(m,5)[:,:,None]*np.array([.05,.12,.18],np.float32)
    # bloom, mist, vignette, filmic curve
    hi=np.clip(out-.62,0,1.5);bl=np.stack([G(hi[:,:,c],14)*.55+G(hi[:,:,c],48)*.5 for c in range(3)],2);out+=bl*(1.25 if realm=='memory' else .9)
    mist=np.clip(noise(rng,150,34)*.5+.5,0,2)*np.exp(-((yy-.83*H)/(H*.16))**2);out+=mist[:,:,None]*(amb*.05+.004)
    vig=1-.42*np.clip(np.abs(yy/H-.52)*2,0,1)**2.6-.34*np.clip(np.abs(xx/W-.5)*2,0,1)**7;out*=vig[:,:,None]
    if not painted:
        out=np.clip(out,0,None);out=(out*(2.3*out+.06))/(out*(2.05*out+.80)+.22)
    g=lum(out)[:,:,None];out=g+(out-g)*({'ordinary':1.0,'corrupted':.86,'reflection':.62,'forgotten':.55,'memory':.72}[realm] if not painted else 1)
    if not painted:out=np.clip(out,0,None)**.85*1.04
    out=np.clip(out+rng.normal(0,.006,out.shape),0,1);bgr=(out[:,:,::-1]*255).astype(np.uint8)
    cv2.imwrite(str(OUT/f'{room}-{realm}.webp'),bgr,[cv2.IMWRITE_WEBP_QUALITY,84])
    cv2.imwrite(str(OUT/f'{room}-{realm}-low.webp'),cv2.resize(bgr,(1080,360),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,78])
if __name__=='__main__':
    OUT.mkdir(parents=True,exist_ok=True);want=[int(a) for a in sys.argv[1:]] or list(range(35))
    jobs=[(r,m) for r in want for m in REALMS if r!=1 and not(r==9 and m!='memory')]
    with Pool(max(1,os.cpu_count()-1)) as p:p.map(make,jobs,chunksize=1)
    print('scenes',len(jobs))
