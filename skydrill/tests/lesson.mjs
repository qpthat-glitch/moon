// FPV 교육: 모든 단계 넘기기 · 순서 맞히기 · 화면
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const O = process.env.OUT || '.', L = (process.argv[2] || '').split(',').filter(Boolean), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), E = []; p.on('pageerror', e => E.push(e.message));
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', cat: 'fpv', name: 'T' }))); await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(400);
if (L.length) { for (const x of L) { const [m, i] = [x[0] === 'f' ? 'feat' : 'build', +x.slice(1)]; await p.evaluate(([m, i]) => { const S = SKY.LES; if (!S.on) S.open(m); S.mode = m; S.go(i); for (let k = 0; k < 40; k++) S.tick(.05); }, [m, i]); await p.waitForTimeout(500); await p.screenshot({ path: `${O}/ls_${x}.png` }); } }
else {
  await p.click('#btnFeat'); const T = []; for (let k = 0; k < 30; k++) { T.push(await p.innerText('#lesT h2')); if ((await p.innerText('#lesNx')) === '완료') break; await p.click('#lesNx'); } console.log(T.length, '쪽', new Set(T).size);
  await p.click('#lesQz'); let n = 0, bad = 0; for (let k = 0; k < 20; k++) { const w = await p.evaluate(() => SKY.LES.i); const wrong = p.locator(`.lq button:not([data-k="${w}"])`).first(); if (k === 0) { await wrong.click(); bad = (await p.innerText('#lesA')).length; } await p.click(`.lq button[data-k="${w}"]`); n++; if ((await p.innerText('#lesNx')) === '완료') break; await p.click('#lesNx'); } console.log('순서 맞히기', n, '오답 안내', bad > 0); await p.keyboard.press('Escape'); console.log('닫힘', await p.evaluate(() => [SKY.LES.on, SKY.G.phase]));
}
console.log('ERR', E.join('|') || '없음'); await b.close();
