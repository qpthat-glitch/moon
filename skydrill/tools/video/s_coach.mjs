import { openSim } from './lib.mjs';
const S = await openSim('coach', { rules: false, bg: 'snow', gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a);
await ev(() => {
  const runs = []; const ids = SKY.STEPS.map(s => s.id);
  for (let d = 9; d >= 0; d--) { const ts = Date.now() - d * 864e5, dt = new Date(ts), lvl = .5 + (9 - d) * .05;
    const steps = ids.map((id, j) => { const f = ((j * 7 + d * 3) % 10) / 10 > lvl; return { id, g: f ? 'U' : 'S', miss: f ? [['기준고도 ±1M', '기수 미전환', '호버링 위치 ±1M', 'B지점 이탈 ±1M'][j % 4]] : [] }; });
    runs.push({ name: '교육생 A', ts, day: dt.toISOString().slice(0, 10), ac: 'big', bg: 'snow', wind: d % 3 + 1, gust: 1, run: 'practice', dur: 520, pass: lvl > .7, score: Math.round(58 + (9 - d) * 3.2), pre: { g: d > 6 ? 'U' : 'S' }, em: [], steps }); }
  localStorage.setItem('skydrill.runs', JSON.stringify(runs));
});
await S.tag('SKYDRILL · 교관 분석 리포트');
await ev(() => SKY.openCoach('교육생 A')); await S.cap('교관 분석 리포트', '기록이 쌓이면 취약 항목과 처방을 자동으로'); await S.rec(4);
await ev(() => { const w = document.querySelector('#coach .wiz') || document.getElementById('coach'); w.scrollTop = 420; }); await S.rec(3);
await ev(() => { const w = document.querySelector('#coach .wiz') || document.getElementById('coach'); w.scrollTop = 900; }); await S.rec(3);
await S.close();
