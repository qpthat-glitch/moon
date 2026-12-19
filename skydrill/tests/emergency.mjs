// 교관 돌발상황 테스트: 이륙 → 모터 이상(비상착륙) → 재이륙 → 돌풍(위치 유지) → GPS 상실(ATTI 강제) → 디브리핑
// 사용: node emergency.mjs <스크린샷 폴더>
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const out = process.argv[2] || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.setDefaultTimeout(180000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', emg: 'manual' })));
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '돌발테스트'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(2500);
const st = () => p.evaluate(() => JSON.stringify({ y: +SKY.F.pos.y.toFixed(2), armed: SKY.F.armed, landed: SKY.F.landed, mode: SKY.F.mode, i: SKY.EX.i, em: SKY.EM.cur?.k || null, res: SKY.EM.results.map(r => r.k + r.g) }));
// 점검·연결 생략하고 바로 비행
await p.evaluate(() => { SKY.G.pre.power = true; SKY.beginFlight(); SKY.G.dtMax = .2; SKY.toggleArm(); SKY.onHeard('이륙'); });
await p.keyboard.down('KeyW'); await p.waitForTimeout(10000); await p.keyboard.up('KeyW'); await p.waitForTimeout(3000);
console.log('이륙', await st());
await p.keyboard.press('Digit7'); await p.waitForTimeout(2500);
await p.screenshot({ path: out + '/e1_motor.png' });
await p.evaluate(() => SKY.onHeard('비상'));
await p.keyboard.down('KeyS'); for (let i = 0; i < 30; i++) { await p.waitForTimeout(1000); if (await p.evaluate(() => SKY.F.landed)) break; } await p.keyboard.up('KeyS');
await p.waitForTimeout(1500);
console.log('모터 이상 후', await st());
await p.waitForTimeout(6000);
await p.keyboard.down('KeyW'); await p.waitForTimeout(9000); await p.keyboard.up('KeyW'); await p.waitForTimeout(2000);
console.log('재이륙', await st());
await p.evaluate(() => { SKY.EM.start('gust'); });
await p.waitForTimeout(4000); await p.screenshot({ path: out + '/e2_gust.png' });
for (let i = 0; i < 20; i++) { await p.waitForTimeout(1000); if (!(await p.evaluate(() => SKY.EM.cur))) break; }
console.log('돌풍 후', await st());
await p.waitForTimeout(3000);
await p.evaluate(() => { SKY.EM.start('gps'); }); await p.waitForTimeout(1500);
await p.keyboard.press('KeyG'); await p.waitForTimeout(1000);
console.log('GPS 상실 중', await st());
await p.click('#tbEm'); await p.waitForTimeout(1500); await p.screenshot({ path: out + '/e3_gps_panel.png' });
for (let i = 0; i < 25; i++) { await p.waitForTimeout(1000); if (!(await p.evaluate(() => SKY.EM.cur))) break; }
console.log('GPS 복구', await st());
await p.evaluate(() => SKY.openDebrief()); await p.waitForTimeout(3000);
await p.click('.dbTabs button[data-tab="score"]'); await p.waitForTimeout(1500);
await p.screenshot({ path: out + '/e4_debrief.png' });
console.log('run.em', await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('skydrill.runs')).at(-1).em)));
await p.evaluate(() => SKY.openCoach('돌발테스트')); await p.waitForTimeout(1500);
await p.screenshot({ path: out + '/e5_coach.png' });
console.log('ERR', errs.join('\n') || '없음');
await b.close();
