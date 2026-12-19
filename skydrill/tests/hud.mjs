// 비행 화면: 계기 표시 항목 선택(⚙)·단위(m/ft, km/h)·글자 크게 + 상단 지시문 겹침 해소 + 툴바 글자 라벨
// 사용: node hud.mjs <스크린샷 폴더>
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const o = process.argv[2] || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errs = [];
for (const [w, h] of [[1280, 720], [960, 540]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); p.setDefaultTimeout(180000);
  await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low' })));
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(5000);
  await p.fill('#inName', '계기'); for (let i = 0; i < 5; i++) { await p.evaluate(() => SKY.wiz.next()); await p.waitForTimeout(400); }
  await p.waitForTimeout(2500);
  await p.evaluate(() => { SKY.beginFlight(); SKY.F.armed = true; SKY.F.pos.y = 4.2; SKY.F.vel.set(1.2, .6, -.8); SKY.F.bat = 27; SKY.F.sats = 14; });
  await p.waitForTimeout(3000);
  await p.screenshot({ path: `${o}/h_${w}_default.png` });
  const ov = await p.evaluate(() => { const r = id => document.getElementById(id).getBoundingClientRect(); const t = r('topbar'), c = r('callBox'), i = r('info');
    const hit = (a, b) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top); return { callBox: hit(t, c), info: hit(t, i) }; });
  console.log(w, 'topbar overlap', JSON.stringify(ov));
  if (w === 1280) {
    await p.click('#hudGear'); await p.waitForTimeout(500);
    for (const k of ['vs', 'volt', 'time', 'home']) await p.check(`#hudCfg input[data-k=${k}]`);
    await p.uncheck('#hudCfg input[data-k=sats]');
    await p.click('#hudCfg .seg[data-k=altU] button[data-v=both]'); await p.click('#hudCfg .seg[data-k=spdU] button[data-v=kmh]');
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${o}/h_cfg.png` });
    await p.click('#hudX'); await p.check('#hudBigC').catch(() => {}); 
    await p.evaluate(() => { SKY.cfg.hudBig = true; document.getElementById('info').classList.add('bigtxt'); }); await p.waitForTimeout(1200);
    await p.screenshot({ path: `${o}/h_big.png` });
    console.log('rows', await p.evaluate(() => [...document.querySelectorAll('#infoRows .row')].map(r => r.textContent.replace(/\s+/g, ' ')).join(' | ')));
    console.log('saved', await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('skydrill.cfg')).hud)));
  }
  await p.close();
}
console.log('ERR', errs.join('\n') || '없음');
await b.close();
