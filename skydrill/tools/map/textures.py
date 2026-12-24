import numpy as np, io, base64, json
from PIL import Image, ImageFilter, ImageDraw
from scipy import ndimage as nd
from files import F
I='/tmp/claude-0/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/images/'
op=lambda f: Image.open(F[f] if f in F else I+f'{f}.webp').convert('RGB')
# 이름: 파일, 네 모서리(TL,BL,BR,TR), 크기, 고르게(흐림 반경), 목표 밝기
Q={
'port1':(25,[(62,18),(45,447),(236,462),(246,104)],(176,256),0,1.9),
'port2':(25,[(1444,0),(1424,468),(1604,440),(1624,0)],(176,256),0,1.9),
'carpet':(25,[(792,592),(560,935),(1120,935),(885,592)],(224,640),60,95),
'wall':(25,[(296,60),(296,585),(468,545),(468,130)],(256,512),40,92),
'wain':(25,[(0,690),(0,935),(545,650),(545,580)],(384,192),40,80),
'ceil':(25,[(690,0),(720,118),(960,118),(985,0)],(256,128),40,88),
'bark':(18,[(1000,250),(930,560),(1290,430),(1330,240)],(320,320),50,96),
'inlog':(18,[(300,640),(440,740),(800,640),(700,560)],(256,256),40,88),
'conc':(22,[(880,250),(880,700),(1400,640),(1400,300)],(320,256),60,125),
'rust':(31,[(385,350),(385,610),(645,715),(650,400)],(256,256),50,120),
'busside':(26,[(330,370),(330,640),(850,700),(850,410)],(384,192),60,112),
'steel':(21,[(565,560),(565,810),(615,810),(615,560)],(96,320),40,95),
'plaster':(10,[(22,262),(22,455),(152,500),(152,320)],(192,224),40,135),
'door':(10,[(185,350),(180,570),(285,580),(290,375)],(192,288),0,1.9),
'stone':(10,[(0,730),(0,890),(300,838),(300,695)],(320,176),40,100),
'road':(10,[(840,660),(600,930),(1290,930),(1060,660)],(320,320),40,92),
'plank':(32,[(505,250),(505,485),(620,485),(620,300)],(160,256),40,88),
'roof':(32,[(560,130),(760,290),(1100,330),(900,170)],(256,192),40,92),
}
def get(k):
    f,q,sz,bl,tg=Q[k]; im=op(f).transform(sz,Image.QUAD,[c for p in q for c in p],Image.BICUBIC); a=np.asarray(im).astype(float)
    if k=='wall':   # 촛대 지우기: 오른쪽 벽지로 덮는다
        s=a[120:350,176:246]; m=np.zeros(a.shape[:2]); m[128:342,0:172]=1; m=nd.gaussian_filter(m,5)[...,None]; w=np.concatenate([s[:,::-1],s,s[:,::-1]],1)[:,-176:]; b=a.copy(); b[120:350,0:176]=w; a=a*(1-m)+b*m
    if bl:
        L=a.mean(2); lo=nd.gaussian_filter(L,bl,mode='reflect')+6; a=a*(tg/lo)[...,None]
    else: a=a*tg
    return Image.fromarray(np.clip(a,0,255).astype('uint8')).filter(ImageFilter.UnsharpMask(1.2,60,2))
def cut(f,box,h,thr,smoke=False):
    a=np.asarray(op(f).crop(box)).astype(float); L=nd.gaussian_filter(a.max(2),1.2); bg=L<thr; lab,n=nd.label(bg); e=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]); e.discard(0); m=~np.isin(lab,list(e)); m=nd.binary_opening(m,iterations=1); lb,n=nd.label(m); 
    if n: sz=nd.sum(m,lb,range(1,n+1)); m=lb==1+int(np.argmax(sz))
    al=nd.gaussian_filter(m.astype(float),1.5)
    if smoke: y=np.linspace(0,1,a.shape[0])[:,None]; lum=np.clip((L-6)/46,0,1); t=np.clip((y-.60)/.2,0,1); al=al*(1-t)+lum*t*np.clip((1-y)/.05,0,1)
    g=np.clip(a/255,0,1)**.78*255*1.12
    im=Image.fromarray(np.dstack([np.clip(g,0,255),al*255]).astype('uint8'),'RGBA'); return im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
G={'gwom':lambda:cut(30,(215,8,810,1510),768,9),'greap':lambda:cut(33,(140,4,880,1530),768,7,True)}
def b64(im,q): b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
if __name__=='__main__':
    D={}; o=Image.new('RGB',(1680,1300),'#456'); d=ImageDraw.Draw(o)
    for i,k in enumerate(Q):
        t=get(k); D[k]=b64(t,72); t.thumbnail((200,250)); x,y=(i%6)*210,(i//6)*270; o.paste(t,(x,y+12)); d.text((x,y),f'{k} {len(D[k])//1024}K',fill='white')
    for i,k in enumerate(G):
        t=G[k](); D[k]=b64(t,80); D[k+'_wh']=t.width/t.height; o.paste(t,(1270,i*640-20),t.resize(t.size)); print(k,t.size,len(D[k])//1024)
    json.dump(D,open('tex.json','w')); o.save('sheet.png'); print(sum(len(str(v)) for v in D.values())//1024,'KB')
