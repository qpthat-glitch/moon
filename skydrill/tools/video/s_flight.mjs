// 장면 묶음 2: 설원 실기장 1종 코스 비행 (자동 비행 + 카메라 연출 + 자막)
import { openSim } from './lib.mjs';
import fs from 'fs';
const TEST = process.env.TEST ? +process.env.TEST : 0;   // 테스트: 앞 N초만
const S = await openSim('flight', { rules: false, bg: process.env.BG || 'snow', cone: 'neonO', mark: 'corps7', windSpd: 2, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, cir: 'cw', gfx: 'high', ui: '1', flowUI: true });
const pg = S.pg;
await pg.fill('#inName', '홍보'); for (let i = 0; i < 5; i++) { await pg.click('#wizNext'); await S.tick(300); }
await S.tick(1500);
await pg.evaluate(() => { SKY.drone().defects = {}; SKY.skipPreflight(); document.getElementById('pre').classList.add('hidden'); SKY.G.pre.power = true; SKY.beginFlight(); });
await pg.addScriptTag({ content: fs.readFileSync('/tmp/claude-0/s/031272210547/scratchpad/video/autopilot.js', 'utf8') });
await pg.evaluate(() => { SKY.G.hook = dt => AP.step(dt); });
// 단계별 연출: [카메라, 배속, 자막, 보조]
const DIR = {
  arm: ['chase', 1, '시동 — CSC(스틱 모으기) 또는 음성 "시동"', '프롭 회전과 모터 소리는 시동 후에만'],
  takeoff: ['chase', 1, '이륙 — 하강풍에 눈가루가 흩날립니다', '기체가 머문 자리는 눈이 날려 잔디가 드러남'],
  check: ['pilot', 1, '이륙 후 기체 점검 — 조종기 스틱으로 자동 체크', '전 · 후 · 좌 · 우 · 좌측면 · 우측면'],
  hv1: ['pilot', 2, '공중정지비행 — 호버링 위치로', '조종자 시점 · 정지 5초 유지'],
  hv2: ['pilot', 2.5, '좌측면 호버링 · 기수 270°', '±5° 넘으면 감점'], hv3: ['pilot', 2.5, '우측면 호버링 · 180° 회전'], hv4: ['pilot', 2.5, '기수 정렬'],
  tri0: ['top', 3, '삼각비행', '정답 경로와 비교해 자동 채점'], tri1: ['top', 3, '삼각비행 — 좌로 45° 상승, 고도 10m'], tri2: ['chase', 3, '삼각비행 — 좌로 하강'], tri3: ['top', 3, '삼각비행 — 호버링 위치로'], tri4: ['top', 3, '삼각비행'],
  cir0: ['top', 3, '원주비행 — 위치로'], cir1: ['top', 3, '원주비행 — 좌측면 스키드 270°'], cir2: ['chase', 3, '원주비행 — 1번 → 2번 → 3번 콘', 'B·C·D 지점 이탈 ±1M · 스키드 방향 채점'], cir3: ['top', 3, '원주비행 — 기수 정렬'],
  em0: ['pilot', 2, '비상조작 — 2m 고도 상승'], em1: ['pilot', 2, '비상조작 — 2m 고도 상승'], em2: ['pilot', 2, '비상! — 좌측 비상착륙장으로 신속 착륙'],
  na0: ['pilot', 2, '자세모드(ATTI) 전환', 'GPS 도움 없이 바람에 흘러가는 기체를 직접 잡습니다'], na1: ['chase', 2, '정상접근 — ATTI 이륙'], na2: ['pilot', 2.5, '정상접근 및 착륙'], na3: ['chase', 2, '정상접근 및 착륙'],
};
let cur = null, done = false;
async function apply() {
  const id = await pg.evaluate(() => SKY.EX.active ? SKY.EX.cur()?.id : null);
  if (id === cur) return;
  cur = id; if (!id) { done = true; return; }
  const d = DIR[id] || DIR[Object.keys(DIR).find(k => id.startsWith(k.slice(0, 2)))] || ['pilot', 2, ''];
  await pg.evaluate(c => SKY.setFlightCam(c), d[0]); await S.cap(d[2], d[3]); await S.spd(d[1] > 1 ? '×' + d[1] : '');
  await pg.evaluate(s => { SKY.G.timeScale = 2 * s; SKY.G.dtMax = Math.max(.05, 2 * s / 60 + .002); }, d[1]);
  console.log('step', id, 'frame', S.n);
}
await S.tag('SKYDRILL · 1종 실기 코스');
const t0 = Date.now(); let k = 0;
while (!done && (!TEST || S.n < TEST * 30)) {
  await apply();
  const sp = await pg.evaluate(() => SKY.G.timeScale / 2);
  await S.rec(1 / 30 * 6, sp);   // 6프레임씩
  if (++k % 50 === 0) console.log('n', S.n, 'min', ((Date.now() - t0) / 60000).toFixed(1), await pg.evaluate(() => SKY.EX.cur()?.id + ' y' + SKY.F.pos.y.toFixed(1)));
}
await S.cap('코스 완료', ''); await S.spd(''); await S.rec(2, 1);
console.log('result', await pg.evaluate(() => { const sc = SKY.EX.score(); return sc.total + ' ' + sc.pass; }), 'crashed', await pg.evaluate(() => SKY.F.crashed));
await S.close();
