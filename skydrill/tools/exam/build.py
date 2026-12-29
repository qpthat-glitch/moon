# 문제은행(questions.txt) 검사 → sim.html 의 이론 시험 모듈 교체.  형식: 문제|정답|오답|오답|오답|해설  (과목은 #법규 #기상 #비행이론 #운용)
import json, os, collections
D = os.path.dirname(os.path.abspath(__file__)); F = D + '/../../sim.html'
sub, Q, c = None, [], collections.Counter()
for n, l in enumerate(open(D + '/questions.txt', encoding='utf-8'), 1):
    l = l.strip()
    if not l: continue
    if l[0] == '#': sub = l[1:]; continue
    p = l.split('|'); assert len(p) == 6 and len(set(p[1:5])) == 4, f'{n}번째 줄 형식 오류: {l}'
    Q.append([sub] + p); c[sub] += 1
for k, m in {'법규': 35, '기상': 30, '비행이론': 30, '운용': 30}.items(): assert c[k] >= m, f'{k} 문제가 {m}개보다 적음'
js = open(D + '/exam.js', encoding='utf-8').read().replace('/*QBANK*/[]/*END*/', json.dumps(Q, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
s = open(F, encoding='utf-8').read(); a, b = '/* ---------- 이론 시험 (1안', '/* ---------- 이론 시험 끝 ---------- */\n'
if a in s: i = s.index(a); j = s.index(b) + len(b); s = s[:i] + js + s[j:]
else:
    m = "addEventListener('keydown', e => {"; assert m in s; i = s.index(m); s = s[:i] + js + s[i:]
    q = '<button id="btnReplays" style="margin-top:12px">'; assert s.count(q) == 1; s = s.replace(q, '<button id="btnExam" style="margin-top:12px">📝 이론 시험 (1안~10안)</button> ' + q)
    q = '<div id="coach" class="screen hidden">'; assert s.count(q) == 1; s = s.replace(q, '<div id="exam" class="screen hidden"><div class="wiz" id="examB"></div></div>\n' + q)
    q = '#coach .wiz{'; assert s.count(q) == 1; s = s.replace(q, '''#exam{z-index:26;background:#0f181b;backdrop-filter:none} #exam .wiz{width:min(860px,100%);padding:22px 24px} #exam .ok{color:var(--ok)} #exam .no{color:var(--bad)}
.exG{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin:14px 0} .exG button{display:flex;flex-direction:column;gap:5px;padding:14px;align-items:center} .exG b{font-size:20px} .exG span{font-size:12.5px;color:var(--dim)}
.exH{display:flex;justify-content:space-between;align-items:center;color:var(--dim)} .exH b{color:var(--cone);font-size:18px} #exT{font:700 20px var(--mono);color:var(--ink)} .exQ{font-size:20px;font-weight:700;line-height:1.5;margin:16px 0;word-break:keep-all}
.exO{display:grid;gap:9px} .exO button{text-align:left;padding:13px 14px;font-size:16px;line-height:1.45;white-space:normal;word-break:keep-all} .exO i{font-style:normal;color:var(--cone);font-weight:700;margin-right:10px} .exO .on{border-color:var(--cone);background:rgba(255,154,31,.22)}
.exN{display:flex;flex-wrap:wrap;gap:5px;margin:16px 0} .exN button{width:32px;padding:5px 0;font-size:12.5px} .exN .done{background:rgba(67,209,122,.25)} .exN .cur{outline:2px solid var(--cone)} .exF{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px} .exA{padding:10px 12px;border:1px solid var(--warn);border-radius:10px;margin:8px 0}
.exS{font-size:34px;font-weight:800;margin:8px 0} .exU div{display:grid;grid-template-columns:80px 1fr 44px;gap:10px;align-items:center;margin:6px 0} .exU i{height:9px;border-radius:5px;background:rgba(255,255,255,.12);overflow:hidden} .exU u{display:block;height:100%;background:var(--ok)}
.exR{border-left:3px solid var(--ok);padding:9px 12px;margin:10px 0;background:rgba(255,255,255,.04);line-height:1.6;word-break:keep-all} .exR.exb{border-color:var(--bad)}
''' + q)
open(F, 'w', encoding='utf-8').write(s); print('문제', len(Q), dict(c))
