// 비행 카메라(추적·상공) + 디브리핑 자동 연출 스크린샷
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const out = process.argv[2] || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 800, height: 450 } }); p.setDefaultTimeout(180000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'mid', bg: 'grass', tod: 'day', wx: 'clear' })));
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '카메라'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(2500);
await p.evaluate(() => { SKY.G.pre.power = true; SKY.beginFlight(); SKY.G.dtMax = .2; SKY.toggleArm(); });
await p.keyboard.down('KeyW'); await p.waitForTimeout(8000); await p.keyboard.up('KeyW');
await p.keyboard.press('KeyK'); await p.keyboard.down('ArrowUp'); await p.waitForTimeout(5000); await p.keyboard.up('ArrowUp'); await p.waitForTimeout(1500);
await p.screenshot({ path: out + '/c1_chase.png' });
await p.keyboard.press('KeyK'); await p.waitForTimeout(2500); await p.screenshot({ path: out + '/c2_top.png' });
await p.keyboard.press('KeyK'); await p.waitForTimeout(1500); console.log('cam', await p.evaluate(() => SKY.G.cam));
await p.evaluate(() => SKY.openDebrief()); await p.waitForTimeout(2000);
await p.selectOption('#dbView', 'cine'); await p.click('#dbPlay'); await p.waitForTimeout(4000);
await p.screenshot({ path: out + '/c3_cine.png' });
console.log('ERR', errs.join('\n') || '없음'); await b.close();
