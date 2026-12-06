# Genera el clip de RedNexo a partir de la captura ya anonimizada (requiere python3, opencv y ffmpeg).
# Uso: python3 scripts/clip-rednexo.py && ver comandos ffmpeg al final.
import cv2, numpy as np, math
import os; os.makedirs("/tmp/clip-fr", exist_ok=True)
im=cv2.imread('public/assets/shots/rednexo-medusa.webp').astype(np.float32)
H,W=im.shape[:2]; OW,OH=1280,618; FPS=30; T=9.0; N=int(FPS*T)
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
reg=np.zeros((H,W),np.float32); reg[292:705,555:1300]=1
lin=((hsv[...,1]>90)&(hsv[...,2]>90)).astype(np.float32)*reg
lin=cv2.GaussianBlur(lin,(5,5),0)
xs=np.arange(W,dtype=np.float32)[None,:].repeat(H,0)
glowbase=cv2.GaussianBlur(im*lin[...,None],(0,0),6)
# foco (spotlight) sobre el sociograma
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
foco=np.clip(1-(((xx-905)/560)**2+((yy-495)/300)**2-1)*0.6,0,1)
cn=(1233,408)
dcn=np.sqrt((xx-cn[0])**2+(yy-cn[1])**2)
def ease(t): return t*t*(3-2*t)
for i in range(N):
    t=i/FPS
    if t<1: z=0
    elif t<3.5: z=ease((t-1)/2.5)
    elif t<7: z=1
    else: z=1-ease((t-7)/2)
    s=1+0.85*z; cx=W/2+(905-W/2)*z; cy=H/2+(495-H/2)*z
    f=im.copy()
    # ola de energía hacia CN (dos olas desfasadas)
    boost=np.zeros((H,W),np.float32)
    for k in (0,0.5):
        p=((t/1.6+k)%1.0); pos=560+p*(1240-560)
        boost+=np.exp(-((xs-pos)/45)**2)
    f+= (im*lin[...,None])*(1.1*boost[...,None])
    f+= glowbase*(0.9*boost[...,None]+0.35)
    # pulso del nodo CN
    pul=0.5+0.5*math.sin(t*2*math.pi/1.6)
    halo=np.exp(-(dcn/38)**2)*(0.25+0.45*pul)
    f+=np.array([40,200,255],np.float32)*halo[...,None]
    # atenuar lo que no es la medusa al acercar
    f*= (1-0.5*z*(1-foco))[...,None]
    f=np.clip(f,0,255)
    M=np.float32([[s*OW/W,0,OW/2-cx*s*OW/W],[0,s*OW/W,OH/2-cy*s*OW/W]])
    out=cv2.warpAffine(f.astype(np.uint8),M,(OW,OH),flags=cv2.INTER_AREA if s<1.2 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    cv2.imwrite(f'/tmp/clip-fr/{i:04d}.png',out)
print(N)
# ffmpeg -framerate 30 -i /tmp/clip-fr/%04d.png -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -pix_fmt yuv420p -an public/assets/clips/rednexo-medusa.webm
# ffmpeg -framerate 30 -i /tmp/clip-fr/%04d.png -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -an public/assets/clips/rednexo-medusa.mp4
