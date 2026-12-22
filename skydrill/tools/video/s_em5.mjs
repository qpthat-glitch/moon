// 교관 돌발상황: 돌풍 → GPS 상실
import { openSim } from './lib.mjs';
const S = await openSim('em5', { rules: false, bg: 'military', tod: 'day', cone: 'orange', mark: 'corps7', windSpd: 3, windDir: 270, gust: 1, run: 'practice', emg: 'manual', baseAlt: 3, gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a);
await pg.fill('#inName', '홍보'); for (let i = 0; i < 5; i++) { await ev(() => SKY.wiz.next()); await S.tick(300); }
await S.tick(1500);
await ev(() => { SKY.drone().defects = {}; SKY.skipPreflight(); document.getElementById('pre').classList.add('hidden'); SKY.G.pre.power = true; SKY.beginFlight(); SKY.toggleArm(); SKY.setFlightCam('chase'); });
await ev(() => { window._hx = SKY.PTS.A[0]; window._hz = SKY.PTS.A[1]; SKY.G.hook = dt => { const F = SKY.F, s = SKY.stick; const ty = 3.2, vy = Math.max(-1, Math.min(1.2, (ty - F.pos.y) * 1.5)); s.thr = Math.max(-.8, Math.min(.8, vy / SKY.drone().ac.maxUp * .9 + .08));
  const dx = window._hx - F.pos.x, dz = window._hz - F.pos.z; const fwx = -Math.sin(F.yaw), fwz = -Math.cos(F.yaw), rtx = Math.cos(F.yaw), rtz = -Math.sin(F.yaw); const k = F.mode === 'GPS' ? .25 : .5;
  const vx = dx * k - F.vel.x * (F.mode === 'GPS' ? 0 : .6), vz = dz * k - F.vel.z * (F.mode === 'GPS' ? 0 : .6); s.pit = Math.max(-.6, Math.min(.6, vx * fwx + vz * fwz)); s.rol = Math.max(-.6, Math.min(.6, vx * rtx + vz * rtz)); s.yaw = 0; }; });
for (let i = 0; i < 60; i++) await S.tick(1000 / 15);
await S.tag('SKYDRILL · 교관 돌발상황');
await S.cap('교관 돌발상황 — 버튼 하나로 비행 중 상황 부여', '돌풍 · GPS 상실 · 모터 이상 · 배터리 저전압'); await S.rec(3);
await ev(() => SKY.EM.start('gust')); await S.cap('돌풍 — 구호 후 위치 유지', '5초 안 구호 · 위치 유지 · 필요시 비상착륙을 따로 채점'); await S.rec(5);
await ev(() => SKY.onHeard('돌풍')); await S.rec(2.5);
await ev(() => { SKY.EM.start('gps'); SKY.setFlightCam('pilot'); }); await S.cap('GPS 상실 — 자세모드로 강제 전환', '바람에 흘러가는 기체를 직접 잡아야 합니다'); await S.rec(5.5);
await S.close();
