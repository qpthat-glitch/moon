// 디브리핑: 정답 고스트 + 구간별 이탈 분석 테스트
// 1종 전 코스(25단계)를 '일부러 틀리게' 비행한 기록을 합성해서 디브리핑을 연다.
//   - 삼각 우로이동(tri1): 좌우로 최대 1.7m 흔들림 → 좌우 이탈(빨강)
//   - 삼각 ②(tri2): 상승 중 고도 +1.4m 초과 → 고도 이탈
//   - 원주(cir1): 반경 0.8m 바깥 → 근접(노랑)
// 사용: node replay.mjs <스크린샷 폴더>
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const out = process.argv[2] || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low' })));
p.setDefaultTimeout(180000);
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '리플레이'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(2500);
const info = await p.evaluate(() => {
  const { EX, REC, STEPS, IDEAL, buildIdeal, segPoseAt, DB } = SKY;
  EX.baseAlt = 4; EX.stepT = []; EX.results = []; EX.faults = []; EX.active = false;
  DB.T = 1; buildIdeal();                       // 구간별 기준 시간(Tm)만 먼저 계산
  const slow = 1.6; let t = 0;
  const dur = IDEAL.segs.map((g, i) => { const s = STEPS[i]; return g.Tm * slow + (s.hold || 1) + 1.5; });
  dur.forEach((d, i) => { EX.stepT[i] = t; t += d; });
  const T = t; REC.s = [];
  for (let tt = 0; tt <= T; tt += .1) {
    let i = 0; while (i < dur.length - 1 && EX.stepT[i + 1] <= tt) i++;
    const g = IDEAL.segs[i], u = g.Tm > 0 ? (tt - EX.stepT[i]) / (g.Tm * slow) : 1;
    const q = segPoseAt(g, u), k = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI);
    let x = q.x, y = q.y, z = q.z;
    if (STEPS[i].id === 'tri1') x += 1.7 * k;
    if (STEPS[i].id === 'tri2') y += 1.4 * k;
    if (STEPS[i].id === 'hv1') x += .55 * k;
    if (STEPS[i].id === 'cir2') { const r = Math.hypot(x, z); x *= (r + .8 * k) / r; z *= (r + .8 * k) / r; }
    REC.s.push({ t: tt, x, y, z, yaw: q.yaw, f: 0, i, e: 0 });
  }
  STEPS.forEach((s, i) => {
    const bad = s.id === 'tri1' || s.id === 'tri2';
    const items = [{ l: '정지 위치', ok: true, v: '0.4m' }];
    if (s.id === 'tri1') items.push({ l: '경로 이탈', ok: false, v: '1.70m' });
    if (s.id === 'tri2') items.push({ l: '고도', ok: false, v: '±0.9m' });
    const e = IDEAL.segs[i].pts.at(-1);
    EX.results.push({ id: s.id, name: s.name, g: bad ? 'U' : 'S', items, pos: new SKY.scene.position.constructor(e.x, e.y, e.z), target: s.target, t: EX.stepT[i + 1] ?? T });
  });
  const fp = IDEAL.segs[4].pts[0];
  EX.faults.push({ t: EX.stepT[4] + 6, text: '직진 수평비행: 경로 이탈 1.7m', pos: new SKY.scene.position.constructor(fp.x + 1.7, 4, -20), step: '직진 수평비행', si: 4 });
  SKY.openDebrief();
  return { T: T.toFixed(1), n: REC.s.length };
});
console.log('synth', JSON.stringify(info));
await p.waitForTimeout(2500);
await p.screenshot({ path: out + '/r1_overview.png' });
const st = await p.evaluate(() => SKY.IDEAL.segs.filter(g => g.rec && g.n).map(g => `${g.s.id}:lat${g.maxLat.toFixed(2)}/alt${g.maxAlt.toFixed(2)}/lv${g.lvl}`).join(' '));
console.log('segs', st);
// 직진 구간 재생
await p.click('.sr[data-seg="4"]'); await p.waitForTimeout(3000);
await p.evaluate(() => { SKY.DB.play = false; SKY.DB.t = SKY.EX.stepT[4] + 7; });
await p.waitForTimeout(1200);
await p.screenshot({ path: out + '/r2_fwd_seg.png' });
console.log('now', await p.evaluate(() => document.getElementById('dbNow').textContent));
// 삼각 ② 추적 시점
await p.click('.sr[data-seg="7"]'); await p.waitForTimeout(500);
await p.evaluate(() => { SKY.DB.play = false; SKY.DB.t = SKY.EX.stepT[7] + 5; SKY.DB.view = 'chase'; SKY.DB.oyaw = 1.2; SKY.DB.opitch = .35; });
await p.waitForTimeout(1500);
await p.screenshot({ path: out + '/r3_tri2_chase.png' });
// 원주 하늘 시점
await p.evaluate(() => { SKY.DB.view = 'top'; }); await p.click('.sr[data-seg="11"]'); await p.waitForTimeout(500);
await p.evaluate(() => { SKY.DB.play = false; SKY.DB.t = SKY.EX.stepT[11] + 14; });
await p.waitForTimeout(1500);
await p.screenshot({ path: out + '/r4_circle.png' });
// 채점표 탭 + 토글
await p.click('.dbTabs button[data-tab="score"]'); await p.uncheck('#dbGhost'); await p.waitForTimeout(800);
await p.screenshot({ path: out + '/r5_score_noghost.png' });
// 모바일 폭
await p.setViewportSize({ width: 390, height: 844 }); await p.click('.dbTabs button[data-tab="seg"]'); await p.check('#dbGhost'); await p.waitForTimeout(1200);
await p.screenshot({ path: out + '/r6_mobile.png' });
console.log('runs dl', await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('skydrill.runs')).at(-1).steps.filter(s => s.dl != null).slice(3, 8))));
console.log('ERR', errs.join('\n') || '없음');
await b.close();
