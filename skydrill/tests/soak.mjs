// 한 화면에서 모드를 계속 바꿔 가며: 오류 · 쌓이는 메모리 · 계산 시간
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const A = process.argv[2].split(','), b = await chromium.launch({ args: ['--js-flags=--expose-gc', '--enable-precise-memory-info'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }), E = []; p.on('pageerror', e => E.push(e.message + (e.stack || '').split('\n')[1])); p.on('console', m => { if (m.type() === 'error') E.push(m.text().slice(0, 150)); });
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', cat: 'fpv', name: 'T', fpvRun: 'free', sarMis: 'recon' }))); await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(500);
for (let r = 0; r < 3; r++) for (const c of A) console.log(r, c, JSON.stringify(await p.evaluate(async c => {
  const R = SKY.renderer, { FPV: F, SAR, G, stick } = SKY, w = n => new Promise(r => setTimeout(r, n)), T = []; let st = 0; const step = f => { const t = performance.now(); f(); T.push(performance.now() - t); };
  if (c === 'sar') { SKY.cfg.cat = 'sar'; SAR.start(); await w(600); G.paused = true; for (let i = 0; i < 400; i++) step(() => { G.t += 1 / 60; SAR.update(1 / 60); }); G.paused = false; SAR.cleanup(); document.getElementById("setup").classList.remove("hidden"); G.phase = "setup"; }
  else { SKY.cfg.cat = 'fpv'; SKY.cfg.fpvCourse = c; const t = performance.now(); F.start(); st = performance.now() - t; if (F.tour) F.tourEnd(); await w(600); G.paused = true; F.toggleArm(); const S = F.simStick = { thr: 0, yaw: 0, pit: 0, rol: 0 }; for (let i = 0; i < 600 && !F.crashed; i++) { F.autoStep(5); Object.assign(stick, S); step(() => { G.t += 1 / 60; F.update(1 / 60); }); } F.simStick = null; G.paused = false; F.exit(); }
  await w(300); window.gc?.(); T.sort((a, b) => a - b); return { phase: G.phase, build: Math.round(st), ms: +T[T.length >> 1]?.toFixed(2), p99: +T[T.length * .99 | 0]?.toFixed(1), n: T.length, geo: R.info.memory.geometries, tex: R.info.memory.textures, heapMB: Math.round(performance.memory.usedJSHeapSize / 1e6) };
}, c)));
console.log('ERR', [...new Set(E)].join('|') || '없음'); await b.close();
