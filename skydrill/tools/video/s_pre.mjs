// 장면 묶음 1: 비행 전 절차 (준수사항 → 기체로 → 배터리 장착 → 조종기 ON → 기체점검 → 셀 체커 → GPS → 조종자 위치 → 비행장 안전점검)
import { openSim } from './lib.mjs';
const S = await openSim('pre', { rules: true, bg: process.env.BG || 'snow', cone: 'neonO', mark: 'corps7', windSpd: 2, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a), say = t => ev(t => SKY.onHeard(t), t);
const until = async (cond, max, sp = 1) => { for (let i = 0; i < max * 5 && !(await ev(cond)); i++) await S.rec(.2, sp); };
await pg.fill('#inName', '홍보'); for (let i = 0; i < 5; i++) { await pg.click('#wizNext'); await S.tick(300); }
await S.tick(1500);
await ev(() => { SKY.drone().defects = {}; });
await S.tag('SKYDRILL · 비행 전 절차');
// 1) 조종자 준수사항
await S.cap('비행 전, 조종자 준수사항부터', '교육생 전원이 읽고 확인'); await S.rec(3.5);
await ev(() => { const c = document.getElementById('rulesChk'); c.checked = true; c.onchange(); }); await S.rec(.6); await ev(() => document.getElementById('rulesOk').click());
// 2) 기체로 걸어가기
await ev(() => { const H = SKY.PTS.H; SKY.G.walk.pos.set(H[0] + .3, 1.75, H[1] + 7); SKY.G.walk.yaw = 0; SKY.G.walk.pitch = -.12; SKY.drone().defects = {}; });
await say('비행준비'); await S.cap('"비행준비" — 조종기와 배터리를 들고 기체로', '실제 훈련장 절차 순서 그대로');
await ev(() => { SKY.keys.KeyW = true; }); await until(() => SKY.G.phase !== 'walkDrone', 8); await ev(() => { SKY.keys.KeyW = false; });
await ev(() => { SKY.drone().defects = {}; });
// 3) 배터리 장착
await say('배터리 장착'); await S.cap('배터리 장착', ''); await S.rec(.8);
await ev(() => document.getElementById('btnBat')?.click()); await until(() => SKY.G.phase !== 'battery', 12);
// 4) 조종기 전원 ON
await say('스틱 이상무 토글스위치 전방 조종기 전원 ON'); await S.cap('조종기 점검 후 전원 ON', '스틱 · 토글스위치 위치 확인 → 부팅'); await S.rec(.8);
await ev(() => SKY.txPowerOn()); await until(() => SKY.G.phase !== 'tx', 10); await S.rec(.5);
// 5) 기체 점검 — 실제 점검 동작
await ev(() => { SKY.drone().defects = {}; });
await S.cap('기체 점검 — 프롭을 직접 돌려 파손·떨림 확인', '부품을 눌러 확대 · 드래그로 돌려보기');
for (const i of [0, 1, 2]) { await ev(i => SKY.doCheck('prop', i), i); await S.rec(1.0); }
await ev(() => { SKY.autoCheck('prop'); SKY.markPart('ok'); }); await S.rec(1.2);
await S.cap('모터 — 발열 온도 · 고정나사 4개 확인', '');
for (const i of [0, 1]) { await ev(i => SKY.doCheck('motor', i), i); await S.rec(1.4); }
await ev(() => { SKY.autoCheck('motor'); SKY.markPart('ok'); }); await S.rec(1);
await S.cap('암대 · 메인프레임 · GPS · 스키드', '체결 상태와 나사 풀림까지 하나씩');
for (const k of ['arm', 'frame', 'gps', 'skid']) { await ev(k => { const n = { arm: 6, frame: 1, gps: 1, skid: 2 }[k]; for (let i = 0; i < Math.min(2, n); i++) SKY.doCheck(k, i); }, k); await S.rec(1.3); await ev(k => { SKY.autoCheck(k); SKY.markPart('ok'); }, k); await S.rec(.4); }
// 6) 배터리 셀 점검 — 밸런스 케이블 연결
await say('배터리 연결'); await S.cap('셀 체커에 밸런스 케이블 연결', '검정선(−)을 체커의 − 표시 쪽에 맞춰');
await ev(() => SKY.doCheck('battery', 0)); await S.rec(1.5);
await ev(() => document.getElementById('ccConn').click()); await S.rec(3.2);
await S.cap('1셀 ~ 6셀 전압 확인', '편차 0.03V 이상 · 3.30V 이하 셀 → 사용 금지');
for (let i = 0; i < 6; i++) { await ev(() => document.querySelector('[data-cc=next]').click()); await S.rec(.45); }
await S.rec(2.2);
await ev(() => { SKY.autoCheck('battery'); SKY.markPart('ok'); });
await S.cap('배터리 연결 → 기체 전원 · GPS 수신 대기', '후면 표시등 적색 점멸 → 녹색');
await until(() => SKY.G.pre.ready, 30, 3); await S.rec(1);
await say('GPS 확인 이상무'); await S.rec(.8);
// 7) 조종자 위치로 — 보호 펜스
await say('조종자 위치로'); await S.cap('조종자 위치로 — 보호 펜스 안으로', 'ㄷ자 펜스: 전방·좌우 측방 보호, 높이 1.2m');
await ev(() => { const P = SKY.PTS.P; SKY.G.walk.pos.set(P[0] + 2.6, 1.75, P[1] + 2.2); SKY.G.walk.yaw = Math.atan2(2.6, 2.2); SKY.G.walk.pitch = -.15; SKY.keys.KeyW = true; });
await until(() => SKY.G.phase !== 'walkP', 8); await ev(() => { SKY.keys.KeyW = false; }); await S.rec(1.5);
// 8) 비행장 안전점검
await S.cap('비행장 안전점검', '정면 → 인원 → 장애물 → 풍향·풍속 → 시정 → 날씨');
for (const t of ['비행장 정면', '인원 이상무', '장애물 이상무', '풍향 풍속 서풍 2미터', '시정 상태 이상무', '날씨 맑음']) { await say(t); await S.rec(1.1); }
await say('비행장 안전점검 이상무'); await S.cap('"비행장 안전점검 이상무" → 시동', ''); await S.rec(2);
await S.close();
