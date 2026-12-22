// 페이지 안에서 실행: 1종 코스 자동 비행(정답 비행). SKY.G.hook = dt => AP.step(dt)
window.AP = (() => {
  const { F, stick, EX, PTS } = SKY; const ac = () => SKY.drone().ac;
  const P = k => ({ x: PTS[k][0], z: PTS[k][1] });
  const hdg = () => ((-F.yaw * 180 / Math.PI) % 360 + 360) % 360;
  const say = t => SKY.onHeard(t);
  let s = null, si = -1, t0 = 0, said = {}, T = 0, circA = null, chk = 0;
  const base = () => EX.baseAlt ?? 3, tP = id => id === 'peak' ? base() + 7.5 : id === '+2' ? base() + 2 : base();
  function fly(tx, ty, tz, head, vmax = 2) {
    const dx = tx - F.pos.x, dz = tz - F.pos.z, d = Math.hypot(dx, dz);
    const sp = Math.min(vmax, d * .8), vx = d > 1e-3 ? dx / d * sp : 0, vz = d > 1e-3 ? dz / d * sp : 0;
    const fwx = -Math.sin(F.yaw), fwz = -Math.cos(F.yaw), rtx = Math.cos(F.yaw), rtz = -Math.sin(F.yaw);
    let ax, az; const A = ac();
    if (F.mode === 'GPS') { ax = vx / A.maxH; az = vz / A.maxH; } else { ax = (vx - F.vel.x) * 1.2 / A.accel; az = (vz - F.vel.z) * 1.2 / A.accel; }
    const cl = v => Math.max(-.8, Math.min(.8, v));
    stick.pit = cl(ax * fwx + az * fwz); stick.rol = cl(ax * rtx + az * rtz);
    const dy = ty - F.pos.y; const vy = Math.max(-1.2, Math.min(1.5, dy * 1.2));
    stick.thr = cl(vy >= 0 ? (vy / A.maxUp) * .9 + (vy > .02 ? .1 : 0) : (vy / A.maxDn) * .9 - (vy < -.02 ? .1 : 0));
    if (head != null) { const e = ((head - hdg() + 540) % 360) - 180; stick.yaw = cl(e / 40); } else stick.yaw = 0;
    return { d, dy: Math.abs(dy), dh: head == null ? 0 : Math.abs(((head - hdg() + 540) % 360) - 180) };
  }
  function step(dt) {
    if (!EX.active || F.crashed) return;
    const cs = EX.cur(); if (!cs) return;
    if (EX.i !== si) { si = EX.i; s = cs; t0 = T; said = {}; circA = null; chk = 0; }
    const once = (k, txt) => { if (!said[k]) { said[k] = 1; say(txt); } };
    stick.pit = stick.rol = stick.yaw = 0; stick.thr = 0;
    const u = T - t0;
    if (u > .6 && s.type !== 'callout') once('c', s.call[0]);
    if (s.type === 'arm') { if (u > 1.6 && !F.armed) SKY.toggleArm(); }
    else if (s.type === 'callout') {   // 조종기 스틱으로 전·후·좌·우·좌측면·우측면 살짝 → 자동 체크
      const seq = [['pit', .35], ['pit', -.35], ['rol', -.35], ['rol', .35], ['yaw', -.35], ['yaw', .35]];
      const k = Math.floor((u - .8) / .7); if (u > .8 && k < 6 && ((u - .8) % .7) < .35) stick[seq[k][0]] = seq[k][1];
      if (u > 6.5) once('k', '이륙 후 기체점검 이상무');
    }
    else if (s.type === 'mode') { if (u > 1.5 && F.mode !== 'ATTI') SKY.toggleMode(); }
    else if (s.type === 'takeoff') {
      if (s.atti && u > 1 && !F.armed) { if (F.mode !== 'ATTI') SKY.toggleMode(); SKY.toggleArm(); }
      if (F.armed && u > 1.2) { const tp = P(s.target); const e = fly(tp.x, base(), tp.z, 0, 2);
        if (e.dy < .15 && e.d < .3) { if (s.id === 'takeoff' && EX.askBase && !EX._baseSet && EX.st.near && EX.st.stillT >= 1.2) SKY.flowBase(true); else once('s', '정지'); } }
    } else if (s.type === 'land') {
      const tp = P(s.target);
      if (s.from && !said.lat) { const fp = P(s.from), L = Math.hypot(tp.x - fp.x, tp.z - fp.z), w = Math.min(1, Math.max(0, 1 - Math.hypot(tp.x - F.pos.x, tp.z - F.pos.z) / L));
        const yA = tP(s.fromAlt), ty = yA + (0.6 - yA) * Math.min(1, w + .15); const e = fly(tp.x, ty, tp.z, null, 2); if (e.d < .2) said.lat = 1; }
      else fly(tp.x, -1, tp.z, null, 1);
      if (F.landed && F.armed && EX.st.td) { once('s', '정지'); if (u > 1 && !said.off && T - (said.offT ??= T) > 1.2) { said.off = 1; SKY.toggleArm(); } }
    } else {
      const O = (window.AP_OFF || {})[s.id] || {}; const tp0 = P(s.target), tp = { x: tp0.x + (O.dx || 0), z: tp0.z + (O.dz || 0) }, ty = (s.alt === 'peak' ? 10 : s.alt === '+2' ? base() + 2 : base()) + (O.dy || 0); let e;
      if (s.loop) {
        const cx = PTS.A[0], cz = PTS.A[1], a = Math.atan2(F.pos.z - cz, F.pos.x - cx); if (circA == null) circA = { acc: 0, last: a };
        let da = a - circA.last; da = Math.atan2(Math.sin(da), Math.cos(da)); circA.acc += da; circA.last = a;
        if (Math.abs(circA.acc) < Math.PI * 2 - .25) { const an = a + .35 * (EX.cirDir === 'ccw' ? -1 : 1), tx = cx + Math.cos(an) * 7.5, tz = cz + Math.sin(an) * 7.5;
          e = fly(tx, ty, tz, ((Math.atan2(tx - F.pos.x, -(tz - F.pos.z)) * 180 / Math.PI) + 360) % 360, 1.8); }
        else e = fly(tp.x, ty, tp.z, s.head);
      } else if (s.path === 'line' && s.from) {
        const fp = P(s.from), L = Math.hypot(tp.x - fp.x, tp.z - fp.z), w = Math.min(1, Math.max(0, 1 - Math.hypot(tp.x - F.pos.x, tp.z - F.pos.z) / L));
        const yA = s.fromAlt ? tP(s.fromAlt) : base(); e = fly(tp.x, yA + (ty - yA) * Math.min(1, s.ang ? w + .03 : w + .12), tp.z, s.head, s.ang ? 1.1 : 2);
      } else e = fly(tp.x, ty, tp.z, s.head, 1.5);
      if (e.d < .35 && e.dy < .3 && e.dh < 3) once('s', '정지');
    }
    T += dt;
  }
  return { step, get T() { return T; } };
})();
