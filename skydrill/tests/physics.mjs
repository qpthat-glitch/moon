// 물리 고도화 확인: 지면효과(하강 쿠션), 난류(강풍·돌풍 강 호버링 흔들림), 배터리 전압 강하(상승률 비교)
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 480, height: 270 } }); p.setDefaultTimeout(180000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', windSpd: 8, gust: 2 })));
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '물리'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(2000);
// 고정 시간 간격으로 물리만 직접 돌린다(렌더 속도와 무관)
const r = await p.evaluate(() => {
  const { F, stick, G } = SKY; G.pre.power = true; SKY.beginFlight(); G.paused = true; SKY.toggleArm();
  const step = (n, thr) => { for (let i = 0; i < n; i++) { stick.thr = thr; stick.kb.thr = thr; SKY.physicsStep(1 / 60); G.t += 1 / 60; } };
  step(60 * 4, 1); const y4 = F.pos.y; step(60 * 2, 0);
  // 호버링 20초 흔들림
  const p0 = F.pos.clone(); let maxD = 0, minY = 99, maxY = 0;
  for (let i = 0; i < 60 * 20; i++) { step(1, 0); maxD = Math.max(maxD, Math.hypot(F.pos.x - p0.x, F.pos.z - p0.z)); minY = Math.min(minY, F.pos.y); maxY = Math.max(maxY, F.pos.y); }
  // 하강 속도: 3m 와 0.4m 에서 비교
  let v3 = 0, v04 = 0; for (let i = 0; i < 60 * 30 && F.pos.y > .05; i++) { step(1, -1); if (Math.abs(F.pos.y - 3) < .05) v3 = F.vel.y; if (Math.abs(F.pos.y - .4) < .03) v04 = F.vel.y; }
  // 배터리: 100% vs 8% 상승 2초
  const climb = bat => { F.pos.set(0, 3, 7.5); F.vel.set(0, 0, 0); F.landed = false; F.bat = bat; const y = F.pos.y; step(120, 1); return F.pos.y - y; };
  return { y4: y4.toFixed(2), hoverDrift: maxD.toFixed(2), altBand: (maxY - minY).toFixed(2), v3: v3.toFixed(2), v04: v04.toFixed(2), climb100: climb(100).toFixed(2), climb8: climb(8).toFixed(2), crashed: F.crashed };
});
console.log(JSON.stringify(r)); console.log('ERR', errs.join('\n') || '없음'); await b.close();
