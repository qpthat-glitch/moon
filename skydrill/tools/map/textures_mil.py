import textures as tex,json
from PIL import Image
R='/root/.claude/projects/-home-user-moon/892e2ed5-351b-5b98-996c-4c5cbc408314/tool-results/image-'
tex.F.update({35:R+'ebc0cb6ba2b8bae27fd4d78846f7abc21b40dc71804fdb0379d8b9db9d2cd1d1.webp',36:R+'0786773a2fc1d0c657e265c0da85cc11e9245b64a6bb862eef5d0aca936e6a12.webp',37:R+'e9e3950f8ff38fefa2bedf9cf2e91f480d8c1955b79a6130a2aeb451fdbc7f54.webp'})
tex.Q={'heli':(35,[(1190,415),(1195,545),(1440,445),(1440,392)],(320,144),40,86),
'plane':(36,[(845,335),(845,590),(1045,650),(1045,420)],(256,256),50,120),
'camo':(37,[(690,232),(670,300),(1030,326),(1030,262)],(320,176),50,88),
'canv':(37,[(612,452),(612,562),(735,562),(735,452)],(176,160),40,84),
'bags':(37,[(94,650),(96,800),(408,850),(410,652)],(352,176),60,112),
'tan':(34,[(525,410),(505,480),(720,495),(790,420)],(256,128),40,140)}
D={}; o=Image.new('RGB',(1100,520),'#456')
for i,k in enumerate(tex.Q):
    t=tex.get(k); D[k]=[t.width,t.height,tex.b64(t,72)]; o.paste(t,((i%3)*365,(i//3)*265))
json.dump(D,open('mil.json','w')); o.save('mil.png'); print(sum(len(v[2]) for v in D.values())//1024,'KB')
