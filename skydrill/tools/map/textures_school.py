import textures as tex, json, numpy as np, os
from PIL import Image, ImageDraw
from scipy import ndimage as nd
N=os.environ.get('N20','n20/')
for i in range(1,21): tex.F['n%d'%i]=f'{N}{i}.webp'
tex.Q={
'hwall':('n4',[(1197,150),(1197,690),(1350,765),(1350,0)],(224,448),70,84),
'hdr1':('n4',[(1367,205),(1367,782),(1587,884),(1587,70)],(176,352),0,1.5),
'hdr2':('n4',[(357,160),(357,560),(512,600),(512,265)],(176,352),0,1.5),
'hflr':('n4',[(620,680),(420,935),(1330,935),(1080,680)],(384,320),40,72),
'brk':('n19',[(1262,360),(1262,880),(1475,745),(1475,470)],(320,320),45,104),
'scg':('n15',[(380,625),(380,722),(760,722),(760,616)],(384,128),50,112),
'scw':('n15',[(384,410),(384,608),(796,604),(796,424)],(352,192),0,1.15),
'scr':('n15',[(640,222),(850,368),(1210,392),(1010,262)],(256,224),50,104),
'stg':('n13',[(986,512),(986,790),(1056,776),(1056,528)],(112,288),0,1.5),
}
def cutg(k,box,h):   # 회색 바탕 지우기
    im=tex.op(k).crop(box); a=np.asarray(im).astype(float); e=np.concatenate([a[0],a[:,0],a[:,-1]]); bg=np.median(e,0); d=nd.gaussian_filter(np.abs(a-bg).max(2),.8)<17; lab,n=nd.label(d); q=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]); q.discard(0)
    sz=nd.sum(d,lab,range(1,n+1)) if n else []; q|={i+1 for i,s in enumerate(sz) if s>260}; m=nd.binary_erosion(~np.isin(lab,list(q)),iterations=1); lb,n=nd.label(m); sz=nd.sum(m,lb,range(1,n+1)); m=lb==1+int(np.argmax(sz)); ys,xs=np.where(m); al=nd.gaussian_filter(m.astype(float),.9)
    ix=nd.distance_transform_edt(~m,return_distances=False,return_indices=True); a=a[ix[0],ix[1]]
    im=Image.fromarray(np.dstack([np.clip(a,0,255),al*255]).astype('uint8'),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); return im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
def but():
    im=tex.cut('n2',(232,4,745,1534),704,7,True); a=np.asarray(im).astype(float).copy(); r=a[80:215,:95]; r[...,3]=np.minimum(r[...,3],np.clip((r[...,:3].max(2)-40)*3.2,0,255)); return Image.fromarray(a.astype('uint8'),'RGBA')
tex.G={'gscr':lambda:tex.cut('n9',(30,2,970,1536),704,9),'gbut':but,'gskl':lambda:tex.cut('n11',(140,4,842,1530),704,7,True),'gnek':lambda:tex.cut('n17',(325,2,690,1534),704,8),'gsht':lambda:tex.cut('n20',(165,8,1080,1244),512,12),
'gv1':lambda:cutg('n5',(18,100,366,640),288),'gv2':lambda:cutg('n5',(440,40,785,640),320),'gv3':lambda:cutg('n5',(840,34,1200,640),320),'gv4':lambda:cutg('n5',(1636,24,1975,640),320),'pmk':lambda:cutg('n18',(50,10,1190,1225),320)}
if __name__=='__main__':
    D={}; o=Image.new('RGB',(1900,1500),'#456'); x=y=0
    for k in tex.Q: t=tex.get(k); D[k]=[t.width,t.height,tex.b64(t,72)]; o.paste(t,(x,0)); x+=t.width+8
    x=0
    for k in tex.G: 
        if k=='gv1': x=0; y=1170
        t=tex.G[k](); D[k]=[t.width,t.height,tex.b64(t,78)]; o.paste(t,(x,455+(y and 715)),t); x+=t.width+8
    json.dump(D,open('sch.json','w')); o.save('sch.png'); print({k:(v[0],v[1],len(v[2])//1024) for k,v in D.items()}, sum(len(v[2]) for v in D.values())//1024)
