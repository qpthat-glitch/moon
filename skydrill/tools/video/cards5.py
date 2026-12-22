exec(open('/tmp/claude-0/s/031272210547/scratchpad/video/cards.py').read().split("card('c_human'")[0])
def bullets(name, title, items, sub=None):
    im=bg(); d=ImageDraw.Draw(im)
    center(d,130,title,F(900,50),(255,255,255))
    if sub: center(d,200,sub,F(500,26),(170,190,205))
    y=270
    for t in items:
        f=F(700,32); w=d.textlength(t,font=f)+40; x=(W-760)/2
        d.rounded_rectangle((x,y-6,x+760,y+52),radius=12,fill=(16,30,42)); d.rectangle((x,y-6,x+6,y+52),fill=OR)
        d.text((x+28,y+2),t,font=f,fill=(230,238,245)); y+=76
    im.save(D+'cards/'+name+'.png')
card('c5_q1',[(260,'무인멀티콥터 1종 실기,',700,46,(225,232,240)),(330,'충분히 연습하고 계십니까?',900,62,(255,255,255))])
bullets('c5_q2','실기 훈련의 현실',['바람·날씨가 허락하는 날에만 비행','기체·배터리 비용과 파손 위험','교관 한 명이 여러 교육생을 동시에 지도','"어디서 왜 감점됐는지" 다시 보기 어려움'])
card('c5_ans',[(250,'실제 절차 그대로,',700,46,(225,232,240)),(320,'언제든 반복할 수 있는 실기 훈련',900,58,(255,255,255)),(420,'SKYDRILL',900,40,OR)])
for n,(t,sub) in enumerate([('훈련 설정','교육생 · 조종기 · 기체 · 훈련장 · 바람'),('비행 전 절차','실제 훈련장 순서 그대로, 직접 손으로 점검합니다'),('1종 실기 코스 비행','시동부터 정상접근까지 21단계 · 단계마다 즉시 채점'),('교관 돌발상황','실제 비행에서 만들기 어려운 상황을 안전하게'),('자동 채점 · AI 분석','평가 점검표 100점 감점제 · 정답 고스트 리플레이'),('다양한 훈련 환경','배경 · 시간대 · 날씨 · 바람')]):
    im=bg(); d=ImageDraw.Draw(im)
    center(d,215,'%02d'%(n+1),F(900,90),OR); center(d,335,t,F(900,64),(255,255,255)); center(d,430,sub,F(500,28),(170,190,205))
    im.save(D+'cards/c5_sec%d.png'%(n+1))
bullets('c5_merit','SKYDRILL 도입 효과',['실제 평가 점검표 · 구호 그대로 채점','교육생별 비행 기록 · 교관이 나중에 리플레이','실제 조종기(USB) 연결 · 음성 구호 인식','웹 브라우저로 바로 실행 · 오프라인(CD)판 준비 중'])
print('ok')
