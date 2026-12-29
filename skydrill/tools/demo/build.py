# demo.js → sim.html 에 넣기(다시 실행하면 교체)
import os
D = os.path.dirname(os.path.abspath(__file__)); F = D + '/../../sim.html'; s = open(F, encoding='utf-8').read(); js = open(D + '/demo.js', encoding='utf-8').read()
a, b = '/* ---------- 1종 시범 비행:', '/* ---------- 시범 비행 끝 ---------- */\n'
def rp(x, y):
    global s
    assert s.count(x) == 1, (s.count(x), x[:70]); s = s.replace(x, y)
if a in s: i = s.index(a); j = s.index(b) + len(b); s = s[:i] + js + s[j:]
else:
    rp('/* ---------- 이론 시험 (1안', js + '/* ---------- 이론 시험 (1안')
    rp('<button id="btnExam"', '<button id="btnDemo" style="margin-top:12px">🎬 1종 시범 비행 보기</button> <button id="btnExam"')
    rp('<button id="rulesOk" class="pri" disabled>확인 — 비행 준비 시작</button>', '<button id="rulesDemo" disabled>🎬 시범 비행 먼저 보기</button> <button id="rulesOk" class="pri" disabled>확인 — 비행 준비 시작</button>')
    rp("$('rulesChk').checked = false; $('rulesOk').disabled = true;", "$('rulesChk').checked = false; $('rulesOk').disabled = $('rulesDemo').disabled = true;")
    rp("if (cfg.rules !== false) showRules();", "if (cfg.rules !== false && !G.skipRules) showRules(); G.skipRules = false;")
    rp("  } else if (G.phase === 'sar') {\n    SAR.update(dt);", "  } else if (G.phase === 'demo') {\n    DEMO.update(dt);\n  } else if (G.phase === 'sar') {\n    SAR.update(dt);")
    rp("if (G.phase !== 'flight' && G.phase !== 'fpv' && drone) {", "if (G.phase !== 'flight' && G.phase !== 'fpv' && G.phase !== 'demo' && drone) {")
    rp('<div id="coach" class="screen hidden">', '''<div id="demoCnt"></div>
<div id="demoBox" class="hidden"><div class="dbar"><i id="demoBar"></i></div><div class="dh"><span id="demoN"></span><span id="demoC"></span></div><h3 id="demoT"></h3><p id="demoD"></p>
<div class="dbt"><button id="demoPrev">◀ 이전</button><button id="demoGo" class="pri"></button><button id="demoNext">건너뛰기 ▶</button><button id="demoSt" class="pri hidden">직접 해 보기</button><span style="flex:1"></span><button id="demoAuto">자동 진행</button><button id="demoView"></button><button id="demoX">시범 끝내기</button></div></div>
<div id="coach" class="screen hidden">''')
    rp('#exam{z-index:26', '''#demoBox{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(860px,calc(100vw - 24px));z-index:12;background:rgba(12,19,21,.93);border:1px solid var(--line);border-radius:14px;padding:12px 18px 14px;color:var(--ink);word-break:keep-all} #demoBox .dbar{height:3px;background:rgba(255,255,255,.12);margin:-12px -18px 10px;border-radius:14px 14px 0 0;overflow:hidden} #demoBar{display:block;height:100%;width:0;background:var(--cone)}
#demoBox .dh{display:flex;justify-content:space-between;color:var(--dim);font-size:13px} #demoC{color:var(--cone);font-weight:700} #demoT{margin:4px 0;font-size:21px} #demoD{margin:0 0 11px;font-size:16px;line-height:1.6} #demoBox .dbt{display:flex;flex-wrap:wrap;gap:7px} #demoAuto.on{border-color:var(--ok);color:var(--ok)} #demoBox.run #demoD{display:none}
#demoCnt{position:fixed;left:50%;top:9%;transform:translateX(-50%);z-index:12;font-size:54px;font-weight:800;color:#fff;text-shadow:0 2px 14px #000,0 0 3px #000;white-space:pre;pointer-events:none}
#exam{z-index:26''')
    rp('window.SKY = { EXAM,', 'window.SKY = { EXAM, DEMO,')
open(F, 'w', encoding='utf-8').write(s); print('ok')
