import os, sys, json
sys.argv=[sys.argv[0],'none']
exec(open('/tmp/claude-0/s/031272210547/scratchpad/video/assemble.py').read().split("which=sys.argv[1]")[0])
N=nframes
env=[fr('env5'+v,0,N('env5'+v)) for v in 'abcd']
clips=[('title',card('c_title',4)),('home',fr('home5',0,N('home5'))),
 ('s1',card('c5_sec1',2.5)),('setup',fr('setup5',0,N('setup5'))),('mode',fr('mode5',0,N('mode5'))),
 ('s2',card('c5_sec2',2.5)),('pre',fr('pre5',0,N('pre5'))),
 ('s3',card('c5_sec3',2.5)),('flight',fr('flight5',0,N('flight5'))),
 ('s4',card('c5_sec4',2.5)),('em',fr('em5',0,N('em5'))),
 ('s5',card('c5_sec5',2.5)),('debrief',fr('debrief5',0,N('debrief5'))),
 ('s6',card('c5_sec6',2.5))]+[('env'+str(i),e) for i,e in enumerate(env)]+[('merit',card('c5_merit',6.5)),('end',card('c_end',5))]
t=0; tl={}
for k,c in clips: tl[k]=round(t/30,2); t+=len(c)
json.dump(tl,open('timeline5.json','w'),ensure_ascii=False); print(tl, round(t/30,1))
if os.environ.get('BUILD'): build('SKYDRILL_소개영상_5분', [c for k,c in clips])
