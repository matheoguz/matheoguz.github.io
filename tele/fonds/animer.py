# Fabrique les fonds animés 4K (HEVC 10 bits) à partir de deux photos Unsplash en taille maximale : photo-1433086966358-54859d0ed716 (casc4.jpg, 4000 x 6000) et photo-1483347756197-71ef80e95f73 (aur4.jpg, 7360 x 4912).
# Usage : python3 animer.py cascade|aurore   (environ 5 à 10 minutes, 8 Go de mémoire)
import cv2,numpy as np,subprocess,sys
from multiprocessing import Pool
cv2.setNumThreads(1);E=2;W,H=1920*E,1080*E;TAU=2*np.pi  # E=2 : 4K
quoi=sys.argv[1];apercu=len(sys.argv)>2
rng=np.random.default_rng(4)
def bruit(h,w,sx,sy,tuile=True):
    n=rng.standard_normal((h,w)).astype(np.float32)
    p=int(3*max(sx,sy))+1;b=cv2.BORDER_WRAP
    n=np.pad(n,p,mode='wrap');n=cv2.GaussianBlur(n,(0,0),sx,sigmaY=sy)[p:-p,p:-p]
    return (n-n.mean())/n.std()
def lisse(h,w,s):  # champ doux, calculé en petit
    k=max(1,int(s/4));return cv2.resize(bruit(h//k+2,w//k+2,s/k,s/k),(w,h),interpolation=cv2.INTER_CUBIC)
X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
if quoi=='cascade':
    N=300;im=cv2.imread('casc4.jpg')[1280:3530];im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
    P=lambda l:np.array([[x*1.28*E,(y-480)*1.28*E] for x,y in l],np.int32)
    poly=np.zeros((H,W),np.uint8)
    for l in ([(676,470),(745,470),(775,640),(780,760),(815,882),(625,882),(672,760),(672,600)],[(628,1002),(660,985),(700,969),(760,960),(820,960),(822,1100),(806,1262),(700,1262),(668,1140),(625,1060)],[(705,1255),(912,1245),(925,1340),(690,1340)]):cv2.fillPoly(poly,[P(l)],255)
    v=im.max(2);sat=(v-im.min(2))/(v+1)
    eau=ss(95,165,v)*(1-ss(.16,.34,sat));eau=cv2.GaussianBlur(eau.astype(np.float32),(0,0),2*E)*cv2.GaussianBlur(poly.astype(np.float32)/255,(0,0),3*E)
    b,g,r=cv2.split(im);vert=((g>r*1.04)&(g>b*1.18)).astype(np.float32);vert=cv2.GaussianBlur(vert,(0,0),9*E)
    dur=np.zeros((H,W),np.uint8);cv2.fillPoly(dur,[P([(555,878),(1030,878),(1030,925),(1012,1000),(900,965),(800,950),(700,962),(628,995),(600,940)])],1)
    vert*=1-cv2.GaussianBlur(dur.astype(np.float32),(0,0),6*E);vert*=1-np.clip(eau*1.5,0,1)
    avant=np.clip(1-ss(500*E,760*E,X)+ss(1180*E,1420*E,X),.35,1);feuil=ss(.25,.75,vert)*avant*(1-.5*ss(560*E,760*E,Y))
    # copie de l'eau sans le pont : chaque colonne est prolongée derrière lui
    src=im.copy();dm=cv2.dilate(dur,np.ones((17*E,1),np.uint8))
    for x in range(int(600*1.28*E),int(840*1.28*E)):
        y=np.flatnonzero(dm[:,x])
        if len(y):
            a,b_=y[0]-1,min(H-1,y[-1]+1);h=src[a-14*E:a,x].mean(0);l=src[b_:b_+14*E,x].mean(0);k=np.linspace(0,1,b_-a+1)[:,None];src[a:b_+1,x]=h*(1-k)+l*k
    comp=[(n,a*E,lisse(H,W,s*E)*2,lisse(H,W,s*E)*2) for n,a,s in ((2,3.4,170),(3,2.2,110),(5,1.5,60),(9,.9,28),(13,.7,18))]
    HT=1200*E;fin=bruit(HT,W,1.3*E,26*E);moy=bruit(HT,W,4*E,48*E);gros=bruit(HT,W,14*E,70*E)
    brume=cv2.resize(bruit(H//8,W//8,90*E/8,50*E/8),(W,H),interpolation=cv2.INTER_CUBIC);cb=cv2.GaussianBlur(poly.astype(np.float32)/255,(0,0),70*E)
    def image(f):
        t=f/N;raf=.65+.35*np.sin(TAU*(t-X/W*.8))
        dx=sum(a*np.sin(TAU*n*t+p) for n,a,p,q in comp);dy=sum(a*.55*np.sin(TAU*n*t+q) for n,a,p,q in comp)
        m=feuil*raf;o=cv2.remap(im,X+dx*m,Y+dy*m,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
        ac=0
        for k in (0,.5):
            ph=(f/20+k)%1;w=1-abs(2*ph-1);ac=ac+w*cv2.remap(src,X,Y-(ph-.5)*80*E,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        e=eau[...,None];
        ro=lambda n,v:np.roll(n,f*v*E,0)[:H]
        s=ro(fin,12)*13+ro(moy,8)*15+ro(gros,12)*11
        # ne tire pas les rochers dans l'eau : on garde au moins la clarté d'origine
        fl=np.maximum(ac,im*.86)
        o=o*(1-e)+(fl+s[...,None]-4)*e
        br=np.clip(.5+.5*np.roll(brume,int(round(f*W/N)),1)*.8,0,1)*cb*.16
        return np.clip(o*(1-br[...,None])+225*br[...,None],0,255)
else:
    N=600;im=cv2.imread('aur4.jpg')[772:4912];im=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
    # sapins : transparence mesurée par rapport au ciel reconstruit derrière eux, donc pas de halo quand le ciel bouge
    lum=cv2.GaussianBlur(im.max(2),(0,0),.6*E);q=2*E;pl=cv2.resize(lum,(W//q,H//q),interpolation=cv2.INTER_AREA)
    clo=cv2.GaussianBlur(cv2.morphologyEx(pl,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13))),(0,0),3)
    clo=cv2.resize(clo,(W,H),interpolation=cv2.INTER_CUBIC)
    zone=ss(555*E,575*E,Y);dil=(((lum/(clo+1)<.80)|(lum<24))&(Y>575*E)).astype(np.uint8)
    dil=cv2.morphologyEx(dil,cv2.MORPH_OPEN,np.ones((3,3)));dil[int(930*E):]=1;_,co=cv2.connectedComponents(cv2.dilate(dil,np.ones((45,45))));dil=dil*(co==co[-1,W//2]).astype(np.uint8);dil=cv2.dilate(dil,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9*E,9*E)))
    fond=cv2.medianBlur(im.astype(np.uint8),13);p=4*E
    pt=cv2.inpaint(cv2.resize(fond,(W//p,H//p),interpolation=cv2.INTER_AREA),(cv2.resize(dil.astype(np.float32),(W//p,H//p),interpolation=cv2.INTER_AREA)>.02).astype(np.uint8),6,cv2.INPAINT_TELEA)
    pt=cv2.resize(cv2.GaussianBlur(pt.astype(np.float32),(0,0),3),(W,H),interpolation=cv2.INTER_CUBIC)
    dd=np.minimum(1,cv2.GaussianBlur(dil.astype(np.float32),(0,0),3*E)*1.6)[...,None];ciel=fond.astype(np.float32)*(1-dd)+pt*dd;ciel=cv2.GaussianBlur(ciel,(0,0),1.2*E)
    T=np.clip((im.max(2)+2)/(ciel.max(2)+4),0,1)[...,None];T=1-dd*zone[...,None]*(1-T)
    et=(im-ciel)*(1-dd);sc=lisse(H,W,14*E)*3
    force=ss(25,150,cv2.GaussianBlur(ciel[...,1],(0,0),12*E))
    comp=[(n,a*E,lisse(H,W,s*E)*1.6,lisse(H,W,s*E)*1.6) for n,a,s in ((1,20,330),(2,11,200),(3,6,120))]
    # rayons : ondes de lumière qui glissent le long de l'aurore, étirées en hauteur
    ray=[(n,a,cv2.resize(bruit(6,W//4,s*E/4,3),(W,H),interpolation=cv2.INTER_CUBIC)*2.2) for n,a,s in ((2,.20,70),(3,.11,40),(5,.04,24),(1,.22,220))]
    def image(f):
        t=f/N
        dx=sum(a*np.sin(TAU*n*t+p) for n,a,p,q in comp);dy=sum(a*.8*np.sin(TAU*n*t+q) for n,a,p,q in comp)
        c=cv2.remap(ciel,X+dx,Y+dy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
        g=1+force*sum(a*np.sin(TAU*n*t+p) for n,a,p in ray)
        tw=np.where(et>10,1+.55*np.sin(TAU*9*t+sc)[...,None],1)
        c=(c*g[...,None])*T+et*tw
        return np.clip(c,0,255)
def brut(f): return (image(f)*257).astype(np.uint16).tobytes()
if apercu:
    for f in (0,): cv2.imwrite(f'{quoi}-{f}.png',image(f))
    if quoi=='cascade':cv2.imwrite('masque.png',np.dstack([eau*255,feuil*255,dur*120]))
    else: cv2.imwrite('masque2.png',T*255);cv2.imwrite('aurore-300.png',image(300))
else:
    deb='26000' if quoi=='cascade' else '13000'
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr48le','-s',f'{W}x{H}','-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx265','-preset','fast','-crf','20','-x265-params',f'log-level=error:vbv-maxrate={deb}:vbv-bufsize={deb}:keyint={N}:min-keyint={N}:scenecut=0:open-gop=0:level-idc=5.1:colorprim=bt709:transfer=bt709:colormatrix=bt709','-pix_fmt','yuv420p10le','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-tag:v','hvc1','-movflags','+faststart',quoi+'-4k.mp4'],stdin=subprocess.PIPE)
    with Pool(3) as p:
        for i in range(0,N,12):  # par paquets : une image 4K pèse 50 Mo
            for a in p.map(brut,range(i,min(N,i+12)),chunksize=1): ff.stdin.write(a)
            print(i,flush=True)
    ff.stdin.close();ff.wait()
