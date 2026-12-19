// 배터리 셀 점검: 밸런스 케이블(7가닥, 검정 −) 체커 연결 클로즈업 → 셀 판정 창(편차·기준) → 결함팩을 '이상무'로 판정하면 연습 모드 경고
// 사용: OUT=폴더 node tests/cell_check.mjs
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const o = process.env.OUT || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(180000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', run: 'practice' })));
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(5000);
await p.fill('#inName', '셀'); for (let i = 0; i < 5; i++) { await p.evaluate(() => SKY.wiz.next()); await p.waitForTimeout(400); } await p.evaluate(() => { SKY.G.dtMax = .25; });
await p.waitForTimeout(3000); await p.evaluate(() => SKY.G.walk.pos.set(0, 1.6, 10)); await p.waitForTimeout(3000); await p.evaluate(() => SKY.skipToInspect()); await p.waitForTimeout(800);
await p.evaluate(() => { SKY.drone().defects.battery = { idx: 0 }; for (const k of ['prop', 'motor', 'arm', 'frame', 'gps', 'skid']) { SKY.selectPart && 0; } });
await p.evaluate(() => SKY.doCheck('battery', 0)); await p.waitForTimeout(2500);
await p.screenshot({ path: o + '/cell_1_before.png' });
await p.click('#ccConn'); await p.waitForTimeout(700); await p.screenshot({ path: o + '/cell_2_plugging.png' });
await p.waitForTimeout(3500); await p.screenshot({ path: o + '/cell_3_connected.png' });
for (let i = 0; i < 6; i++) { await p.click('[data-cc=next]'); await p.waitForTimeout(250); }
await p.waitForTimeout(1500); await p.screenshot({ path: o + '/cell_4_judge.png' });
console.log('judge:', (await p.evaluate(() => document.getElementById('ccJudge').innerText)).replace(/\n+/g, ' | '));
console.log('obs:', await p.evaluate(() => JSON.stringify(SKY.G.pre.obs.battery)));
await p.evaluate(() => { SKY.G.insp.cat = SKY.PARTS ? SKY.PARTS.findIndex(x => x.k === 'battery') : SKY.G.insp.cat; SKY.markPart('ok'); }); await p.waitForTimeout(1200);
console.log('toast:', await p.evaluate(() => [...document.querySelectorAll('.toast,#toast')].map(e => e.innerText).join(' / ')));
console.log('ERR', errs.join('\n') || '없음'); await b.close();
