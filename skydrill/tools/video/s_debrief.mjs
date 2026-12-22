// 장면 묶음 3: 채점·고스트 리플레이·구간 분석·교관 분석 리포트
import { openSim } from './lib.mjs';
import fs from 'fs';
const S = await openSim('debrief', { rules: false, bg: process.env.BG || 'snow', cone: 'neonO', mark: 'corps7', windSpd: 3, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, cir: 'cw', gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a); pg.on('crash', () => console.log('PAGE CRASH at', S.n));
await pg.fill('#inName', '교육생 A'); for (let i = 0; i < 5; i++) { await pg.click('#wizNext'); await S.tick(300); }
await S.tick(1500);
await ev(() => { SKY.drone().defects = {}; SKY.skipPreflight(); document.getElementById('pre').classList.add('hidden'); SKY.G.pre.power = true; SKY.beginFlight(); SKY.G.paused = true; });
await pg.addScriptTag({ content: fs.readFileSync('/tmp/claude-0/s/031272210547/scratchpad/video/autopilot.js', 'utf8') });
// 일부러 몇 군데 실수(분석 장면용): 호버링 위치 1.4m 오른쪽, 삼각 정점 고도 -1.3m, 원주 시작 위치 뒤로
const r = await ev(() => {
  window.AP_OFF = { hv1: { dx: 1.4 }, tri2: { dy: -1.3 }, cir0: { dz: 1.2 } };
  const _st = window.setTimeout; window.setTimeout = (f, ms, ...x) => ms === 1600 ? 0 : _st(f, ms, ...x);   // 비행 후 절차로 넘어가는 타이머 막기
  const { F, EX, G } = SKY; const dt = 1 / 30; let T = 0;
  while (T < 900 && EX.active && !F.crashed) { AP.step(dt); SKY.physicsStep(dt); EX.update(dt); SKY.REC.tick(dt); G.t += dt; T += dt; }
  window.setTimeout = _st; const sc = EX.score(); return sc.total + ' ' + sc.pass + ' T' + T.toFixed(0);
});
console.log('flight', r);
// 예시 기록(추이 그래프용) 몇 회 + 이번 비행 저장
await ev(() => {
  const runs = JSON.parse(localStorage.getItem('skydrill.runs') || '[]'); const ids = SKY.STEPS.map(s => s.id);
  for (let d = 9; d >= 1; d--) { const ts = Date.now() - d * 864e5, dt = new Date(ts), lvl = .5 + (9 - d) * .05;
    const steps = ids.map((id, j) => { const f = ((j * 7 + d * 3) % 10) / 10 > lvl; return { id, g: f ? 'U' : 'S', miss: f ? [['기준고도 ±1M', '기수 미전환', '호버링 위치 ±1M', 'B지점 이탈 ±1M'][j % 4]] : [] }; });
    runs.push({ name: '교육생 A', ts, day: dt.toISOString().slice(0, 10), ac: 'big', bg: 'snow', wind: 2, gust: 1, run: 'practice', dur: 520, pass: lvl > .7, score: Math.round(58 + (9 - d) * 4), pre: { g: d > 6 ? 'U' : 'S' }, em: [], steps }); }
  localStorage.setItem('skydrill.runs', JSON.stringify(runs));
});
await ev(() => { SKY.G.paused = false; SKY.openDebrief(); });
await S.tick(500);
await S.tag('SKYDRILL · 디브리핑');
await ev(() => { document.getElementById('dbSpeed').value = '4'; SKY.setDbView('top'); });
await S.cap('비행이 끝나면 자동 채점 · 100점 감점제', '합격선 70점'); await S.rec(3);
await ev(() => document.querySelector('.dbTabs button[data-tab=score]')?.click()); await S.cap('평가 점검표 그대로 — 감점 항목과 사유', '항목을 누르면 그 순간으로 리플레이 이동'); await S.rec(4);
await ev(() => document.querySelector('.dbTabs button[data-tab=seg]')?.click());
await S.cap('정답 고스트와 내 비행을 겹쳐서 다시보기', '청록 = 정답 경로 · 노랑/빨강 = 이탈'); await ev(() => document.getElementById('dbPlay').click()); await S.rec(7);
await ev(() => SKY.setDbView('cone')); await S.cap('꼬깔 정밀 시점 — 허용 반경 1m 안에 있었는지 숫자로'); await S.rec(4);
await ev(() => { SKY.setDbView('top'); const i = SKY.IDEAL.segs.findIndex(g => g.s.id === 'cir2'); try { SKY.playSeg(i); } catch (e) { console.log('seg', e.message); } });
await S.cap('구간만 골라 재생 — 원주비행 B·C·D 지점 이탈 확인', '▶ 연습: 그 지점부터 바로 다시 비행'); await S.rec(6);
await ev(() => SKY.setDbView('chase')); await S.cap('원하는 시점으로 — 추적 · 조종자 · 자유 시점'); await S.rec(5);
await ev(() => SKY.openCoach('교육생 A')); await S.cap('교관 분석 리포트', '비행 기록이 쌓이면 취약 항목과 처방을 자동으로'); await S.rec(4);
await ev(() => document.querySelector('#coach .wiz')?.scrollBy?.(0, 500)); await S.rec(3);
await S.close();
