# 장면 프레임 + 카드 → 하나의 프레임 시퀀스(페이드 포함) → ffmpeg로 MP4
import os, sys, shutil, subprocess
from PIL import Image
D='/tmp/claude-0/s/031272210547/scratchpad/video/'
def fr(scene, a, b, step=1): return [D+'frames/%s/%05d.jpg'%(scene,i) for i in range(a, b, step)]
def nframes(scene): return len(os.listdir(D+'frames/'+scene))
def card(name, sec): return [('card', D+'cards/%s.png'%name)]*int(sec*30)
def build(name, clips, fade=8):
    out=D+'out_'+name+'/'; shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
    seq=[]  # (path or ('card',p))
    k=0; cache={}
    def load(x):
        p = x[1] if isinstance(x, tuple) else x
        if p not in cache:
            im=Image.open(p).convert('RGB')
            if im.size!=(1280,720): im=im.resize((1280,720))
            cache.clear(); cache[p]=im
        return cache[p]
    frames=[]
    for ci, clip in enumerate(clips):
        frames.append(clip)
    n=0
    def save(im):
        nonlocal n; im.save(out+'%05d.jpg'%n, quality=92); n+=1
    for ci, clip in enumerate(frames):
        L=len(clip)
        for j, x in enumerate(clip):
            im=load(x).copy()
            # 클립 시작/끝 페이드(검정)
            if j < fade: im=Image.blend(Image.new('RGB',im.size,(0,0,0)), im, (j+1)/fade)
            elif j >= L-fade: im=Image.blend(Image.new('RGB',im.size,(0,0,0)), im, (L-j)/fade)
            save(im)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',out+'%05d.jpg','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-shortest',
        '-vf','scale=1920:1080:flags=lanczos','-c:v','libx264','-preset','slow','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',D+name+'.mp4'],check=True)
    print(name, n, 'frames', round(n/30,1), 's')
which=sys.argv[1]
if which=='main':
    build('SKYDRILL_promo_main', [
        card('c_human',4), card('c_title',4), card('c_sec1',2.5),
        fr('pre',0,457), fr('close',0,660), fr('pre',1185,1234), fr('pre2',0,nframes('pre2')),
        card('c_sec2',2.5), fr('close',660,nframes('close')), fr('flight',0,nframes('flight')),
        card('c_sec3',2.5), fr('debrief',0,869), fr('coach',0,200),
        card('c_end',5)])
else:
    fl=nframes('flight')
    build('SKYDRILL_promo_60s', [
        card('c_title',2.5), fr('pre',30,90), fr('close',138,229), fr('close',420,590,2), fr('pre2',150,nframes('pre2'),2),
        fr('close',700,880), fr('flight',150,fl,3),
        fr('debrief',0,540,2), fr('coach',0,90), card('c_end',3)], fade=6)
