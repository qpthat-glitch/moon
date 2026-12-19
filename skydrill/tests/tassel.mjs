// 꼬깔 수술 하강풍 반응: 드론이 A 꼬깔 바로 위 / 오른쪽 / 앞 / 왼쪽일 때 수술 방향 + 수술 색 4종 스크린샷
// 사용: node tassel.mjs <스크린샷 폴더> [off]
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const out = process.argv[2] || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 560, height: 420 } }); p.setDefaultTimeout(180000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', windSpd: 0, gust: 0, tod: 'day', wx: 'clear', tassel: 'silver' })));
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', 't'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(2000);
await p.evaluate(() => { const S = SKY; S.drone().defects = {}; S.G.pre.power = true; S.beginFlight(); S.toggleArm(); S.setTrack(false); S.EX.active = false; S.G.dtMax = .2;
  const st = document.createElement('style'); st.textContent = '#callBox,#info,#topbar,#toolbar,#heard,#prompt,#toast{display:none!important}'; document.head.appendChild(st);
  window._pin = null; (function hold() { if (window._pin) { SKY.F.pos.set(..._pin); SKY.F.vel.set(0, 0, 0); SKY.F.landed = false; SKY.F.airborne = true; } requestAnimationFrame(hold); })(); });
const shot = async (name, x, z, y, kind) => {
  await p.evaluate(([x, z, y, kind]) => { window._pin = [x, y, z]; if (kind) SKY.setTasselKind(kind); const { G } = SKY; G.walk.pos.set(0, 1.6, 2.6); G.walk.yaw = 0; G.walk.pitch = -.42; G.fov = 30; }, [x, z, y, kind]);
  await p.waitForTimeout(6000); await p.screenshot({ path: `${out}/t_${name}.png` });
};
if (!process.argv[3]) { await shot('high', 0, 0, 30); await shot('above', 0, 0, 3); await shot('right', 1.6, 0, 3); await shot('front', 0, -1.6, 3); await shot('left', -1.6, 0, 3);
for (const k of ['white', 'gold', 'red']) await shot('kind_' + k, 1.6, 0, 3, k); }   // 두 번째 인자 'off' = 각도 변화만
// 각도 연속 변화: 드론 고도 3m, 오른쪽으로 0 → 4m
for (const x of [0, .25, .5, .8, 1.2, 1.8, 2.6, 4]) await shot('off_' + x, x, 0, 3, 'silver');
console.log('ERR', errs.join('|') || '없음'); await b.close();
