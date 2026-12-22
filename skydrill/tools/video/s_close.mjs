// 장면 묶음 4: 점검 클로즈업(프롭·모터·셀 체커) + 설원 하강풍 저공 클로즈업
import { openSim } from './lib.mjs';
const S = await openSim('close', { rules: false, bg: 'snow', cone: 'neonO', mark: 'corps7', windSpd: 1, windDir: 270, gust: 0, run: 'practice', baseAlt: 3, gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a);
await pg.fill('#inName', '홍보'); await ev(() => { window._r = Math.random; Math.random = () => .1; }); for (let i = 0; i < 5; i++) { await pg.click('#wizNext'); await S.tick(300); } await ev(() => { Math.random = window._r; });
await S.tick(1500);
await ev(() => { SKY.applyDefects({ prop: { idx: 2 } }); const H = SKY.PTS.H; SKY.G.walk.pos.set(H[0], 1.75, H[1] + 2.6); });
for (let i = 0; i < 40 && await ev(() => SKY.G.phase === 'walkDrone'); i++) await S.tick(250);
await ev(() => document.getElementById('btnBat')?.click()); for (let i = 0; i < 200 && await ev(() => SKY.G.phase === 'battery'); i++) await S.tick(250);
await ev(() => SKY.txPowerOn()); for (let i = 0; i < 200 && await ev(() => SKY.G.phase === 'tx'); i++) await S.tick(250);

// 시점: 부품 가까이
const focus = (k, i, d, pitch, yaw) => ev(([k, i, d, pitch, yaw]) => { const I = SKY.G.insp, g = SKY.drone().parts[k][i].g; g.getWorldPosition(I.focus); I.dist = d; I.pitch = pitch; if (yaw != null) I.yaw = yaw; }, [k, i, d, pitch, yaw]);
await S.tag('SKYDRILL · 실물처럼 점검');
await focus('prop', 0, .75, .55); await S.rec(1.2);
await S.cap('프롭을 손으로 돌려 회전·떨림 확인'); await ev(() => SKY.doCheck('prop', 0)); await S.rec(2.4);
await focus('prop', 2, .75, .55); await S.rec(1);
await S.cap('파손된 프롭은 회전이 거칠고 떨림이 보입니다', '연습마다 결함 부품이 무작위로 숨어 있음'); await ev(() => SKY.doCheck('prop', 2)); await S.rec(3);
await ev(() => { SKY.autoCheck('prop'); SKY.markPart('bad'); }); await S.cap('"이상 있음" → 교체'); await S.rec(1.6);
await focus('motor', 1, .55, .7); await S.rec(.8);
await S.cap('모터 발열 · 고정나사 4개'); await ev(() => SKY.doCheck('motor', 1)); await S.rec(2.6);
await ev(() => { for (const k of ['motor', 'arm', 'frame', 'gps', 'skid']) { SKY.autoCheck(k); SKY.markPart('ok'); } });
await S.cap('셀 체커 — 밸런스 케이블 7핀 연결'); await ev(() => SKY.doCheck('battery', 0)); await S.rec(1.2);
await ev(() => document.getElementById('ccConn').click()); await S.rec(3.4);
for (let i = 0; i < 6; i++) { await ev(() => document.querySelector('[data-cc=next]').click()); await S.rec(.4); }
await S.cap('셀 편차 · 과방전 기준으로 교육생이 직접 판정'); await S.rec(2.4);
// 설원 저공 하강풍
await S.cap(''); await S.tag('SKYDRILL · 설원 동계 훈련장');
await ev(() => { document.getElementById('cellChk')?.classList.add('hidden'); document.getElementById('pre').classList.add('hidden'); SKY.G.pre.power = true; SKY.beginFlight(); SKY.toggleArm(); SKY.setFlightCam('chase'); });
await S.cap('하강풍에 눈가루가 흩날리고', '머문 자리는 눈이 날려 잔디가 드러납니다');
let t = 0;
await ev(() => { window._vt = 0; SKY.G.hook = dt => { const F = SKY.F, s = SKY.stick; window._vt += dt; const ty = 1.1, vy = Math.max(-1, Math.min(1.2, (ty - F.pos.y) * 1.5)); s.thr = Math.max(-.8, Math.min(.8, vy / SKY.drone().ac.maxUp * .9 + .08)); s.pit = window._vt > 5 ? .22 : 0; s.rol = 0; s.yaw = window._vt > 5 ? .12 : 0; }; });
await S.rec(11);
await S.close();
