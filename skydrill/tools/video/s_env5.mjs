// 환경 몽타주: 배경·시간대·날씨별로 기체 호버링(추적 시점)
import { openSim } from './lib.mjs';
const V = process.env.V || 'a';
const SET = { a: { bg: 'grass', tod: 'day', wx: 'clear', cone: 'orange', t: '잔디 실기장 · 한낮' }, b: { bg: 'military', tod: 'sunset', wx: 'clear', cone: 'neonO', t: '군 훈련장 · 노을' },
  c: { bg: 'grass', tod: 'morning', wx: 'fog', cone: 'neonY', t: '안개 · 시정 약 100m' }, d: { bg: 'snow', tod: 'day', wx: 'rain', cone: 'neonP', t: '설원 · 눈 내림' } }[V];
const S = await openSim('env5' + V, { rules: false, bg: SET.bg, tod: SET.tod, wx: SET.wx, cone: SET.cone, mark: 'corps7', windSpd: 3, windDir: 270, gust: 2, run: 'practice', baseAlt: 3, gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a);
await pg.fill('#inName', '홍보'); for (let i = 0; i < 5; i++) { await ev(() => SKY.wiz.next()); await S.tick(300); }
await S.tick(1500); await ev(c => { window._cam = c; }, V === 'b' || V === 'd' ? 'chase' : 'pilot');
await ev(() => { SKY.drone().defects = {}; SKY.skipPreflight(); document.getElementById('pre').classList.add('hidden'); SKY.G.pre.power = true; SKY.beginFlight(); SKY.toggleArm(); SKY.setFlightCam(window._cam); SKY.EX.active = false; });
await pg.addStyleTag({ content: '#flowBox,#callBox,#info,#toolbar,#prompt,#topbar,#pracBox,.toast,#toast{display:none!important}' });
await ev(() => { window._vt = 0; SKY.G.hook = dt => { const F = SKY.F, s = SKY.stick; window._vt += dt; const ty = 3.2, vy = Math.max(-1, Math.min(1.2, (ty - F.pos.y) * 1.5)); s.thr = Math.max(-.8, Math.min(.8, vy / SKY.drone().ac.maxUp * .9 + .08)); s.pit = window._vt > 4 ? .25 : 0; s.rol = window._vt > 4 ? Math.sin(window._vt * .6) * .25 : 0; s.yaw = 0; }; });
await S.tick(2000);
await S.tag('SKYDRILL · 다양한 훈련 환경'); await S.cap(SET.t); await S.rec(4.5);
await S.close();
