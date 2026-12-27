import io,base64,json
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
I='/tmp/claude-0/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/images/%d.webp'
D={}
def put(k,im,q=80):
    b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6,alpha_quality=80); D[k]=[im.width,im.height,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()]; im.save(k+'.png'); print(k,im.size,len(b.getvalue())//1024,'KB')
def tile(n,sz,box=None,flat=0):   # 이어붙임 자국 없애기 + 큰 얼룩 완화
    im=Image.open(I%n).convert('RGB'); 
    if box: im=im.crop(box)
    a=np.asarray(im).astype(float)
    if flat: lo=np.stack([nd.gaussian_filter(a[...,c],90,mode='wrap') for c in range(3)],-1); a=a-(lo-lo.mean((0,1)))*flat
    h,w=a.shape[:2]; m=int(w*.06)
    for ax in (0,1):
        a=np.moveaxis(a,ax,0); L=a.shape[0]; t=np.linspace(0,1,m)[:,None,None]; a[:m]=a[:m]*t+a[L-m:]*(1-t); a=a[:L-m]; a=np.moveaxis(a,0,ax)
    return Image.fromarray(np.clip(a,0,255).astype('uint8')).resize((sz,sz),Image.LANCZOS)
def norm(im,g):   # 평균 밝기를 맞춰 색 곱하기용으로
    a=np.asarray(im).astype(float); a=a/a.mean((0,1))*g; return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def tree(n,sz):
    im=Image.open(I%n).convert('RGBA'); a=np.asarray(im).astype(float); al=a[...,3]; k=al>200
    ys,xs=np.where(al>60); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
    idx=nd.distance_transform_edt(~k,return_distances=False,return_indices=True); rgb=a[...,:3][idx[0],idx[1]]   # 가장자리 흰빛 제거
    al=np.where(al<40,0,al); lab,c=nd.label(al>40); sz_=nd.sum(al>40,lab,range(1,c+1)); al=np.where(np.isin(lab,1+np.where(sz_>400)[0]),al,0)
    o=Image.fromarray(np.dstack([rgb,al]).clip(0,255).astype('uint8'),'RGBA').crop((x0,y0,x1+1,y1+1)); print(n,'비율',(x1-x0)/(y1-y0)); return o.resize((sz,sz),Image.LANCZOS)
put('pineS',tree(46,512)); put('pineT',tree(47,512)); put('oakS',tree(48,512))
o=Image.open('oakS.png'); w=o.crop((20,0,492,400)).resize((512,512),Image.LANCZOS); put('oakT',w)
put('grass',norm(tile(45,512,flat=.9),200)); put('tile',norm(tile(42,512),190)); put('rice',tile(55,512)); put('net',norm(tile(53,512),192))
h=Image.open(I%50).convert('RGB'); put('hwall',h.crop((0,130,1254,1254)).resize((512,460),Image.LANCZOS))
put('plain',h.crop((900,850,1200,1254)).resize((128,172)) if 0 else h.crop((455,130,590,410)).resize((128,256)))
t=Image.open(I%52).convert('RGB'); a=np.asarray(t).astype(float); bg=np.abs(a-np.array([224,224,224])).max(2)<14
def cut(x0,y0,x1,y1): return t.crop((x0,y0,x1,y1))
for k,b in dict(front=(200,10,645,485),rear=(1045,10,1455,485),side=(15,545,835,920),top=(885,555,1645,905)).items():
    c=np.abs(np.asarray(t.crop(b)).astype(float)-224).max(2)>18; ys,xs=np.where(nd.binary_opening(c,iterations=2)); print(k,b[0]+xs.min(),b[1]+ys.min(),b[0]+xs.max(),b[1]+ys.max())
json.dump(D,open('art.json','w')); print(sum(len(v[2]) for v in D.values())//1024,'KB 합계')
# ---- 집 앞벽(문 1 · 창 여러 개) + 옆벽
h=Image.open(I%50).convert('RGB').crop((0,130,1254,1254)); L=h.crop((0,0,590,1124)); R=h.crop((890,0,1254,1124)); f=Image.new('RGB',(590+1254+364+590,1124)); x=0
for p in (L.transpose(0),h,R.transpose(0),L): f.paste(p,(x,0)); x+=p.width
st=h.crop((462,0,586,1124)); sd=Image.new('RGB',(124*10,1124)); [sd.paste(st if i%2 else st.transpose(0),(i*124,0)) for i in range(10)]
at=Image.new('RGB',(1024,1024)); at.paste(f.resize((1024,512),Image.LANCZOS),(0,0)); at.paste(sd.resize((1024,512),Image.LANCZOS),(0,512)); put('house',at,76)
for k in ('hwall','plain'): D.pop(k)
# ---- 트럭 4면: 바깥 흰 배경을 차체 색으로 메움
a=np.asarray(t).astype(float); fg=nd.binary_erosion(np.abs(a-224).max(2)>26,iterations=2); fg=nd.binary_opening(fg,iterations=1); ix=nd.distance_transform_edt(~fg,return_distances=False,return_indices=True); put('truck',Image.fromarray(a[ix[0],ix[1]].astype('uint8')).resize((1280,720),Image.LANCZOS),80)
json.dump(D,open('art.json','w')); print(sum(len(v[2]) for v in D.values())//1024,'KB 합계')
