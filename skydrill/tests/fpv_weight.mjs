// 코스별 무게: 그리기 호출 · 삼각형 · 조명 · 그림자 · 계산 시간
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const b = await chromium.launch(), errs = [], L = process.argv[2] ? process.argv[2].split(',') : null, port = process.argv[3] || 8765, gfx = process.argv[4] || 'high';
const p = await b.newPage({ viewport: { width: 320, height: 180 } }); p.on('pageerror', e => errs.push(e.message));
await p.addInitScript(g => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: g, cat: 'fpv', fpvCourse: 'e1', name: 'T', fpvRun: 'free' })), gfx);
await p.goto(`http://localhost:${port}/skydrill/sim.html`); await p.waitForTimeout(500);
if (!L) { console.log(await p.evaluate(() => Object.keys(SKY.FPV.COURSES).join())); await b.close(); process.exit(); }
for (const C of L) { const r = await p.evaluate(C => { const F = SKY.FPV, R = SKY.renderer; try { F.stop?.(); } catch {} SKY.cfg.cat = 'fpv'; SKY.cfg.fpvCourse = C; const t0 = performance.now(); F.start(); const build = performance.now() - t0 | 0; SKY.G.paused = true; if (F.tour) F.key('Space');
  let mc = 0, mt = 0, ac = 0, at = 0, n = 0, wi = 0; R.info.autoReset = false; const step = Math.max(1, Math.ceil(F.gates.length / 7)); for (let i = 0; i < F.gates.length; i += step) { const g = F.gates[i], d = 14; F.pos.set(g.x + d * g.s, g.by + g.oy + 1, g.z + d * g.c); F.ang = { p: 0, r: 0, y: g.yaw }; F.q.setFromAxisAngle(F.pos.clone().set(0, 1, 0), g.yaw); F.place(0); F.camUpdate(0); R.shadowMap.needsUpdate = true; R.info.reset(); R.render(SKY.scene, SKY.cam()); const c = R.info.render.calls, t = R.info.render.triangles; if (c > mc) mc = c; if (t > mt) { mt = t; wi = i; } ac += c; at += t; n++; }
  let li = 0, cs = 0; SKY.scene.traverse(o => { if (o.isLight && o.visible) { li++; if (o.castShadow) cs++; } }); return { env: F.env, gates: F.n1 || F.gates.length, len: F.loopL | 0, build, '평균호출': ac / n | 0, '최대호출': mc, '평균삼각k': at / n / 1000 | 0, '최대삼각k': mt / 1000 | 0, at: wi, li, cs, tex: R.info.memory.textures, 합침: F.packed?.join('→') }; }, C); console.log(C, JSON.stringify(r)); }
console.log('ERR', errs.slice(0, 3).join('|') || '없음'); await b.close();
