// 저장된 비행 리플레이: 비행 기록이 브라우저(IndexedDB)에 저장되고, 새로고침 후 분석 리포트에서 골라 다시 보기
// + 꼬깔 정밀(위에서)·자유 시점·작은 화면(PiP)
// (아래 합성 비행은 replay.mjs와 같음)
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
await p.fill('#inName', '저장테스트'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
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
// 리플레이가 IndexedDB에 실제로 저장될 때까지 기다린 뒤 새로고침(느린 렌더 환경에서 2초로는 부족)
await p.waitForFunction(() => new Promise(res => { const r = indexedDB.open('skydrill', 1); r.onsuccess = () => { const q = r.result.transaction('replays').objectStore('replays').count(); q.onsuccess = () => res(q.result > 0); }; r.onerror = () => res(false); }), null, { timeout: 60000, polling: 500 });
// 새로고침 → 분석 리포트 → 다시보기
await p.reload(); await p.waitForTimeout(4000);
await p.fill('#inName', '저장테스트'); await p.click('#btnCoach'); await p.waitForTimeout(1500);
await p.locator('#cReplays').scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
await p.screenshot({ path: out + '/v1_list.png' });
await p.click('#cReplays button.rpl:not([disabled])'); await p.waitForTimeout(3000);
console.log('meta', await p.evaluate(() => document.getElementById('dbMeta').textContent));
const hov = await p.evaluate(() => SKY.STEPS.findIndex(s => s.id === 'hv1'));
// 꼬깔 정밀(위에서) — 정지비행 중 0.55m 밀린 순간
await p.evaluate(h => { SKY.DB.play = false; SKY.DB.t = SKY.EX.stepT[h] + 3; }, hov);
await p.selectOption('#dbView', 'cone'); await p.waitForTimeout(1800);
await p.screenshot({ path: out + '/v2_cone.png' });
console.log('cone', await p.evaluate(() => document.getElementById('dbCone').textContent));
// 조종자 시점 + 작은 화면(꼬깔 정밀)
await p.selectOption('#dbView', 'pilot'); await p.check('#dbPip'); await p.waitForTimeout(1800);
await p.screenshot({ path: out + '/v3_pilot_pip.png' });
// 자유 시점: 낮은 측면
await p.selectOption('#dbView', 'free'); await p.evaluate(() => Object.assign(SKY.DB.fr, { yaw: 1.4, pitch: .12, dist: 7 })); await p.waitForTimeout(2200);
await p.screenshot({ path: out + '/v4_free.png' });
// 키보드: → 1초
const t0 = await p.evaluate(() => SKY.DB.t); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
console.log('step', (await p.evaluate(() => SKY.DB.t) - t0).toFixed(2));
console.log('ERR', errs.join('\n') || '없음');
await b.close();
