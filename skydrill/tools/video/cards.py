from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math
D='/tmp/claude-0/s/031272210547/scratchpad/video/'
F=lambda w,s: ImageFont.truetype(D+'font/kr%d.ttf'%w, s)
W,H=1280,720
OR=(255,138,31)
def bg():
    im=Image.new('RGB',(W,H),(6,10,15)); d=ImageDraw.Draw(im)
    for r in range(700,0,-6):
        c=int(6+22*(1-r/700)); d.ellipse((W/2-r*1.4,H/2-r,W/2+r*1.4,H/2+r),fill=(c//2,c,int(c*1.35)))
    # 격자
    g=Image.new('RGBA',(W,H),(0,0,0,0)); gd=ImageDraw.Draw(g)
    for x in range(0,W,40): gd.line((x,0,x,H),fill=(120,170,210,14))
    for y in range(0,H,40): gd.line((0,y,W,y),fill=(120,170,210,14))
    im.paste(g,(0,0),g); return im
def center(d,y,t,f,fill):
    b=d.textbbox((0,0),t,font=f); d.text(((W-(b[2]-b[0]))/2-b[0],y),t,font=f,fill=fill)
def card(name, lines):
    im=bg(); d=ImageDraw.Draw(im)
    for (y,t,w,s,c) in lines: center(d,y,t,F(w,s),c)
    im.save(D+'cards/'+name+'.png')
card('c_human',[(270,'그 드론을 날리는 것은',700,46,(225,232,240)),(340,'결국, 사람입니다',900,64,(255,255,255))])
im=bg(); d=ImageDraw.Draw(im)
t='SKYDRILL'; f=F(900,124); b=d.textbbox((0,0),t,font=f,); x=(W-(b[2]-b[0]))/2-b[0]
d.text((x,220),'SKY',font=f,fill=(255,255,255)); xs=x+d.textlength('SKY',font=f); d.text((xs,220),'DRILL',font=f,fill=OR)
d.rectangle((W/2-60,400,W/2+60,404),fill=OR)
center(d,430,'무인멀티콥터 1종 실기 훈련 시뮬레이터',F(700,36),(235,240,245))
center(d,490,'비행 전 점검부터 코스 비행 · 자동 채점 · AI 분석까지',F(500,26),(160,180,195))
im.save(D+'cards/c_title.png')
for n,(no,t,sub) in enumerate([('01','비행 전 절차','실제 훈련장 순서 그대로, 직접 손으로 점검합니다'),('02','1종 실기 코스 비행','이륙 · 공중정지 · 삼각 · 원주 · 비상 · 정상접근'),('03','자동 채점 · AI 분석','평가 점검표 100점 감점제 · 정답 고스트 리플레이')]):
    im=bg(); d=ImageDraw.Draw(im)
    center(d,215,no,F(900,90),OR); center(d,335,t,F(900,64),(255,255,255)); center(d,430,sub,F(500,28),(170,190,205))
    im.save(D+'cards/c_sec%d.png'%(n+1))
im=bg(); d=ImageDraw.Draw(im)
f=F(900,96); b=d.textbbox((0,0),'SKYDRILL',font=f); x=(W-(b[2]-b[0]))/2-b[0]
d.text((x,190),'SKY',font=f,fill=(255,255,255)); d.text((x+d.textlength('SKY',font=f),190),'DRILL',font=f,fill=OR)
center(d,340,'실기 합격까지, 실전처럼',F(900,48),(255,255,255))
center(d,430,'7군단 드론교육센터',F(700,30),(200,214,224))
center(d,480,'도입 문의  ·  ____________',F(500,24),(140,160,175))
im.save(D+'cards/c_end.png')
print('ok')
