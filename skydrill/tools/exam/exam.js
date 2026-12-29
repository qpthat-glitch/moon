/* ---------- 이론 시험 (1안~10안 · 안마다 25문제) — 문제는 tools/exam/questions.txt 에서 고치고 build.py 실행 ---------- */
const EXAM = {
  Q: /*QBANK*/[]/*END*/, N: 10, MIN: 25, PASS: 70, SUB: [['법규', 7], ['기상', 6], ['비행이론', 6], ['운용', 6]],
  rng(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; },
  shuf(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; },
  // 1~5안에 문제은행 전체가 한 번씩, 6~10안은 다시 섞은 조합 → 한 안 안에서는 겹치지 않음
  set(n) {
    const half = n <= 5 ? 0 : 1, k = (n - 1) % 5, out = [];
    this.SUB.forEach(([s, c], si) => { const L = this.shuf(this.Q.filter(q => q[0] === s), this.rng(901 + half * 77 + si)); for (let i = 0; i < c; i++) out.push(L[(k * c + i) % L.length]); });
    return out.map((q, i) => { const o = this.shuf([1, 2, 3, 4], this.rng(n * 1000 + i * 31 + 7)); return { sub: q[0], q: q[1], opt: o.map(x => q[x + 1]), a: o.indexOf(1), why: q[6] }; });
  },
  who() { return ($('inName').value || cfg.name || '').trim() || '이름 없음'; },
  esc: t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  recs() { return store.get('exam', []) || []; },
  open() { $('exam').classList.remove('hidden'); this.home(); },
  close() { this.stop(); $('exam').classList.add('hidden'); },
  stop() { clearInterval(this.tm); this.tm = 0; this.S = null; },
  home() {
    this.stop(); const w = this.who(), R = this.recs().filter(r => r.who === w);
    $('examB').innerHTML = `<h2>📝 이론 시험</h2><p class="d"><b>${this.esc(w)}</b> · 안마다 25문제 · ${this.MIN}분 · ${this.PASS}점 이상 합격 (한 문제 4점)</p>
      <div class="exG">${Array.from({ length: this.N }, (_, i) => { const L = R.filter(r => r.n === i + 1), b = L.length ? Math.max(...L.map(r => r.s)) : null; return `<button data-n="${i + 1}"><b>${i + 1}안</b><span class="${b == null ? '' : b >= this.PASS ? 'ok' : 'no'}">${b == null ? '아직 안 봄' : `최고 ${b}점 · ${L.length}회`}</span></button>`; }).join('')}</div>
      <p class="d" style="font-size:12.5px">공개 자료의 출제 범위를 바탕으로 직접 만든 임시 연습 문제입니다. 실제 기출문제가 아니며, 법규는 바뀔 수 있으니 최신 법령을 확인하십시오.</p><button id="exX">닫기</button>`;
    $('examB').querySelectorAll('[data-n]').forEach(b => b.onclick = () => this.start(+b.dataset.n)); $('exX').onclick = () => this.close();
  },
  start(n) { this.stop(); this.S = { n, L: this.set(n), ans: Array(25).fill(-1), i: 0, end: Date.now() + this.MIN * 60000, t0: Date.now() }; this.tm = setInterval(() => this.tick(), 500); this.draw(); },
  tick() { const S = this.S; if (!S) return; const r = Math.max(0, Math.ceil((S.end - Date.now()) / 1000)), e = $('exT'); if (e) { e.textContent = `${(r / 60) | 0}:${String(r % 60).padStart(2, '0')}`; e.classList.toggle('no', r < 180); } if (!r) this.finish(true); },
  draw() {
    const S = this.S, q = S.L[S.i], left = S.ans.filter(a => a < 0).length;
    $('examB').innerHTML = `<div class="exH"><b>${S.n}안</b><span>${q.sub}</span><span id="exT"></span></div><div class="exQ">${S.i + 1}. ${this.esc(q.q)}</div>
      <div class="exO">${q.opt.map((o, i) => `<button data-o="${i}" class="${S.ans[S.i] === i ? 'on' : ''}"><i>${i + 1}</i>${this.esc(o)}</button>`).join('')}</div>
      <div class="exN">${S.ans.map((a, i) => `<button data-i="${i}" class="${i === S.i ? 'cur' : ''} ${a >= 0 ? 'done' : ''}">${i + 1}</button>`).join('')}</div>
      <div id="exAsk"></div><div class="exF"><button id="exP" ${S.i ? '' : 'disabled'}>◀ 이전</button><button id="exNx" ${S.i < 24 ? '' : 'disabled'}>다음 ▶</button><span style="flex:1"></span><button id="exQuit">그만두기</button><button class="pri" id="exEnd">제출${left ? ` (안 푼 문제 ${left})` : ''}</button></div>
      <p class="d" style="font-size:12px;margin-top:8px">키보드: 1~4 답 고르기 · ← → 문제 이동</p>`;
    const B = $('examB'); B.querySelectorAll('[data-o]').forEach(b => b.onclick = () => this.pick(+b.dataset.o)); B.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { S.i = +b.dataset.i; this.draw(); });
    $('exP').onclick = () => this.go(-1); $('exNx').onclick = () => this.go(1); $('exQuit').onclick = () => this.ask('시험을 그만둘까요? 점수는 저장되지 않습니다.', () => this.home());
    $('exEnd').onclick = () => left ? this.ask(`안 푼 문제가 ${left}개 있습니다. 제출할까요?`, () => this.finish()) : this.finish(); this.tick();
  },
  ask(t, fn) { $('exAsk').innerHTML = `<div class="exA">${t} <button class="pri" id="exY">예</button> <button id="exNo">아니요</button></div>`; $('exY').onclick = fn; $('exNo').onclick = () => $('exAsk').innerHTML = ''; },
  pick(o) { this.S.ans[this.S.i] = o; this.draw(); }, go(d) { const S = this.S; S.i = Math.max(0, Math.min(24, S.i + d)); this.draw(); },
  finish(late) {
    const S = this.S; if (!S) return; const ok = S.L.map((q, i) => q.a === S.ans[i]), s = ok.filter(Boolean).length * 4, sec = Math.min(this.MIN * 60, Math.round((Date.now() - S.t0) / 1000)), R = this.recs();
    const sub = this.SUB.map(([n]) => { const I = S.L.map((q, i) => i).filter(i => S.L[i].sub === n); return [n, I.filter(i => ok[i]).length, I.length]; });
    R.push({ who: this.who(), n: S.n, s, sec, at: Date.now(), sub }); store.set('exam', R.slice(-500)); this.stop();
    const row = i => { const q = S.L[i], a = S.ans[i]; return `<div class="exR ${ok[i] ? 'exg' : 'exb'}"><b>${ok[i] ? '⭕' : '❌'} ${i + 1}. ${this.esc(q.q)}</b><div>${ok[i] ? '' : `고른 답: ${a < 0 ? '안 풀었음' : this.esc(q.opt[a])}<br>`}정답: <b class="ok">${q.a + 1}. ${this.esc(q.opt[q.a])}</b><br>${this.esc(q.why)}</div></div>`; };
    const list = all => $('exL').innerHTML = S.L.map((q, i) => all || !ok[i] ? row(i) : '').join('') || '<p class="d">틀린 문제가 없습니다. 만점입니다!</p>';
    $('examB').innerHTML = `<h2>${S.n}안 결과</h2>${late ? '<p class="no">시간이 끝나 자동으로 제출했습니다.</p>' : ''}<div class="exS ${s >= this.PASS ? 'ok' : 'no'}">${s}점 · ${s >= this.PASS ? '합격' : '불합격'}</div>
      <p class="d">25문제 중 ${s / 4}개 정답 · ${(sec / 60) | 0}분 ${sec % 60}초</p><div class="exU">${sub.map(([n, a, b]) => `<div><span>${n}</span><i><u style="width:${a / b * 100}%"></u></i><span>${a}/${b}</span></div>`).join('')}</div>
      <div class="exF"><button id="exW">틀린 문제</button><button id="exAll">전체 해설</button><span style="flex:1"></span><button id="exRe">다시 풀기</button><button class="pri" id="exHm">목록으로</button></div><div id="exL"></div>`;
    list(false); $('exW').onclick = () => list(false); $('exAll').onclick = () => list(true); $('exRe').onclick = () => this.start(S.n); $('exHm').onclick = () => this.home(); $('exam').scrollTop = 0;
  },
};
$('btnExam').onclick = () => EXAM.open();
addEventListener('keydown', e => { if ($('exam').classList.contains('hidden')) return; e.stopImmediatePropagation(); if (!EXAM.S || e.ctrlKey || e.metaKey) return; const d = +e.key; if (d >= 1 && d <= 4) { e.preventDefault(); EXAM.pick(d - 1); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); EXAM.go(e.key === 'ArrowLeft' ? -1 : 1); } }, true);
/* ---------- 이론 시험 끝 ---------- */
