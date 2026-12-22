// 장면 묶음 2: 설원 실기장 1종 코스 비행 (자동 비행 + 카메라 연출 + 자막)
import { openSim } from './lib.mjs';
import fs from 'fs';
const TEST = process.env.TEST ? +process.env.TEST : 0;   // 테스트: 앞 N초만
const S = await openSim('flight5', { rules: false, bg: process.env.BG || 'snow', cone: 'neonO', mark: 'corps7', windSpd: 2, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, cir: 'cw', gfx: 'high', ui: '1', flowUI: true });
const pg = S.pg;
await pg.addStyleTag({ content: '#vcap{left:150px;right:auto;margin:0;max-width:690px;font-size:26px;bottom:96px}#vcap small{font-size:18px}#vspd{right:auto;left:30px;bottom:150px}' });
await pg.fill('#inName', '홍보'); for (let i = 0; i < 5; i++) { await pg.click('#wizNext'); await S.tick(300); }
await S.tick(1500);
await pg.evaluate(() => { SKY.drone().defects = {}; SKY.skipPreflight(); document.getElementById('pre').classList.add('hidden'); SKY.G.pre.power = true; SKY.beginFlight(); });
await pg.addScriptTag({ content: fs.readFileSync('/tmp/claude-0/s/031272210547/scratchpad/video/autopilot.js', 'utf8') });
await pg.evaluate(() => { SKY.G.hook = dt => AP.step(dt); });
// 단계별 연출: [카메라, 배속, 자막, 보조]
const DIR = {
  arm: ['chase', 1, '① 시동 — 두 스틱을 아래 가운데로 모으는 CSC 조작', '실제 기체와 같은 방식 · 음성 "시동"으로도 가능'],
  takeoff: ['chase', 1, '② 이륙 — 기준고도(3~5m)까지 수직 상승 후 정지', '하강풍에 눈가루가 날리고, 머문 자리는 잔디가 드러납니다'],
  check: ['pilot', 1, '③ 이륙 후 기체 점검 — 스틱을 살짝 움직여 반응 확인', '전 · 후 · 좌 · 우 · 좌측면 · 우측면이 자동으로 체크됩니다'],
  hv1: ['pilot', 1.3, '④ 공중정지비행 — 중앙 꼬깔 상공으로 이동해 5초 정지', '조종자 시점 그대로 · 좌우·앞뒤 ±1m 안에 있어야 합격'],
  hv2: ['pilot', 1.3, '좌측면 호버링 — 기수를 왼쪽으로 90° (270°)', '정지 각도가 ±5°를 넘으면 감점'],
  hv3: ['pilot', 1.3, '우측면 호버링 — 반대로 180° 회전 (90°)', '회전 중에 2초 이상 멈추면 "기동간 정지" 감점'],
  hv4: ['pilot', 1.3, '기수 정렬 — 다시 정면(0°)으로'],
  tri0: ['pilot', 1.5, '⑤ 삼각비행 — 오른쪽 꼬깔(3시)로 이동', '꼬깔 간격 7.5m · 기준고도 유지'],
  tri1: ['chase', 1.5, '삼각비행 — 왼쪽으로 45° 상승', '정점 고도 10m · 정답 경로와 비교해 자동 채점'],
  tri2: ['chase', 1.5, '삼각비행 — 왼쪽으로 45° 하강', '9시 꼬깔 상공 기준고도로'],
  tri3: ['top', 1.5, '삼각비행 — 중앙 호버링 위치로 복귀'], tri4: ['top', 1.5, '삼각비행'],
  cir0: ['top', 1.6, '⑥ 원주비행 — 이착륙장(H) 상공으로'], cir1: ['top', 1.6, '원주비행 — 좌측면으로 돌아 출발 준비', '스키드 방향 270°'],
  cir2: ['chase', 1.6, '원주비행 — 1번 → 2번 → 3번 꼬깔을 지나 H로', '반지름 7.5m · 각 지점 ±1m · 진행 방향과 기수 일치'],
  cir3: ['top', 1.6, '원주비행 — 기수 정렬'],
  em0: ['pilot', 1.3, '⑦ 비상조작 — "2m 고도 상승" 구호 후 상승'], em1: ['pilot', 1.3, '⑦ 비상조작 — "2m 고도 상승" 구호 후 상승'],
  em2: ['chase', 1.3, '"비상!" — 왼쪽 비상착륙장으로 신속 착륙', '착륙 후 시동 정지까지 확인'],
  na0: ['pilot', 1.3, '⑧ 자세모드(ATTI) 전환', 'GPS 도움 없이 — 바람에 밀리는 기체를 직접 잡아야 합니다'],
  na1: ['chase', 1.3, '정상접근 — ATTI 상태로 다시 이륙'], na2: ['pilot', 1.5, '정상접근 — 이착륙장 상공으로 접근'], na3: ['chase', 1.3, '정상접근 및 착륙 — 코스 완료'],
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
await S.cap('21단계 전 코스 완료 — 단계마다 즉시 채점', ''); await S.spd(''); await S.rec(3, 1);
console.log('result', await pg.evaluate(() => { const sc = SKY.EX.score(); return sc.total + ' ' + sc.pass; }), 'crashed', await pg.evaluate(() => SKY.F.crashed));
await S.close();
