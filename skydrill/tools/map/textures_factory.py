import textures as tex,json,numpy as np
from PIL import Image
def seam(t,f):   # 좌우 이음새만 없애기
    a=np.asarray(t).astype(float); n=a.shape[1]; b=np.roll(a,n//2,1); w=np.clip(np.abs(np.arange(n)-n/2)/f,0,1)[None,:,None]; return Image.fromarray((b*w+a*(1-w)).astype('uint8'))
I='/tmp/claude-0/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/images/'
tex.F.update({'f14':I+'14.webp'})
tex.Q={'cnr':('f14',[(180,537),(178,607),(294,586),(293,517)],(320,256),46,120),
'cnb':('f14',[(1188,385),(1188,442),(1325,482),(1327,416)],(320,256),46,116)}
if __name__=='__main__':
    D={}; o=Image.new('RGB',(1200,300),'#456')
    for i,k in enumerate(tex.Q):
        t=seam(tex.get(k),30); D[k]=[t.width,t.height,tex.b64(t,76)]; o.paste(t,(i*400,0))
    json.dump(D,open('fac.json','w')); o.save('fac.png'); print({k:len(v[2])//1024 for k,v in D.items()})
