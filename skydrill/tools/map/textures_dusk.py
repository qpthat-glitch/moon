import textures as tex,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
tex.F.update({'n34':'/tmp/claude-0/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/images/34.webp'})
tex.Q={'dirt':('n34',[(812,560),(700,935),(1240,935),(985,560)],(384,384),46,104),
'side2':('n34',[(1500,225),(1500,300),(1592,280),(1592,190)],(256,224),40,120),
'tin':('n34',[(1500,205),(1560,250),(1672,170),(1640,95)],(256,224),46,104),
'boxr':('n34',[(448,255),(444,365),(528,368),(530,258)],(256,256),40,96),
'cabr':('n34',[(560,345),(560,410),(610,412),(612,345)],(192,192),40,112)}
def seam(t,f=48):   # 위아래 이음새 없애기
    a=np.asarray(t).astype(float); h=a.shape[0]; b=np.roll(a,h//2,0); w=np.abs(np.arange(h)-h/2)/f; w=np.clip(w,0,1)[:,None,None]; return Image.fromarray((b*w+a*(1-w)).astype('uint8'))
D={}; o=Image.new('RGB',(1200,800),'#456')
for i,k in enumerate(tex.Q):
    t=tex.get(k); t=seam(t) if k=='dirt' else t; D[k]=[t.width,t.height,tex.b64(t,72)]; o.paste(t,((i%3)*400,(i//3)*400))
json.dump(D,open('du.json','w')); o.save('du.png'); print({k:len(v[2])//1024 for k,v in D.items()})
