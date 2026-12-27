import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const [,, tag, ref, jam, lv] = process.argv, shots = tag === 'a';
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), E = []; p.on('pageerror', e => E.push(e.message + (e.stack || '').split('\n')[1]));
await p.addInitScript(([jam, lv]) => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', cat: 'sar', sarMis: 'recon', sarLv: lv, sarJam: jam, name: '시험' })), [jam || 'off', lv || 'beg']);
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(500);
if (shots) await p.screenshot({ path: 'a0.png' });
await p.evaluate(() => { SKY.cfg.cat = 'sar'; SKY.SAR.start(); const R = SKY.renderer, f = R.render.bind(R); window._n = 2; R.render = (a, c) => { if (window._n > 0) { window._n--; f(a, c); } }; }); await p.waitForTimeout(300); const shot = async f => { await p.evaluate(() => { window._n = 2; }); await p.waitForFunction(() => window._n === 0, null, { timeout: 20000 }); await p.screenshot({ path: f }); };
if (shots) await shot('a1.png');
for (let i = 0; i < 6; i++) await p.click(`.spPre input[data-i="${i}"]`); await p.click('#spN');
const box = await p.locator('#spMap').boundingBox(); const at = async (x, z) => { const q = await p.evaluate(([x, z]) => SKY.SAR.pm2c(x, z), [x, z]); await p.mouse.click(box.x + q[0], box.y + q[1]); };
await at(-300, -700); await at(-400, -1700); console.log(tag, '점', await p.evaluate(() => SKY.SAR.plan.length));
if (tag !== 'b') await p.click('#spEx'); else { await at(400, -2500); }
await p.click('#spList tr[data-i="1"]'); await p.fill('.spF input[type=number][data-k=hold]', '15'); await p.press('.spF input[type=number][data-k=hold]', 'Tab');
if (ref === 'rel') { await p.click('[data-r=rel]'); console.log(tag, '상대고도 경고', await p.locator('.spB').count()); await p.fill('.spF input[type=number][data-k=alt]', '320'); await p.press('.spF input[type=number][data-k=alt]', 'Tab'); await p.click('#spA'); console.log(tag, '320m 경고', await p.locator('.spB').count()); }
if (shots) await shot('a2.png');
await p.click('#spOk'); if (shots) await shot('a3.png'); const est = await p.evaluate(() => { const r = SKY.SAR.calc(); return [r.tot | 0, r.T | 0, r.bat | 0]; });
await p.click('#spS'); await p.waitForTimeout(700); if (shots) await shot('a4.png');
await p.evaluate(() => { const S = SKY.SAR; for (let i = 0; i < 120; i++) S.update(.05); }); await p.waitForTimeout(200);
await p.click('#rbArm'); await p.click('#rbGo');
const run = (sec, until) => p.evaluate(([sec, u]) => { const S = SKY.SAR, G = SKY.G; let mn = 1e9; const f = u ? new Function('S', 'return ' + u) : null; for (let i = 0; i < sec * 20; i++) { G.t += .05; S.update(.05); if (S.auto?.k === 'msn' && S.auto.st !== 'up') mn = Math.min(mn, S.agl()); if (S.crashed || S.done || f?.(S)) break; } return { t: S.t | 0, mi: S.mi, auto: S.auto?.k, st: S.auto?.st, mn: +mn.toFixed(1), jam: !!S.jam, fm: S.fm, err: [S.err.x | 0, S.err.z | 0], crashed: S.crashed, done: S.done, bat: S.bat | 0, d: Math.hypot(S.pos.x, S.pos.z) | 0 }; }, [sec, until]);
await p.evaluate(() => { SKY.G.hold = 1; });
console.log(tag, '이륙', JSON.stringify(await run(60, "S.auto?.st==='go'")));
if (jam === 'on') { console.log(tag, '교란', JSON.stringify(await run(400, 'S.jam'))); console.log(tag, '교란 5초', JSON.stringify(await run(5))); await p.waitForTimeout(150); await shot(tag + '_jam.png'); console.log(tag, '복구', JSON.stringify(await run(120, '!S.jam'))); await p.keyboard.press('p'); }
let R; const marks = [];
for (let k = 0; k < 4; k++) { R = await run(900, `S.marks.length<4 && S.targets.some(t=>!t.opt && (t.camo || S.mi>5) && !S.marks.some(m=>m.obj===t) && Math.hypot(t.x-S.pos.x,t.z-S.pos.z)<450 && !S.blocked(t))`); if (R.done || R.auto !== 'msn') break;
  const tk = await p.evaluate(() => { const S = SKY.SAR, t = S.targets.filter(t => !t.opt && (t.camo || S.mi > 5) && !S.marks.some(m => m.obj === t) && !S.blocked(t)).sort((a, b) => Math.hypot(a.x - S.pos.x, a.z - S.pos.z) - Math.hypot(b.x - S.pos.x, b.z - S.pos.z))[0]; S.lock = { x: t.x, y: t.y, z: t.z }; const D = Math.hypot(t.x - S.pos.x, t.y - S.pos.y, t.z - S.pos.z); S.zoom = Math.min(15, Math.max(1, .28 * D / t.size)); SKY.G.paused = true; window._n = 3; S.recTick(0); S.camUpdate(); SKY.renderer.render(SKY.scene, SKY.cam()); return [t.kind, D | 0, +S.zoom.toFixed(1)]; });
  await p.keyboard.press('i'); if (k % 2) await p.keyboard.press('o'); await p.evaluate(() => { SKY.SAR.irTick(); window._n = 3; }); await p.mouse.click(640, 360); await p.waitForTimeout(120); const open = await p.locator('#sarMk').isVisible(); if (!open) { console.log(tag, '안열림', tk); await p.evaluate(() => { SKY.G.paused = false; }); await run(10); continue; }
  await p.click(`#sarMk [data-k=${tk[0]}]`); if (shots) await p.screenshot({ path: `a5_${k}.png` }); await p.click('#mkOk'); marks.push(tk.join('/')); await p.evaluate(() => { SKY.G.paused = false; SKY.SAR.lock = null; SKY.SAR.zoom = 1; SKY.SAR.ir = false; }); }
await p.waitForTimeout(200); if (shots) await shot('a6.png'); await p.keyboard.press('m'); await p.waitForTimeout(250); if (shots) await shot('a7.png'); await p.keyboard.press('m');
R = await run(2400, 'S.done'); console.log(tag, '표적', marks.join(' '), '| 끝', JSON.stringify(R), '| 예상 거리·시간·배터리', est.join(' ')); await p.waitForTimeout(200); if (shots) await shot('a8.png');
console.log(tag, await p.evaluate(() => document.querySelector('#sarRes').innerText.replace(/\s+/g, ' ').slice(0, 170))); console.log(tag, 'ERR', E.slice(0, 4).join('|') || '없음'); await b.close();
