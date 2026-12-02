import cv2, numpy as np, json
G=np.load('G.npy'); Pm=np.load('Pm.npy')
# initial: poster px -> gtadb z3 mosaic px
gb=(675,3635,704,4938); pb=(442,5005,495,7118)
sx=(gb[1]-gb[0])/(pb[1]-pb[0]); sy=(gb[3]-gb[2])/(pb[3]-pb[2]); s=(sx+sy)/2
print('init scale',sx,sy)
A0=np.array([[s,0,gb[0]-pb[0]*s+((gb[1]-gb[0])-(pb[1]-pb[0])*s)/2],[0,s,gb[2]-pb[2]*s+((gb[3]-gb[2])-(pb[3]-pb[2])*s)/2]],np.float32)
H,W=G.shape
Pw=cv2.warpAffine(Pm,A0,(W,H),flags=cv2.INTER_AREA)
k=0.5
Gs=cv2.GaussianBlur(cv2.resize(G,None,fx=k,fy=k,interpolation=cv2.INTER_AREA),(0,0),3)
Ps=cv2.GaussianBlur(cv2.resize(Pw,None,fx=k,fy=k,interpolation=cv2.INTER_AREA),(0,0),3)
warp=np.eye(2,3,dtype=np.float32)
crit=(cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT,400,1e-7)
cc,warp=cv2.findTransformECC(Gs,Ps,warp,cv2.MOTION_AFFINE,crit,None,5)
print('ecc cc',cc); print(warp)
# warp maps template(G small) coords -> input(Ps small) coords. Build full: poster px -> gtadb z3 px
S=np.diag([k,k,1.0]); A0_3=np.vstack([A0,[0,0,1]]); W3=np.vstack([warp,[0,0,1]])
# G_small_xy = k*G_xy ; Ps_xy = W3 @ Gs_xy ; Ps_xy = k * (A0 @ poster_xy)  => poster->G: G_xy = (1/k) * W3^-1 @ k * A0 @ p
M=np.linalg.inv(S)@np.linalg.inv(W3)@S@A0_3
print(M)
# overlap quality
Pwarp=cv2.warpAffine(Pm,M[:2],(W,H),flags=cv2.INTER_AREA)
inter=((G>0.5)&(Pwarp>0.5)).sum(); uni=((G>0.5)|(Pwarp>0.5)).sum(); print('IoU land',inter/uni)
# initial IoU
P0=cv2.warpAffine(Pm,A0,(W,H),flags=cv2.INTER_AREA); print('IoU init',((G>0.5)&(P0>0.5)).sum()/((G>0.5)|(P0>0.5)).sum())
# convert to z5 world px: z3 mosaic px -> world z3 px = +origin(4*256)... then *4 to z5
origin=1024
Z=np.array([[4,0,4*origin],[0,4,4*origin],[0,0,1]])
Mz5=Z@M
print('poster->z5 world px',Mz5)
json.dump(Mz5.tolist(),open('poster_to_gtadb_z5.json','w'))
