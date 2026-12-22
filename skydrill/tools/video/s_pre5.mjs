// 비행 전 절차 (느린 판): 준수사항 → 기체로 → 배터리 → 조종기 → 점검 클로즈업(결함 프롭) → 셀 체커 → GPS → 보호 펜스 → 안전점검
import { openSim } from './lib.mjs';
const S = await openSim('pre5', { rules: true, bg: 'snow', cone: 'neonO', mark: 'corps7', windSpd: 2, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a), say = t => ev(t => SKY.onHeard(t), t);
const until = async (cond, max, sp = 1) => { for (let i = 0; i < max * 5 && !(await ev(cond)); i++) await S.rec(.2, sp); };
await pg.fill('#inName', '홍보'); await ev(() => { window._r = Math.random; Math.random = () => .1; });
for (let i = 0; i < 5; i++) { await pg.click('#wizNext'); await S.tick(300); }
await ev(() => { Math.random = window._r; }); await S.tick(1500);
await ev(() => SKY.applyDefects({ prop: { idx: 2 } }));
await S.tag('SKYDRILL · 비행 전 절차');
await S.cap('비행 전, 조종자 준수사항부터', '교육생 전원이 읽고 확인해야 다음 단계로'); await S.rec(5);
await ev(() => { const c = document.getElementById('rulesChk'); c.checked = true; c.onchange(); }); await S.rec(.8); await ev(() => document.getElementById('rulesOk').click());
await ev(() => { const H = SKY.PTS.H; SKY.G.walk.pos.set(H[0] + .3, 1.75, H[1] + 7); SKY.G.walk.yaw = 0; SKY.G.walk.pitch = -.12; });
await say('비행준비'); await S.cap('"비행준비" — 조종기와 배터리를 들고 기체로', '실제 훈련장 절차 순서 그대로 · 단계마다 구호');
await ev(() => { SKY.keys.KeyW = true; }); await until(() => SKY.G.phase !== 'walkDrone', 10); await ev(() => { SKY.keys.KeyW = false; });
await say('배터리 장착'); await S.cap('배터리 장착'); await S.rec(1.2);
await ev(() => document.getElementById('btnBat')?.click()); await until(() => SKY.G.phase !== 'battery', 14); await S.rec(1);
await say('스틱 이상무 토글스위치 전방 조종기 전원 ON'); await S.cap('조종기 점검 후 전원 ON', '스틱 · 토글스위치 위치 확인 → 전원 버튼 두 개 → 부팅'); await S.rec(1.5);
await ev(() => SKY.txPowerOn()); await until(() => SKY.G.phase !== 'tx', 12); await S.rec(1.5);
const focus = (k, i, d, pitch) => ev(([k, i, d, pitch]) => { const I = SKY.G.insp, g = SKY.drone().parts[k][i].g; g.getWorldPosition(I.focus); I.dist = d; I.pitch = pitch; }, [k, i, d, pitch]);
await S.cap('기체 점검 — 부품을 눌러 확대하고 직접 만져 봅니다', '프롭 → 모터 → 암대 → 프레임 → GPS → 스키드 순서'); await S.rec(3.5);
await focus('prop', 0, .75, .55); await S.rec(1.2);
await S.cap('프롭을 손으로 돌려 회전·떨림 확인'); await ev(() => SKY.doCheck('prop', 0)); await S.rec(3.2);
await focus('prop', 2, .75, .55); await S.rec(1);
await S.cap('파손된 프롭 — 회전이 거칠고 떨림이 보입니다', '훈련마다 결함 부품이 무작위로 숨어 있어 직접 찾아내야 합니다'); await ev(() => SKY.doCheck('prop', 2)); await S.rec(4.5);
await ev(() => { SKY.autoCheck('prop'); SKY.markPart('bad'); }); await S.cap('"이상 있음" 판정 → 교체', '놓치면 디브리핑에 "비행 전 점검 미흡"으로 기록'); await S.rec(3.5);
await focus('motor', 1, .55, .7); await S.rec(1);
await S.cap('모터 — 발열 온도 · 고정나사 4개 확인'); await ev(() => SKY.doCheck('motor', 1)); await S.rec(3.8);
await S.cap('암대 · 메인프레임 · GPS · 스키드', '체결 상태와 나사 풀림까지 하나씩');
for (const k of ['motor', 'arm', 'frame', 'gps', 'skid']) { await ev(k => { SKY.autoCheck(k); SKY.markPart('ok'); }, k); await S.rec(.9); }
await say('배터리 연결'); await S.cap('셀 체커에 밸런스 케이블(7핀) 연결', '검정선(−)을 체커의 − 표시 쪽에 맞춰 꽂습니다');
await ev(() => SKY.doCheck('battery', 0)); await S.rec(1.8);
await ev(() => document.getElementById('ccConn').click()); await S.rec(4);
await S.cap('1셀 ~ 6셀 전압을 하나씩 확인', '만충 4.20V · 공칭 3.70V');
for (let i = 0; i < 6; i++) { await ev(() => document.querySelector('[data-cc=next]').click()); await S.rec(.7); }
await S.cap('교육생이 직접 판정 — 편차 0.03V 이상 · 3.30V 이하 셀이 있으면 사용 금지', ''); await S.rec(4);
await ev(() => { SKY.autoCheck('battery'); SKY.markPart('ok'); });
await S.cap('배터리 연결 → 기체 전원 → GPS 수신 대기', '후면 표시등 적색 점멸 → 녹색이면 연결 완료');
await until(() => SKY.G.pre.ready, 30, 2); await S.rec(1.5);
await say('GPS 확인 이상무'); await S.rec(1);
await say('조종자 위치로'); await S.cap('조종자 위치로 — 보호 펜스 안으로', 'ㄷ자 펜스: 전방·좌우 측방 보호, 높이 1.2m · 뒤로 돌아 들어감');
await ev(() => { const P = SKY.PTS.P; SKY.G.walk.pos.set(P[0], 1.75, P[1] + 4.5); SKY.G.walk.yaw = 0; SKY.G.walk.pitch = -.15; SKY.keys.KeyW = true; });
await until(() => SKY.G.phase !== 'walkP', 10); await ev(() => { SKY.keys.KeyW = false; }); await S.rec(2);
await S.cap('비행장 안전점검 — 구호로 하나씩', '정면 → 인원 → 장애물 → 풍향·풍속 → 시정 → 날씨');
for (const t of ['비행장 정면', '인원 이상무', '장애물 이상무', '풍향 풍속 서풍 2미터', '시정 상태 이상무', '날씨 맑음']) { await say(t); await S.rec(1.6); }
await say('비행장 안전점검 이상무'); await S.cap('"비행장 안전점검 이상무" → 이제 시동', ''); await S.rec(3);
await S.close();
