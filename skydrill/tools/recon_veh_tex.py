# 4면 그림 → 바깥 배경을 차체 색으로 메운 텍스처
import io,base64,json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
I='/tmp/claude-0/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/images/%d.webp'; D={}
for k,i in dict(tank=56,jeep=57,heli=59,truck2=60,amb=61,tent4=62).items():
    a=np.asarray(Image.open(I%i).convert('RGB')).astype(float)
    bg=np.median(np.concatenate([a[:12].reshape(-1,3),a[-12:].reshape(-1,3)]),0); m=abs(a-bg).max(2)>26
    if k=='tent4':
        for x0,y0,x1,y1 in [(352,225,482,406),(1193,226,1320,418)]: a[y0:y1,x0:x1]=(26,29,20); m[y0:y1,x0:x1]=True
    if k=='amb': m[588:701,425:546]=True
    hole=nd.binary_fill_holes(m)&~m; hole=nd.binary_dilation(nd.binary_opening(hole,iterations=2),iterations=3); a[hole]=(40,45,48); m|=hole   # 뚫린 창문 → 어두운 유리
    fg=nd.binary_opening(nd.binary_erosion(m,iterations=2),iterations=1); ix=nd.distance_transform_edt(~fg,return_distances=False,return_indices=True)
    b=io.BytesIO(); Image.fromarray(a[ix[0],ix[1]].astype('uint8')).resize((1280,720),Image.LANCZOS).save(b,'WEBP',quality=78,method=6); D[k]=[1280,720,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()]
json.dump(D,open('art.json','w')); print({k:len(v[2])//1024 for k,v in D.items()})
