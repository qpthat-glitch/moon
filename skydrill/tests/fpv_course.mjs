import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const O = (process.env.OUT || '.') + '/', course = process.argv[2] || 'e1', ty = process.argv[3] || 'black';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.addInitScript(c => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', bg: 'military', windSpd: 1, gust: 0, cat: 'fpv', fpvThr: 'mid', fpvExpo: 0, fpvCourse: c[0], fpvColor: c[1] })), [course, ty]);
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.screenshot({ path: O + course + '_0setup.png' });
await p.fill('#inName', 'FPV'); await p.click('#wizNext'); await p.waitForTimeout(300); await p.click('#wizNext'); await p.waitForTimeout(1500);
const res = await p.evaluate(() => {
  const { FPV: F, G, stick } = SKY; F.tourEnd(); F.toggleArm();
  const log = [];
  for (let k = 0; k < 60 * 420 && !F.done && !F.crashed; k++) {
    const g = F.gates[F.next];
    const g0 = F.gates[F.next - 1];
    if (g0 && g0.pz > .2) { const L0 = F.local(g0, F.pos); if (L0.z > -g0.pz - 1.2) {   // 터널·하부: 끝까지 직진해서 빠져나감
      const tz0 = -g0.pz - 3, tx = g0.x + g0.ox * g0.c + tz0 * g0.s, tz = g0.z - g0.ox * g0.s + tz0 * g0.c;
      const dx = tx - F.pos.x, dz = tz - F.pos.z, want = Math.atan2(-dx, -dz), dyaw = Math.atan2(Math.sin(want - F.ang.y), Math.cos(want - F.ang.y));
      const fwd = -Math.sin(F.ang.y) * F.vel.x - Math.cos(F.ang.y) * F.vel.z, lat = Math.cos(F.ang.y) * F.vel.x - Math.sin(F.ang.y) * F.vel.z;
      stick.yaw = Math.max(-1, Math.min(1, -dyaw * 2.5)); stick.pit = Math.max(-.8, Math.min(.8, (3 - fwd) * .3)); stick.rol = Math.max(-.6, Math.min(.6, -lat * .35 - (F.local(g0, F.pos).x - g0.ox) * .3));
      stick.thr = Math.max(-1, Math.min(1, (g0.oy - F.pos.y) * .9 - F.vel.y * .5)); G.t += 1 / 60; F.update(1 / 60); continue; } }
    const L = F.local(g, F.pos); L.z -= g.pz; const dir = g.both && L.z < 0 ? -1 : 1;   // 뒤쪽에서 돌아오는 통과
    const sz = dir * L.z;   // 접근 쪽 거리
    const lz = sz > 2.5 && Math.abs(L.x - g.ox) + Math.abs(L.y - g.oy) > .25 ? 3 : -4.5;   // 정렬 전: 앞 3m, 정렬 후: 관통 4.5m
    const tl = { x: g.ox, z: g.pz + dir * lz };
    const tx = g.x + tl.x * g.c + tl.z * g.s, tz = g.z - tl.x * g.s + tl.z * g.c, ty = g.oy;
    const dx = tx - F.pos.x, dz = tz - F.pos.z, want = Math.atan2(-dx, -dz);
    const dyaw = Math.atan2(Math.sin(want - F.ang.y), Math.cos(want - F.ang.y));
    const fwd = -Math.sin(F.ang.y) * F.vel.x - Math.cos(F.ang.y) * F.vel.z, lat = Math.cos(F.ang.y) * F.vel.x - Math.sin(F.ang.y) * F.vel.z;
    const dist = Math.hypot(dx, dz), near = Math.min(1, Math.abs(F.pos.y - ty) < .4 ? 1 : .3);
    const vT = Math.min(6, .8 + dist * .6) * Math.max(0, Math.cos(dyaw)) ** 2 * near;
    stick.yaw = Math.max(-1, Math.min(1, -dyaw * 2.5)); stick.pit = Math.max(-.8, Math.min(.8, (vT - fwd) * .3)); const ex = L.x - g.ox, eR = ex * (g.c * Math.cos(F.ang.y) + g.s * Math.sin(F.ang.y)) * (sz < 6 ? 1 : 0);
    stick.rol = Math.max(-.6, Math.min(.6, -lat * .35 - eR * .5));
    stick.thr = Math.max(-1, Math.min(1, (ty - F.pos.y) * .9 - F.vel.y * .5));
    G.t += 1 / 60; F.update(1 / 60);
    if (k % 600 === 0) log.push(F.next);
  }
  return { pos: [F.pos.x, F.pos.y, F.pos.z].map(v => +v.toFixed(2)), ang: +F.ang.y.toFixed(2), done: F.done, crashed: F.crashed, why: F.crashed ? document.querySelector('#fpvRes .fr-note')?.textContent : '', t: +F.t.toFixed(2), next: F.next, n: F.gates.length, miss: F.miss, at: F.gates[F.next]?.label, log: log.join(',') };
});
console.log(course, ty, JSON.stringify(res)); console.log('ERR', errs.join() || '없음'); await b.close(); process.exit(0);
await p.evaluate(() => SKY.G.paused = false); await p.waitForTimeout(1200); await p.screenshot({ path: O + course + '_9end.png' });
// 장면 샷: 각 장애물 앞 1인칭
const N = await p.evaluate(() => SKY.FPV.course.path.length);
for (const k of [1, 2, 3, 4, 5, 6]) {
  if (k >= N) break;
  await p.evaluate(k => { const F = SKY.FPV; F.reset(); SKY.G.paused = true; F.armed = true; F.landed = false; const gi = F.gates.findIndex(g => g.sid === k); F.next = gi; F.repaint(); const g = F.gates[gi]; const fw = { x: -Math.sin(g.yaw), z: -Math.cos(g.yaw) }; F.pos.set(g.wp.x - fw.x * 7, g.oy + .6, g.wp.z - fw.z * 7); F.ang = { p: -.12, r: 0, y: g.yaw }; F.q.setFromEuler(new F.q.constructor().constructor === Object ? null : undefined); }, k).catch(() => {});
  await p.evaluate(k => { const F = SKY.FPV; const e = F.ang; const q = F.q; const cy = Math.cos(e.y / 2), sy = Math.sin(e.y / 2), cx = Math.cos(e.p / 2), sx = Math.sin(e.p / 2); q.set(sx * cy, sy * cx, -sx * sy, cx * cy); F.cam = 'fpv'; }, k);
  await p.waitForTimeout(900); await p.screenshot({ path: O + `${course}_s${k}.png` });
}
console.log('ERR', errs.join('\n') || '없음'); await b.close();
