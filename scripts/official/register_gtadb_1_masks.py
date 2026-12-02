import cv2, numpy as np, glob, os, json
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
# gtadb z3 mosaic (world px at z3), rows=first number
T=[]
for f in glob.glob('/workspace/gtadb-src2/repo/maps/tiles/6/day/3/*.jpg'):
    _,a,b=os.path.basename(f)[:-4].split(','); T.append((int(a),int(b),f))
a0=min(t[0] for t in T); b0=min(t[1] for t in T); a1=max(t[0] for t in T); b1=max(t[1] for t in T)
M=np.zeros(((a1-a0+1)*256,(b1-b0+1)*256,3),np.uint8); M[:]=(176,144,47)  # BGR sea
for a,b,f in T: M[(a-a0)*256:(a-a0+1)*256,(b-b0)*256:(b-b0+1)*256]=cv2.imread(f)
def land(img):  # img BGR
    b,g,r=[img[...,i].astype(int) for i in range(3)]
    water=(b>r+35)&(b>=g-10)
    return (~water).astype(np.float32)
G=land(M)
# poster
P=cv2.imread('/workspace/official-map/work/official_srgb_map.png')
Pm=land(P)
# downscale both to ~ 1/4 of gtadb z3 px for ECC: scale factors
sg=0.5   # gtadb mosaic -> work px
sp=sg*0.25*0 + 0.0
# poster scale relative to gtadb z3: guess poster land width ~ 4300px vs gtadb land width? derive from bboxes
def bbox(m):
    ys,xs=np.where(cv2.GaussianBlur(m,(0,0),6)>0.5); return xs.min(),xs.max(),ys.min(),ys.max()
print('gtadb land bbox',bbox(G)); 
Pm2=Pm.copy()
# exclude poster furniture at left/top (legend), bottom-right title: keep central
Pm2[:1100,:1300]=0; Pm2[5900:,3900:]=0; Pm2[6900:,:1200]=0
print('poster land bbox',bbox(Pm2))
np.save('G.npy',G); np.save('Pm.npy',Pm2)
