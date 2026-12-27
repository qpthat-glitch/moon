import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
export async function open(cfg, w = 1280, h = 720) {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: w, height: h } }), E = []; p.on('pageerror', e => E.push(e.message + (e.stack || '').split('\n')[1])); p.on('console', m => { if (m.type() === 'error') E.push(m.text().slice(0, 200)); });
  await p.addInitScript(c => localStorage.setItem('skydrill.cfg', JSON.stringify(c)), { rules: false, gfx: 'high', cat: 'sar', sarMis: 'recon', name: 'T', ...cfg });
  await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(400);
  await p.evaluate(() => { const S = SKY.SAR; const R = SKY.renderer, f = R.render.bind(R); window._n = 0; R.render = (a, c) => { if (window._n > 0) { window._n--; f(a, c); } }; S.start(); });
  const shot = async n => { await p.evaluate(() => { window._n = 2; }); await p.waitForFunction(() => window._n === 0); await p.screenshot({ path: n + '.png' }); };
  return { b, p, E, shot };
}
