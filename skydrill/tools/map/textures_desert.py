import textures as tex,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
I='/tmp/claude-0/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/images/'
tex.F.update({'d13':I+'13.webp'})
tex.Q={'crk':('d13',[(1225,70),(1225,205),(1425,195),(1425,45)],(384,320),52,150),
'cfg':('d13',[(0,625),(0,725),(175,690),(200,625)],(320,256),50,140),
'csd':('d13',[(842,512),(790,566),(945,604),(950,532)],(384,384),50,165)}
def seam(t,f=48):
    a=np.asarray(t).astype(float)
    for ax in (0,1):
        n=a.shape[ax]; b=np.roll(a,n//2,ax); w=np.clip(np.abs(np.arange(n)-n/2)/f,0,1); w=w[:,None,None] if ax==0 else w[None,:,None]; a=b*w+a*(1-w)
    return Image.fromarray(a.astype('uint8'))
if __name__=='__main__':
    D={}; o=Image.new('RGB',(800,800),'#456')
    for i,k in enumerate(tex.Q):
        t=seam(tex.get(k)); D[k]=[t.width,t.height,tex.b64(t,74)]; o.paste(t,((i%2)*400,(i//2)*400))
    json.dump(D,open('des.json','w')); o.save('des.png'); print({k:len(v[2])//1024 for k,v in D.items()})
