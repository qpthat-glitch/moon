import sys, numpy as np
from PIL import Image
d=sys.argv[1]; import os
n=len(os.listdir('frames/'+d)); prev=None; out=[]
for i in range(0,n):
  im=np.asarray(Image.open('frames/%s/%05d.jpg'%(d,i)).convert('L').crop((300,560,980,650)),dtype=np.int16)
  if prev is not None:
    v=np.abs(im-prev).mean()
    if v>9: out.append((i,round(float(v),1)))
  prev=im
# 연속 구간 시작만
last=-10; 
for i,v in out:
  if i-last>3: print(i,v)
  last=i
