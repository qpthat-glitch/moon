// 장면 묶음 1: 비행 전 절차 (준수사항 → 기체로 → 배터리 장착 → 조종기 ON → 기체점검 → 셀 체커 → GPS → 조종자 위치 → 비행장 안전점검)
import { openSim } from './lib.mjs';
const S = await openSim('pre2', { rules: true, bg: process.env.BG || 'snow', cone: 'neonO', mark: 'corps7', windSpd: 2, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a), say = t => ev(t => SKY.onHeard(t), t);
const until = async (cond, max, sp = 1) => { for (let i = 0; i < max * 5 && !(await ev(cond)); i++) await S.rec(.2, sp); };
await pg.fill('#inName', '홍보'); for (let i = 0; i < 5; i++) { await pg.click('#wizNext'); await S.tick(300); }
await S.tick(1500);
await ev(() => { SKY.drone().defects = {}; });
await S.tag('SKYDRILL · 비행 전 절차');
await ev(() => document.getElementById('rulesOk') && (document.getElementById('rulesChk').checked = true, document.getElementById('rulesChk').onchange(), document.getElementById('rulesOk').click()));
await ev(() => { const H = SKY.PTS.H; SKY.G.walk.pos.set(H[0], 1.75, H[1] + 2.6); });
for (let i = 0; i < 40 && await ev(() => SKY.G.phase === 'walkDrone'); i++) await S.tick(250);
await ev(() => document.getElementById('btnBat')?.click()); for (let i = 0; i < 200 && await ev(() => SKY.G.phase === 'battery'); i++) await S.tick(250);
await ev(() => SKY.txPowerOn()); for (let i = 0; i < 200 && await ev(() => SKY.G.phase === 'tx'); i++) await S.tick(250);
for (let k = 0; k < 10; k++) { if (await ev(() => SKY.G.pre.sub === 'conn')) break; await ev(() => { const k = document.querySelector('#partList li.cur')?.dataset.i; const P = ['prop', 'motor', 'arm', 'frame', 'gps', 'skid', 'battery'][+k]; SKY.autoCheck(P); SKY.markPart('ok'); }); await S.tick(150); }
await ev(() => { SKY.autoCheck('battery'); SKY.markPart('ok'); });
for (let i = 0; i < 400 && !(await ev(() => SKY.G.pre.ready)); i++) await S.tick(250);
await say('GPS 확인 이상무'); await S.tick(500);
// 7) 조종자 위치로 — 보호 펜스
await say('조종자 위치로'); await S.cap('조종자 위치로 — 보호 펜스 안으로', 'ㄷ자 펜스: 전방·좌우 측방 보호, 높이 1.2m');
await ev(() => { const P = SKY.PTS.P; SKY.G.walk.pos.set(P[0], 1.75, P[1] + 4.5); SKY.G.walk.yaw = 0; SKY.G.walk.pitch = -.15; SKY.keys.KeyW = true; });
await until(() => SKY.G.phase !== 'walkP', 8); await ev(() => { SKY.keys.KeyW = false; }); await S.rec(1.5);
// 8) 비행장 안전점검
await S.cap('비행장 안전점검', '정면 → 인원 → 장애물 → 풍향·풍속 → 시정 → 날씨');
for (const t of ['비행장 정면', '인원 이상무', '장애물 이상무', '풍향 풍속 서풍 2미터', '시정 상태 이상무', '날씨 맑음']) { await say(t); await S.rec(1.1); }
await say('비행장 안전점검 이상무'); await S.cap('"비행장 안전점검 이상무" → 시동', ''); await S.rec(2);
await S.close();
