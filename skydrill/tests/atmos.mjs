// 시간대·날씨 스크린샷: 한낮/아침/노을 × 맑음, 안개, 비 (조종자 위치 시점)
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const out = process.argv[2] || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 800, height: 450 } }); p.setDefaultTimeout(180000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'mid', bg: 'military' })));
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '환경'); for (let i = 0; i < 3; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
for (const [t, w] of [['sunset', 'clear'], ['morning', 'clear'], ['day', 'fog'], ['day', 'rain']]) {
  await p.click(`#segTod button[data-v="${t}"]`); await p.click(`#segWx button[data-v="${w}"]`); await p.waitForTimeout(300);
}
await p.click('#segTod button[data-v="day"]'); await p.click('#segWx button[data-v="clear"]');
await p.click('#wizNext'); await p.click('#wizNext'); await p.waitForTimeout(2500);
await p.evaluate(() => { SKY.G.pre.power = true; SKY.beginFlight(); SKY.F.pos.set(0, 4, 0); SKY.F.landed = false; SKY.setTrack(false); SKY.G.walk.yaw = 0; SKY.G.walk.pitch = -.05; SKY.G.paused = true; });
for (const [t, w] of [['day', 'clear'], ['sunset', 'clear'], ['morning', 'clear'], ['day', 'fog'], ['day', 'rain'], ['sunset', 'rain']]) {
  await p.evaluate(([t, w]) => { SKY.cfg.tod = t; SKY.cfg.wx = w; SKY.applyAtmos(); SKY.G.paused = false; }, [t, w]);
  await p.waitForTimeout(2500); await p.screenshot({ path: `${out}/a_${t}_${w}.png` });
}
console.log('ERR', errs.join('\n') || '없음'); await b.close();
