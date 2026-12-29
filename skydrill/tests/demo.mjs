// 시범 비행: 모든 단계 실행 · 끝 위치/각도/속도 확인 · 화면
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const O = process.env.OUT || '.', shots = process.argv[2] === 'shots', b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 540 } }), E = []; p.on('pageerror', e => E.push(e.message));
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ gfx: 'low', cat: 'edu', name: 'T', cirDir: 'cw', baseAlt: 3 }))); await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(400);
if (shots) {
  await p.click('#btnDemo'); const at = async (i, run, n) => { await p.evaluate(([i, run]) => { const D = SKY.DEMO; speechSynthesis.speak = () => {}; D.auto = false; D.go(i); if (run) { D.run(); for (let k = 0; k < run * 30 && D.i === i; k++) D.update(1 / 30); } D.cam = null; }, [i, run]); await p.waitForTimeout(1200); await p.screenshot({ path: `${O}/dm${n}.png` }); };
  await at(3, 0, 0); await at(5, 0, 1); await at(7, 3, 2); await at(10, 9, 3); await at(15, 4, 4); await at(20, 9, 5);
} else {
  await p.fill('#inName', 'T'); for (let i = 0; i < 6; i++) { if (await p.evaluate(() => SKY.G.phase) !== 'setup') break; await p.click('#wizNext', { timeout: 3000 }).catch(() => {}); await p.waitForTimeout(250); }
  await p.evaluate(() => { SKY.renderer.render = () => {}; }); console.log('준수사항 전 잠김', await p.isDisabled('#rulesDemo')); await p.check('#rulesChk'); await p.click('#rulesDemo');
  console.log(JSON.stringify(await p.evaluate(() => { const D = SKY.DEMO, F = SKY.F, H = () => Math.round(((-F.yaw * 57.29578) % 360 + 360) % 360), out = []; SKY.G.paused = true; let t = 0, i = -1, m = 0, t0 = 0, yr = 0, last; while (!D.over && t < 900) { if (D.i !== i) { if (last) out.push(last); i = D.i; t0 = t; m = yr = 0; } const y = F.yaw, ii = D.i; D.update(1 / 30); t += 1 / 30; if (D.i === ii) { m = Math.max(m, F.vel.length()); yr = Math.max(yr, Math.abs(F.yaw - y) * 30 * 57.3); last = [D.L[i].s?.id || 'pre', +F.pos.x.toFixed(1), +F.pos.y.toFixed(1), +F.pos.z.toFixed(1), H() + '°', m.toFixed(1) + 'm/s', yr.toFixed(0) + '°/s', (t - t0).toFixed(0) + '초', F.armed ? '시동' : '', F.mode].join(' '); } } out.push(last, '총 ' + (t / 60).toFixed(1) + '분'); SKY.G.paused = false; return out; }), null, 0).replace(/","/g, '\n'));
  await p.click('#demoSt'); await p.waitForTimeout(500); console.log('끝난 뒤', await p.evaluate(() => [SKY.G.phase, document.getElementById('rules').className, document.getElementById('demoBox').className]));
}
console.log('ERR', E.join('|') || '없음'); await b.close();
