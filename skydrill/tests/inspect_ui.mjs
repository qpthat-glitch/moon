// 비행 전 점검 화면 편의: 점검표가 기체를 가리지 않게(화면 중심 이동) · 마우스 올린 부품 이름 · 고른 부품 종류 우선 클릭 · 점검표 접기 · 시점 조절 버튼
// 사용: node inspect_ui.mjs <스크린샷 폴더>
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const o = process.argv[2] || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(180000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low' })));
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(5000);
await p.fill('#inName', '점검UI'); for (let i = 0; i < 5; i++) { await p.evaluate(() => SKY.wiz.next()); await p.waitForTimeout(400); }
await p.evaluate(() => { SKY.G.dtMax = .25; }); await p.waitForTimeout(3000);
await p.evaluate(() => { SKY.G.walk.pos.set(0, 1.6, 10); }); await p.waitForTimeout(4000); await p.evaluate(() => SKY.skipToInspect()); await p.waitForTimeout(800);
console.log('phase', await p.evaluate(() => SKY.G.phase));
await p.evaluate(() => { SKY.drone().defects = {}; SKY.selectPart(0); }); await p.waitForTimeout(3500);
await p.screenshot({ path: o + '/i1_panel_open.png' });
// 화면 좌표 구하기
const scr = (k, i) => p.evaluate(([k, i]) => { const v = new (SKY.scene.position.constructor)(); SKY.drone().parts[k][i].g.getWorldPosition(v); v.project(SKY.cam()); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, [k, i]);
const pp = await scr('prop', 1);
await p.mouse.move(pp[0] + 8, pp[1] + 3); await p.waitForTimeout(1200);
console.log('tip', await p.evaluate(() => document.getElementById('pickTip').textContent));
await p.screenshot({ path: o + '/i2_hover.png' });
// 프로펠러 종류 선택 상태에서 클릭
await p.mouse.click(pp[0] + 8, pp[1] + 3); await p.waitForTimeout(800);
console.log('prop chk', await p.evaluate(() => JSON.stringify([...(SKY.G.pre.chk.prop || [])])));
// 모터 종류 선택 후, 프롭과 겹치는 모터 위치 클릭 → 모터가 눌려야 함
await p.evaluate(() => SKY.selectPart(1)); await p.waitForTimeout(3000);
const mp = await scr('motor', 2); await p.mouse.click(mp[0], mp[1]); await p.waitForTimeout(800);
console.log('motor chk', await p.evaluate(() => JSON.stringify([...(SKY.G.pre.chk.motor || [])])), 'prop', await p.evaluate(() => JSON.stringify([...(SKY.G.pre.chk.prop || [])])));
// 시점 조절 버튼: 위에서 보기 2번, 확대
await p.click('#inspPad [data-a=u]'); await p.click('#inspPad [data-a=u]'); await p.click('#inspPad [data-a=in]'); await p.waitForTimeout(2500);
await p.screenshot({ path: o + '/i3_pad.png' });
// 점검표 접기
await p.click('#preMin'); await p.waitForTimeout(2500);
await p.screenshot({ path: o + '/i4_min.png' });
console.log('ERR', errs.join('\n') || '없음');
await b.close();
