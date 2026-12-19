// 비행 절차 창: 시동 → 이륙(3~5m 정지 → 기준고도 확인 창 → 확정) → 5초 카운트 → 이륙 후 기체점검 체크 → 호버링 위치로(구호 버튼 → 이동 → 정지 버튼 → 1~5초)
// 사용: OUT=폴더 node tests/flow_panel.mjs
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const OUT = process.env.OUT || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(300000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', windSpd: 0, gust: 0, run: 'practice', emg: 'off' })));
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '절차'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(1500);
// 시뮬레이션을 고정 스텝으로 진행시키는 도우미(목표 고도·위치로 비행)
await p.evaluate(() => {
  speechSynthesis.speak = () => {}; SKY.drone().defects = {}; SKY.G.paused = true;
  window.__run = (sec, tgt) => { const { F, stick, EX, G } = SKY, ac = SKY.drone().ac, dt = 1 / 30;
    for (let T = 0; T < sec; T += dt) { stick.pit = stick.rol = stick.yaw = stick.thr = 0;
      if (tgt) { const dx = tgt.x - F.pos.x, dz = tgt.z - F.pos.z, d = Math.hypot(dx, dz), sp = Math.min(2, d * .8);
        const vx = d > 1e-3 ? dx / d * sp : 0, vz = d > 1e-3 ? dz / d * sp : 0, fwx = -Math.sin(F.yaw), fwz = -Math.cos(F.yaw), rtx = Math.cos(F.yaw), rtz = -Math.sin(F.yaw);
        stick.pit = (vx * fwx + vz * fwz) / ac.maxH; stick.rol = (vx * rtx + vz * rtz) / ac.maxH;
        const vy = Math.max(-1.2, Math.min(1.5, (tgt.y - F.pos.y) * 1.2)); stick.thr = Math.max(-.8, Math.min(.8, vy >= 0 ? vy / ac.maxUp * .9 + (vy > .02 ? .1 : 0) : vy / ac.maxDn * .9 - (vy < -.02 ? .1 : 0))); }
      SKY.physicsStep(dt); EX.update(dt); SKY.REC.tick(dt); G.t += dt; }
    SKY.renderFlow(); return { id: EX.cur()?.id, y: +F.pos.y.toFixed(2), base: EX.baseAlt, set: EX._baseSet, hold: EX.st?.holding, holdT: +(EX.st?.holdT || 0).toFixed(1), calls: Object.keys(EX.calls) }; };
  SKY.G.pre.power = true; SKY.beginFlight(); SKY.G.paused = true;
});
const shot = async n => { await p.evaluate(() => SKY.renderFlow()); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/flow_${n}.png` }); };
const txt = () => p.evaluate(() => document.getElementById('flowBox').innerText.replace(/\n+/g, ' | '));
const run = (s, t) => p.evaluate(([s, t]) => __run(s, t), [s, t]);
await shot('1_arm'); console.log('1', await txt());
await p.click('#flowBox button[data-a="call"]'); await p.evaluate(() => SKY.toggleArm()); console.log('arm→', JSON.stringify(await run(.5)));
await p.click('#flowBox button[data-a="call"]');    // 구호 "이륙"
const H = await p.evaluate(() => ({ x: SKY.PTS.H[0], z: SKY.PTS.H[1] }));
console.log('climb→', JSON.stringify(await run(6, { ...H, y: 3.6 })));
console.log('still→', JSON.stringify(await run(1.5, { ...H, y: 3.6 })));
await shot('2_base_ask'); console.log('2', await txt());
await p.click('#flowBox button[data-a="baseOk"]');
console.log('hold 3s→', JSON.stringify(await run(3, { ...H, y: 3.6 })));
await shot('3_count'); console.log('3', await txt());
console.log('hold→', JSON.stringify(await run(3, { ...H, y: 3.6 })));
await shot('4_check'); console.log('4', await txt());
for (const k of ['전', '후', '좌', '우', '좌측면', '우측면']) await p.click(`#flowBox button[data-a="chk"][data-k="${k}"]`);
await p.click('#flowBox button[data-a="chkDone"]'); console.log('after check→', JSON.stringify(await run(.3)));
await shot('5_hv1'); console.log('5', await txt());
await p.click('#flowBox button[data-a="call"]');
const A = await p.evaluate(() => ({ x: SKY.PTS.A[0], z: SKY.PTS.A[1] }));
console.log('stop early'); await p.click('#flowBox button[data-a="stop"]').catch(() => console.log('(정지 버튼 없음)'));
console.log('fly A→', JSON.stringify(await run(9, { ...A, y: 3.6 })));
await p.click('#flowBox button[data-a="stop"]'); console.log('stop→', JSON.stringify(await run(2.2, { ...A, y: 3.6 })));
await shot('6_hv1_count'); console.log('6', await txt());
console.log('hold→', JSON.stringify(await run(3.5, { ...A, y: 3.6 })));
console.log('results', await p.evaluate(() => JSON.stringify(SKY.EX.results.map(r => [r.id, r.g, r.items.map(i => i.l + ':' + i.v).join(', ')]))));
console.log('ded', await p.evaluate(() => JSON.stringify(SKY.EX.ded)));
console.log('ERR', errs.join('\n') || '없음'); await b.close();
