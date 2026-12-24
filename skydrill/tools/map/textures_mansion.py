import textures as tex,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
I='/tmp/claude-0/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/images/'
tex.F.update({f'm{i}':I+f'{i}.webp' for i in range(30,36)})
tex.Q={'gst':('m35',[(462,835),(462,1075),(552,1077),(552,835)],(160,384),50,112),
'slate':('m35',[(455,175),(345,340),(500,322),(506,150)],(224,224),40,100),
'cob':('m30',[(560,745),(420,900),(1080,900),(1000,745)],(384,320),60,100),
'iron':('m31',[(868,450),(866,690),(904,690),(904,440)],(64,256),40,88)}
D={}; o=Image.new('RGB',(1500,900),'#456')
for i,k in enumerate(tex.Q):
    t=tex.get(k); D[k]=[t.width,t.height,tex.b64(t,72)]; o.paste(t,((i%3)*400,(i//3)*365))
# 담쟁이: 붉은 잎만 분리 → 한 장에 모음 (왼쪽 두 덩어리, 오른쪽 긴 덩굴)
def leaf(f,box,size,th=16):
    a=np.asarray(tex.op(f).crop(box)).astype(float); s=nd.gaussian_filter(a,(.8,.8,0)); r,g,b=s[...,0],s[...,1],s[...,2]
    m=((r-g)>th)|(((g-b)>30)&((g-r)>-8)); m=nd.binary_closing(m,iterations=2); m=nd.binary_opening(m,iterations=1); lb,n=nd.label(m); z=nd.sum(m,lb,range(1,n+1)); m=np.isin(lb,[i+1 for i,v in enumerate(z) if v>90])
    ind=nd.distance_transform_edt(~nd.binary_erosion(m,iterations=2),return_distances=False,return_indices=True); a=a[ind[0],ind[1]]
    im=Image.fromarray(np.dstack([a,nd.gaussian_filter(m.astype(float),.7)*255]).astype('uint8'),'RGBA'); return im.resize(size,Image.LANCZOS)
A=Image.new('RGBA',(512,512)); A.paste(leaf('m33',(640,130,940,430),(300,256)),(0,0)); A.paste(leaf('m32',(98,585,268,835),(174,256),26),(60,256)); A.paste(leaf('m35',(228,640,400,1360),(206,512),20),(303,0))
D['ivy']=[512,512,tex.b64(A,80)]; o.paste(A,(860,370),A)
M=tex.op('m30').crop((913,8,1063,146)).resize((320,320),Image.LANCZOS).convert('RGBA'); yy,xx=np.mgrid[:320,:320]; d=np.hypot(xx-159.5,yy-159.5); M.putalpha(Image.fromarray((np.clip((153-d)/3,0,1)*255).astype('uint8'))); D['moon']=[320,320,tex.b64(M,80)]; o.paste(M,(480,560),M)
json.dump(D,open('man.json','w')); o.save('man.png'); print({k:len(v[2])//1024 for k,v in D.items()})
