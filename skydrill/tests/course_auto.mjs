// 1종 실기 6과제 전 코스 자동 비행(오토파일럿) → 100점 채점 확인
// 사용: node tests/course_auto.mjs [good|sloppy]   (서버: cd 저장소루트 && python3 -m http.server 8765)
// good   : 정답 경로·구호 모두 → 100점 기대
// sloppy : 구호 일부 누락, 삼각 상승 고도 부족, 원주 B지점 바깥으로, 비상착륙 2m 상승 생략 → 감점 확인
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const mode = process.argv[2] || 'good';
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(300000);
const CIR = process.env.CIR || 'cw';
await p.addInitScript((c) => localStorage.setItem('skydrill.cfg', JSON.stringify({ rules: false, gfx: 'low', windSpd: 1, gust: 0, run: c.run, baseAlt: 3, baseAsk: false, emg: 'off', cirDir: c.cir })), { cir: CIR, run: process.env.RUN || 'practice' });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName', '오토'); for (let i = 0; i < 5; i++) { await p.click('#wizNext'); await p.waitForTimeout(300); }
await p.waitForTimeout(1500);
const SIDE = process.env.SIDE || '', START = process.env.START ?? '';
const r = await p.evaluate(([mode, SIDE, START]) => {
  const { F, stick, G, EX, STEPS, PTS } = SKY; const sloppy = mode === 'sloppy', rules = mode === 'rules';
  speechSynthesis.speak = () => {};
  SKY.drone().defects = {}; const _r = Math.random; if (SIDE) Math.random = () => SIDE === 'FL' ? .9 : .1; if (START !== '') SKY.startSegPractice(+START); else { G.pre.power = true; SKY.beginFlight(); } G.paused = true; Math.random = _r;
  const ac = SKY.drone().ac, dt = 1 / 30, log = [];
  const P = k => ({ x: PTS[k][0], z: PTS[k][1] });
  const hdg = () => ((-F.yaw * 180 / Math.PI) % 360 + 360) % 360;
  const say = t => SKY.onHeard(t);
  let s = null, si = -1, phase = 0, t0 = 0, said = {};
  const base = EX.baseAlt, tP = id => id === 'peak' ? base + 7.5 : id === '+2' ? base + 2 : base;
  function fly(tx, ty, tz, head, vmax = 2) {
    // 수평: 목표까지 속도 명령 → GPS: 스틱=속도/maxH, ATTI: 속도 오차 PD
    const dx = tx - F.pos.x, dz = tz - F.pos.z, d = Math.hypot(dx, dz);
    const sp = Math.min(vmax, d * .8), vx = d > 1e-3 ? dx / d * sp : 0, vz = d > 1e-3 ? dz / d * sp : 0;
    const fwx = -Math.sin(F.yaw), fwz = -Math.cos(F.yaw), rtx = Math.cos(F.yaw), rtz = -Math.sin(F.yaw);
    let ax, az;
    if (F.mode === 'GPS') { ax = vx / ac.maxH; az = vz / ac.maxH; }
    else { ax = (vx - F.vel.x) * 1.2 / ac.accel; az = (vz - F.vel.z) * 1.2 / ac.accel; }
    const cl = v => Math.max(-.8, Math.min(.8, v));
    stick.pit = cl(ax * fwx + az * fwz); stick.rol = cl(ax * rtx + az * rtz);
    const dy = ty - F.pos.y; const vy = Math.max(-1.2, Math.min(1.5, dy * 1.2));
    stick.thr = vy >= 0 ? (vy / ac.maxUp) * .9 + (vy > .02 ? .1 : 0) : (vy / ac.maxDn) * .9 - (vy < -.02 ? .1 : 0);
    stick.thr = cl(stick.thr);
    if (head != null) { const e = ((head - hdg() + 540) % 360) - 180; stick.yaw = cl(e / 40); } else stick.yaw = 0;
    return { d, dy: Math.abs(dy), dh: head == null ? 0 : Math.abs(((head - hdg() + 540) % 360) - 180) };
  }
  let T = 0, circA = null;
  while (T < 900 && EX.active && !F.crashed) {
    const cs = EX.cur(); if (!cs) break;
    if (EX.i !== si) { si = EX.i; s = cs; phase = 0; t0 = T; said = {}; circA = null; log.push(`${T.toFixed(0)}s ${s.id}`); }
    const once = (k, txt, skip) => { if (!said[k]) { said[k] = 1; if (!skip) say(txt); } };
    const skipCall = sloppy && (s.id === 'hv3' || s.id === 'tri4');
    stick.pit = stick.rol = stick.yaw = 0; stick.thr = 0;
    if (T - t0 > .5) once('c', s.call[0], skipCall);
    if (s.type === 'arm') { if (T - t0 > 1 && !F.armed) SKY.toggleArm(); }
    else if (s.type === 'callout') { if (T - t0 > 1) once('k', '전 후 좌 우 좌측면 우측면 기체점검 이상무'); }
    else if (s.type === 'mode') { if (T - t0 > 1.5 && F.mode !== 'ATTI') SKY.toggleMode(); }
    else if (s.type === 'takeoff') {
      if (s.atti && T - t0 > 1 && !F.armed) { if (F.mode !== 'ATTI') SKY.toggleMode(); SKY.toggleArm(); }
      if (F.armed && T - t0 > 1) { const tp = P(s.target); const e = fly(tp.x, base, tp.z, 0); if (e.dy < .15 && e.d < .3) once('s', '정지'); }
    } else if (s.type === 'land') {
      const tp = P(s.target);
      if (s.from && !said.lat) { // 비상: 대각선으로 내려가며 F 상공 1m까지, 그 뒤 수직 착륙
        const fp = P(s.from), L = Math.hypot(tp.x - fp.x, tp.z - fp.z), u = Math.min(1, Math.max(0, 1 - Math.hypot(tp.x - F.pos.x, tp.z - F.pos.z) / L));
        const yA = tP(s.fromAlt), ty = yA + (0.6 - yA) * Math.min(1, u + .15);
        const e = fly(tp.x, ty, tp.z, null, 2); if (e.d < .2) said.lat = 1;
      } else { const e = fly(tp.x, -1, tp.z, null, 1); }
      if (F.landed && F.armed && EX.st.td) { once('s', '정지'); if (T - t0 > 1 && !said.off) { said.off = 1; SKY.toggleArm(); } }
    } else { // stop
      const tp = P(s.target); let ty = s.alt === 'peak' ? (sloppy ? base + 5.7 : base + 7.5) : s.alt === '+2' ? (sloppy ? base + .6 : base + 2) : base;
      if (sloppy && s.id === 'em1' && !said.skipem) { said.skipem = 1; }
      let e;
      if (s.loop) {
        // 원주: A 중심 반지름 7.5 시계방향(H→B→C→D→H), 기수=진행 방향
        const cx = PTS.A[0], cz = PTS.A[1];
        const a = Math.atan2(F.pos.z - cz, F.pos.x - cx); if (circA == null) circA = { a0: a, acc: 0, last: a };
        let da = a - circA.last; da = Math.atan2(Math.sin(da), Math.cos(da)); circA.acc += da; circA.last = a;
        const R = sloppy && Math.abs(circA.acc) > .5 && Math.abs(circA.acc) < 2.0 ? 9.3 : 7.5;
        if (Math.abs(circA.acc) < Math.PI * 2 - .25) {
          const an = a + .35 * (EX.cirDir === 'ccw' ? -1 : 1);   // 화면 좌표: x 오른쪽, z 아래(조종자쪽) → H(0,7.5)에서 B(-7.5,0)로 = 각도 증가
          const tx = cx + Math.cos(an) * R, tz = cz + Math.sin(an) * R;
          const tg = Math.atan2(tz - F.pos.z, tx - F.pos.x); const want = ((Math.atan2(Math.cos(tg) * 1, -Math.sin(tg)) * 180 / Math.PI) + 360) % 360;
          e = fly(tx, ty, tz, (( Math.atan2(tx - F.pos.x, -(tz - F.pos.z)) * 180 / Math.PI) + 360) % 360, 1.8);
        } else e = fly(tp.x, ty, tp.z, s.head);
      } else if (s.path === 'line' && s.from) {
        const fp = P(s.from), L = Math.hypot(tp.x - fp.x, tp.z - fp.z);
        const u = Math.min(1, Math.max(0, 1 - Math.hypot(tp.x - F.pos.x, tp.z - F.pos.z) / L));
        const yA = s.fromAlt ? tP(s.fromAlt) : base; const ey = yA + (ty - yA) * Math.min(1, s.ang ? u + .03 : u + .12);
        e = fly(tp.x, ey, tp.z, s.head, s.ang ? 1.1 : 2);
      } else if (sloppy && s.rise && T - t0 > 3) { const f = P(STEPS[EX.i + 1].target); e = fly(f.x, base, f.z, null, 2); }
      else e = fly(tp.x, ty, tp.z, s.head, 1.5);
      if (e.d < .35 && e.dy < .3 && e.dh < 3) once('s', '정지', skipCall && false);
    }
    if (rules) {   // 교관 기준 검증: 이동 중 2.5초 멈춤(hv1·tri1), 러더 최대(hv2), 이착륙장보다 조종자 쪽으로(cir0 끝)
      const u = T - t0;
      if ((s.id === 'hv1' || s.id === 'tri1') && u > 1.6 && u < 4.4) { stick.pit = stick.rol = 0; stick.thr = 0; F.vel.x *= .5; F.vel.z *= .5; }
      if (s.id === 'hv2' && u > 1 && u < 2.6) stick.yaw = -1;
      if (s.id === 'cir0' && u > 1 && F.pos.z > 5 && !said.safe) { stick.pit = -.6; if (F.pos.z > 9.2) said.safe = 1; }
    }
    if (mode === 'edge') {   // 2026-12-20 규칙 검증: 정지 5초 전에 움직임(hv1), ATTI 이륙 중 2.6초 멈춤(na1), 자세모드 미리 전환(na0 전)
      const st = EX.st;
      if (s.id === 'hv1' && st.holding && st.holdT > 2 && !said.early) { said.early = T; log.push('EARLY'); }
      if (said.early && s.id === 'hv1' && T - said.early < .9) { stick.pit = .7; }
      if (s.id === 'em2' && EX.cur()?.id === 'em2' && F.landed && F.armed && EX.st.td && F.mode !== 'ATTI' && !said.preA) { said.preA = 1; SKY.toggleMode(); log.push('PRE-ATTI'); }
      if (s.id === 'na1' && F.armed && F.pos.y > 1 && !said.na1p) { said.na1p = T; log.push('NA1-PAUSE'); }
      if (said.na1p && s.id === 'na1' && T - said.na1p < 2.6) { stick.pit = stick.rol = stick.thr = 0; F.vel.set(0, 0, 0); }
    }
    SKY.physicsStep(dt); EX.update(dt); SKY.REC.tick(dt); G.t += dt; T += dt;
  }
  const SC = EX.score();
  return { faults: EX.faults.filter(f => !f.ded).map(f => f.text).slice(0, 6), side: EX.fSide, cir: EX.cirDir, T: T.toFixed(0), crashed: F.crashed, active: EX.active, total: SC.total, pass: SC.pass,
    cats: SC.cats.map(c => `${c.n} ${c.got}/${c.pts}${c.complete ? '' : '(미완)'} ` + c.items.filter(x => x.hit).map(x => `[−${x.p} ${x.n}: ${x.hit.v || ''}]`).join(' ')),
    res: EX.results.map(r => `${r.id}:${r.g}`).join(' '), hv1: JSON.stringify((EX.results.find(r => r.id === 'hv1')?.items || []).filter(x => /5초|정지/.test(x.l)).map(x => x.l + '=' + x.v)), log: log.join(' | ') };
}, [mode, SIDE, START]);
console.log(JSON.stringify(r, null, 1));
const OUT = process.env.OUT || '.';
if (START !== '') { await p.evaluate(() => { SKY.G.paused = false; }); await p.waitForTimeout(2500); console.log('PRAC:', (await p.evaluate(() => document.getElementById('pracBox').innerText)).replace(/\n+/g, ' | ')); await p.screenshot({ path: `${OUT}/prac_${START}.png` }); console.log('ERR', errs.join('\n') || '없음'); await b.close(); process.exit(0); }
await p.evaluate(() => { SKY.G.paused = false; SKY.G.dtMax = .25; });
for (let i = 0; i < 40 && await p.evaluate(() => SKY.G.phase) !== 'post'; i++) await p.waitForTimeout(250);
console.log('phase after course:', await p.evaluate(() => SKY.G.phase));
for (let i = 0; i < 6; i++) { if (await p.$('#btnPost')) await p.click('#btnPost'); await p.waitForTimeout(400); }
await p.screenshot({ path: `${OUT}/course_${mode}_log.png` });
console.log('log:', JSON.stringify(await p.evaluate(() => SKY.G.flightLog)));
await p.click('#btnLog'); await p.waitForTimeout(3000);
await p.evaluate(() => document.querySelector('.dbTabs button[data-tab=score]')?.click()); await p.waitForTimeout(800);
await p.screenshot({ path: `${OUT}/course_${mode}_score.png` });
await p.evaluate(() => document.querySelector('.dbTabs button[data-tab=seg]')?.click()); await p.waitForTimeout(800);
await p.screenshot({ path: `${OUT}/course_${mode}_seg.png` });
await p.evaluate(() => document.querySelector('.dbTabs button[data-tab=score]')?.click()); await p.waitForTimeout(1200);
console.log('pins:', JSON.stringify(await p.evaluate(() => { const ps = [...document.querySelectorAll('#pins .pin')].filter(e => e.style.display !== 'none'); return { shown: ps.length, mini: ps.filter(e => e.classList.contains('mini')).length }; })));
await p.screenshot({ path: `${OUT}/course_${mode}_pins.png` });
console.log('ERR', errs.join('\n') || '없음'); await b.close();
