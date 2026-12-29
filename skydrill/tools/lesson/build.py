# lesson.js → sim.html 에 넣기(다시 실행하면 교체)
import os
D = os.path.dirname(os.path.abspath(__file__)); F = D + '/../../sim.html'; s = open(F, encoding='utf-8').read(); js = open(D + '/lesson.js', encoding='utf-8').read()
a, b = '/* ---------- FPV 교육:', '/* ---------- FPV 교육 끝 ---------- */\n'
def rp(x, y):
    global s
    assert s.count(x) == 1, (s.count(x), x[:70]); s = s.replace(x, y)
if a in s: i = s.index(a); j = s.index(b) + len(b); s = s[:i] + js + s[j:]
else:
    rp('/* ---------- 이론 시험 (1안', js + '/* ---------- 이론 시험 (1안')
    rp('<button id="btnExam"', '<button id="btnFeat" style="margin-top:12px">🥽 FPV 특성 교육</button> <button id="btnBuild" style="margin-top:12px">🔧 FPV 제작 교육</button> <button id="btnExam"')
    rp("if (FPV._shopOn) { clock.getDelta(); return; }", "if (FPV._shopOn || LES.on) { clock.getDelta(); return; }")
    rp('<div id="demoCnt"></div>', '''<div id="les" class="hidden"><div class="lh"><button id="lesFeat">🥽 특성 교육</button><button id="lesBuild">🔧 제작 교육</button><button id="lesQz">순서 맞히기</button><span style="flex:1"></span><button id="lesX">닫기</button></div>
<nav id="lesN"></nav><div class="lc"><canvas id="lesCv"></canvas><div class="lz"><button id="lesOut" aria-label="축소">−</button><button id="lesIn" aria-label="확대">+</button><span>드래그 회전 · 휠 확대</span></div></div><div class="lt"><div id="lesT"></div><div class="lb"><button id="lesP">◀ 이전</button><button id="lesNx" class="pri">다음 ▶</button></div></div></div>
<div id="demoCnt"></div>''')
    rp('#demoBox{position:fixed', '''#les{position:fixed;inset:0;z-index:70;background:#11181b;display:grid;grid-template:56px 1fr/210px 1fr 400px;color:var(--ink);word-break:keep-all} #les.hidden{display:none} #les .lh{grid-column:1/-1;display:flex;gap:8px;align-items:center;padding:0 14px;border-bottom:1px solid var(--line)} #les .lh .on{border-color:var(--cone);color:var(--cone)}
#lesN{overflow:auto;padding:10px;border-right:1px solid var(--line)} #lesN button{display:block;width:100%;text-align:left;margin:0 0 5px;padding:8px 10px;font-size:13px;white-space:normal;line-height:1.35} #lesN .cur{border-color:var(--cone);background:rgba(255,154,31,.18)} #lesN .done{color:var(--ok)} #les .lc{position:relative;min-width:0;min-height:0} #lesCv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none} #les .lz{position:absolute;left:12px;bottom:12px;display:flex;gap:6px;align-items:center;color:var(--dim);font-size:12.5px} #les .lz button{width:38px;font-size:18px;padding:5px 0}
#les .lt{display:flex;flex-direction:column;min-height:0;border-left:1px solid var(--line)} #lesT{flex:1;overflow:auto;padding:18px 20px;font-size:16px;line-height:1.65} #lesT small{color:var(--cone);font-weight:700} #lesT h2{margin:4px 0 12px;font-size:23px;line-height:1.35} #lesT ol,#lesT ul{padding-left:22px;margin:0 0 14px} #lesT li{margin:0 0 9px} #lesT .lp{color:var(--dim);font-size:14px;margin:0 0 12px} #lesT .lw{border-left:3px solid var(--warn);background:rgba(255,197,49,.1);padding:10px 12px;margin:0} .lq{display:grid;gap:9px} .lq button{padding:14px;font-size:16px;text-align:left} #les .lb{display:flex;gap:8px;padding:12px 16px;border-top:1px solid var(--line)} #les .lb button{flex:1;padding:12px}
@media(max-width:900px){#les{grid-template:52px 42vh 1fr/1fr} #lesN{display:none} #les .lt{border-left:0}}
#demoBox{position:fixed''')
    rp('window.SKY = { EXAM,', 'window.SKY = { LES, EXAM,')
open(F, 'w', encoding='utf-8').write(s); print('ok')
