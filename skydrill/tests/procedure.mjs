// 구호표 순서 절차 확인: 비행준비 → 배터리 장착 → 조종기 ON → 기체점검 → 배터리 연결(셀체크) → GPS 확인 → 조종자 위치 → 비행장 안전점검 → 비행
// 이후 비행 후 절차(배터리 분리 → 조종기 OFF → 기체점검 → 퇴장 → 비행일지) → 디브리핑
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const OUT = process.env.OUT || '.';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(300000);
await p.addInitScript(() => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', windSpd: 2, windDir: 270, gust: 0, run: 'practice', baseAlt: 3, baseAsk: false })));
const errs = []; p.on('pageerror', e => errs.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '절차'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(1500); await p.evaluate(() => { SKY.G.dtMax = .25; });
const ph = () => p.evaluate(() => SKY.G.phase);
const log = [];
const say = t => p.evaluate(t => SKY.onHeard(t), t);
const shot = n => p.screenshot({ path: `${OUT}/proc_${n}.png` });
await say('비행준비'); log.push('walk ' + await ph());
// 기체 앞으로 순간 이동
await p.evaluate(() => { SKY.G.walk.pos.set(SKY.PTS.H[0] + 1.5, 1.6, SKY.PTS.H[1] + 2.4); });
for (let i = 0; i < 40 && await ph() === 'walkDrone'; i++) await p.waitForTimeout(250);
log.push('arrive ' + await ph()); await say('배터리 장착'); await p.waitForTimeout(600); await shot('1_mount');
await p.click('#btnBat');
for (let i = 0; i < 400 && await ph() === 'battery'; i++) await p.waitForTimeout(250);
log.push('after mount ' + await ph()); await say('스틱 이상무 토글스위치 전방 조종기 전원 ON'); await shot('2_tx');
await p.evaluate(() => SKY.txPowerOn());
for (let i = 0; i < 400 && await ph() === 'tx'; i++) await p.waitForTimeout(250);
log.push('after tx ' + await ph()); await say('1번 프롭 이상무'); await p.waitForTimeout(800); await shot('3_insp');
// 기체점검: 배터리 제외 모두
const parts = await p.evaluate(() => SKY.G.pre && 0);
for (let k = 0; k < 10; k++) {
  const cur = await p.evaluate(() => { const G = SKY.G; return G.pre.sub; });
  if (cur === 'conn') break;
  await p.evaluate(() => { const k = document.querySelector('#partList li.cur')?.dataset.i; const P = ['prop', 'motor', 'arm', 'frame', 'gps', 'skid', 'battery'][+k]; SKY.autoCheck(P); SKY.markPart('ok'); });
  await p.waitForTimeout(150);
}
log.push('sub ' + await p.evaluate(() => SKY.G.pre.sub)); await say('배터리 연결 1셀 6셀 이상무'); await p.waitForTimeout(400); await shot('4_conn');
await p.evaluate(() => { SKY.autoCheck('battery'); SKY.markPart('ok'); });
for (let i = 0; i < 80 && !(await p.evaluate(() => SKY.G.pre.power)); i++) await p.waitForTimeout(250);
log.push('power ' + await ph());
for (let i = 0; i < 240 && !(await p.evaluate(() => SKY.G.pre.ready)); i++) await p.waitForTimeout(250);
await shot('5_gps'); await say('GPS 확인 이상무');
await p.waitForTimeout(500); log.push('after gps ' + await ph()); await say('조종자 위치로');
await p.evaluate(() => { SKY.G.walk.pos.set(SKY.PTS.P[0], 1.6, SKY.PTS.P[1]); });
for (let i = 0; i < 40 && await ph() === 'walkP'; i++) await p.waitForTimeout(250);
log.push('at P ' + await ph()); await p.waitForTimeout(800); await shot('6_field');
const field = await p.evaluate(() => document.querySelector('#partList').innerText);
const yawP = await p.evaluate(() => +SKY.G.walk.yaw.toFixed(2)); log.push('yaw at P ' + yawP);
// 비행장 안전점검(풍향: windDir 270 = 좌측(서쪽)에서 불어옴, 전방=북 → 서풍)
for (const t of ['비행장 정면', '인원 이상무', '장애물 이상무', '풍향 풍속 서풍 2미터', '시정 상태 이상무', '날씨 맑음']) { await say(t); await p.waitForTimeout(250); }
log.push('field ans ' + await p.evaluate(() => Object.entries(SKY.G.pre.field.ans).map(([k, v]) => k + ':' + v.v + (v.ok ? '' : '✗')).join(',')));
await say('비행장 안전점검 이상무'); await p.waitForTimeout(500);
log.push('flight? ' + await ph());
const pre = await p.evaluate(() => SKY.G.pre.calls && Object.entries(SKY.G.pre.calls).map(([k, v]) => k + (v.manual ? '(btn)' : '')).join(','));
// 비행은 생략: 바로 비행 후 절차
await p.evaluate(() => { SKY.EX.active = false; SKY.startPostflight(); });
await p.waitForTimeout(800); await shot('7_post');
for (const t of ['배터리 분리', '조종기 오프', '기체점검 이상무', '조종자 퇴장', '비행일지 작성']) { await say(t); await p.waitForTimeout(400); }
await p.waitForTimeout(600); await shot('8_log');
const lg = await p.evaluate(() => SKY.G.flightLog);
await p.click('#btnLog'); await p.waitForTimeout(2500);
await p.evaluate(() => document.querySelector('.dbTabs button[data-tab=score]')?.click()); await p.waitForTimeout(800); await shot('9_debrief');
console.log(log.join('\n')); console.log('field:', field.replace(/\n/g, ' | ')); console.log('pre calls:', pre); console.log('log:', JSON.stringify(lg));
console.log('ERR', errs.join('\n') || '없음'); await b.close();
