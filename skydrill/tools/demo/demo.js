/* ---------- 1종 시범 비행: 단계마다 멈춰 설명 → 시범 기체가 실제 평가 속도로 실행 (tools/demo/build.py 로 삽입) ---------- */
const DEMO = {
  vH: 1.5, vV: 1, vYaw: rad(30), L: [], i: 0, auto: true, view: 'auto',
  list() {
    const base = this.base, c = cfg.cirDir === 'ccw' ? 'ccw' : 'cw'; setFSide('FL'); setCirDir(c);
    const P = (t, d, f, dist, bat, led) => ({ pre: 1, t, d, f, dist, bat, led });
    const L = [
      P('조종자 준수사항을 확인했습니다', '이제 비행 전 점검부터 착륙까지 한 번 보여 드립니다. 단계마다 화면이 멈추고 설명이 나온 뒤 실행됩니다.', 'body', 4, 0, 0),
      P('비행 전 점검 ① 배터리 장착', '배터리를 기체에 끼우고 고정 장치를 잠급니다. 흔들어서 움직이지 않는지 확인합니다. <b>전원은 아직 연결하지 않습니다.</b>', 'bat', 1.7, 1, 0),
      P('비행 전 점검 ② 조종기 ON', '<b>조종기를 기체보다 먼저 켭니다.</b> 조종기 배터리, 비행 모드(GPS), 스틱이 가운데 있는지 확인합니다.', 'body', 3.4, 1, 0),
      P('비행 전 점검 ③ 프로펠러와 모터', '1번부터 6번까지 차례로 봅니다. 프로펠러의 <b>금·깨짐·휨</b>과 조임, 모터의 이물질과 걸림, 볼트 풀림을 확인합니다.', 'prop', 1.1, 1, 0),
      P('비행 전 점검 ④ 암대·프레임·GPS·스키드', '암대가 완전히 펴져 잠겼는지, 메인프레임에 금이 없는지, GPS 안테나와 스키드가 단단히 고정됐는지 확인합니다.', 'arm', 1.7, 1, 0),
      P('비행 전 점검 ⑤ 셀 전압 확인 · 배터리 연결', '셀 체커로 1~6셀을 확인합니다. <b>셀 사이 차이가 0.03V 이상이거나 3.3V 이하이면 비행하지 않습니다.</b> 이상이 없으면 커넥터를 연결합니다.', 'bat', 1.5, 1, 1),
      P('비행 전 점검 ⑥ GPS 확인 · 조종자 위치로', 'LED와 위성 수를 확인한 뒤 조종자 위치로 이동합니다. 비행장 정면을 바라보고 <b>인원·장애물, 풍향·풍속, 시정, 날씨</b> 이상 무를 구호합니다.', 'field', 0, 1, 1),
    ];
    const T = {
      arm: ['시동을 걸고 <b>프로펠러 6개가 모두 정상으로 도는지</b> 확인합니다. 하나라도 늦거나 소리가 이상하면 바로 시동을 끕니다.'],
      takeoff: [`기준고도는 <b>3~5m 사이에서 조종자가 정합니다.</b> 여기서는 ${base}m로 합니다. 이후 고도는 기준고도에서 <b>±1m</b> 안이면 합격입니다.`],
      check: ['앞뒤, 좌우로 조금씩 움직이고 <b>좌측면, 우측면</b> 러더를 확인합니다. 이상이 없으면 기수를 정렬하고 정지 5초를 지킵니다.'],
      hv1: ['전방 중앙 라바콘까지 이동합니다. 멈춘 곳이 <b>라바콘에서 앞뒤·좌우 ±1m</b>, 기준고도 ±1m 안이어야 합니다. 정지 구호 후 <b>5초를 다 채웁니다.</b>'],
      hv2: ['제자리에서 기수를 왼쪽으로 90도 돌립니다. 정지했을 때 각도가 <b>±5도</b>를 넘으면 감점입니다. 도는 동안 위치와 고도도 지킵니다.'],
      hv3: ['오른쪽으로 180도 돌립니다. <b>도는 중에 멈추면 "기동간 정지"</b>로 감점되니 일정한 속도로 한 번에 돌립니다.'],
      hv4: ['기수를 다시 전방으로 맞춥니다. 여기까지가 공중정지비행입니다.'],
      tri1: ['오른쪽 3번 라바콘까지 수평으로 이동합니다. 고도를 유지하고 <b>경로에서 ±1m</b>를 벗어나지 않습니다.'],
      tri2: [`중앙 상공으로 <b>45도 각도</b>를 지키며 올라갑니다. 꼭대기는 기준고도 +7.5m, 여기서는 ${base + 7.5}m입니다. 에일러론과 스로틀을 같은 비율로 씁니다.`],
      tri3: ['왼쪽 1번 라바콘으로 45도를 지키며 내려옵니다. 마지막에 고도가 기준고도 아래로 처지지 않게 미리 받쳐 줍니다.'],
      tri4: ['중앙 호버링 위치로 돌아와 정지합니다. 삼각비행이 끝났습니다.'],
      cir0: ['이착륙장 상공으로 물러나 정지합니다. <b>이착륙장보다 조종자 쪽으로 들어오면</b> 안전거리 위반입니다.'],
      cir1: [`출발하기 전에 기수를 진행 방향으로 돌립니다. 스키드 방향이 ${CIR.start}도에서 ±5도 안이어야 합니다.`],
      cir2: ['반지름 7.5m 원을 그립니다. 라바콘을 지날 때마다 <b>위치 ±1m, 기수 ±5도</b>를 봅니다. 러더와 엘리베이터를 일정하게 유지하고 중간에 멈추지 않습니다.'],
      cir3: ['기수를 전방으로 맞추고 정지합니다. 원주비행이 끝났습니다.'],
      em1: [`비상조작입니다. 기준고도에서 <b>2m 더 올라가</b> ${base + 2}m에 도달합니다.`],
      em2: ['"비상" 구호 후 비상착륙장으로 <b>대각선으로 신속하게</b> 내려갑니다. 지면 가까이에서 속도를 줄여 부드럽게 내리고 시동을 끕니다. 중간에 멈추면 감점입니다.'],
      na0: ['정상접근은 <b>자세모드(ATTI)</b>로 합니다. 전환을 확인하고 구호합니다. 자세모드는 위치를 스스로 잡지 않아 바람에 밀립니다.'],
      na1: ['시동을 걸고 기준고도까지 올라가 정지합니다. 올라가는 중에 2초 넘게 멈추면 감점입니다.'],
      na2: ['이착륙장 상공으로 이동합니다. 자세모드에서는 도착하기 전에 <b>반대쪽 스틱으로 미리 속도를 줄여야</b> 제자리에 멈춥니다.'],
      na3: ['이착륙장 한가운데에 천천히 내려앉고 시동을 끕니다. 수고하셨습니다.'],
    };
    let cur = { x: PTS.H[0], y: 0, z: PTS.H[1], yaw: 0 }, armed = false, mode = 'GPS';
    STEPS.forEach(s => {
      const P = idealPath(s, cur, base), it = { s, t: s.name, d: T[s.id][0], call: s.call[0], P, from: cur, armed, mode, act: [] }, A = it.act, e = P[P.length - 1];
      if (s.atti && s.type === 'takeoff') A.push(['arm', 1], ['wait', 2]);
      if (s.type === 'arm') A.push(['arm', 1], ['wait', 5]);
      else if (s.type === 'mode') A.push(['mode', 'ATTI'], ['wait', 3]);
      else if (s.type === 'callout') {
        const q = (dx, dz, y) => ({ x: cur.x + dx, y: cur.y, z: cur.z + dz, yaw: cur.yaw + rad(y || 0) }), o = q(0, 0);
        [['전', q(0, -1)], ['후', q(0, 1)], ['', o], ['좌', q(-1, 0)], ['우', q(1, 0)], ['', o], ['좌측면', q(0, 0, 90)], ['우측면', q(0, 0, -90)], ['기수 정렬', o]].reduce((a, [n, b]) => { A.push(['cap', n], ['go', [a, b]]); return b; }, o);
        A.push(['cap', '이상 무'], ['hold', 5]);
      } else {
        A.push(['go', P]); if (s.type === 'land') A.push(['wait', 1], ['arm', 0], ['wait', 2.5]); else A.push(['hold', s.hold && s.hold < 5 ? 2 : 5]);
      }
      L.push(it); if (s.type === 'arm' || (s.atti && s.type === 'takeoff')) armed = true; if (s.type === 'land') armed = false; if (s.type === 'mode') mode = 'ATTI';
      cur = { x: e.x, y: e.y, z: e.z, yaw: e.yaw };
    });
    return L;
  },
  start(from) {
    this.from = from; PRAC.on = true; $('setup').classList.add('hidden'); startSession(); PRAC.on = false; PRAC.fresh = true;
    speechSynthesis?.cancel?.(); G.paused = false; drone.defects = {}; this.base = cfg.baseAlt || TOL.baseDef; this.L = this.list(); this.view = 'auto'; this.cam = null;
    if (tx) tx.root.visible = false; if (CORR.grp) CORR.grp.visible = false;
    if (!this.g) { this.g = new THREE.Group(); scene.add(this.g); }
    G.phase = 'demo'; hideHUD(); $('demoBox').classList.remove('hidden'); this.go(0);
  },
  clear() { this.g?.children.slice().forEach(m => { m.geometry.dispose(); m.material.dispose(); this.g.remove(m); }); },
  end(next) {
    speechSynthesis?.cancel?.(); this.clear(); $('demoBox').classList.add('hidden'); $('demoCnt').textContent = ''; motorSound(0); resetFlight(); drone.rpm = 0;
    if (next) { G.skipRules = this.from === 'rules'; startSession(); } else goSetup();
  },
  bat(on, led) {
    const B = drone.parts.bay;
    if (on) { drone.parts.slot.attach(battery.g); battery.g.position.set(0, 0, 0); battery.g.rotation.set(0, 0, 0); B.latch.rotation.z = 0; }
    else { scene.attach(battery.g); battery.g.rotation.set(0, 0, 0); battery.g.position.set(PTS.H[0] + drone.ac.armLen + .55, 0, PTS.H[1] + .3); }
    if (led) { B.lead.position.copy(B.leadOn); layCable(B); } setLeds(!!led);
  },
  go(i) {
    if (i >= this.L.length) return this.fin(); this.i = i = Math.max(0, i); const it = this.L[i], n = this.L.length; this.k = 0; this.ak = null; this.play = false; this.over = false; this.clear();
    const p = it.from || { x: PTS.H[0], y: 0, z: PTS.H[1], yaw: 0 }; F.pos.set(p.x, p.y, p.z); F.yaw = p.yaw; F.vel.set(0, 0, 0); F.tilt.set(0, 0, 0); F.armed = !!it.armed; F.mode = it.mode || 'GPS'; F.landed = p.y < .05; F.airborne = !F.landed; drone.rpm = F.armed ? 1 : 0;
    this.bat(it.pre ? it.bat : 1, it.pre ? it.led : 1);
    if (it.s && ['stop', 'takeoff', 'land'].includes(it.s.type)) CORR.shape(it.P, it.s).forEach(o => { const m = o.kind === 'line' ? new THREE.Line(o.geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8, depthWrite: false })) : new THREE.Mesh(o.geo, CORR.mat(0x35e07a, o.kind === 'hold' ? .24 : .15)); m.renderOrder = 5; this.g.add(m); });
    const txt = it.d.replace(/<[^>]+>/g, ''); this.wait = clamp(txt.length / 8.5 + 1.5, 5, 15);
    $('demoN').textContent = `시범 비행 ${i + 1} / ${n}`; $('demoT').textContent = it.t; $('demoD').innerHTML = it.d; $('demoC').textContent = it.call ? `구호: "${it.s.id === 'check' ? '전 · 후 · 좌 · 우 · 좌측면 · 우측면 이상 무' : it.t}"` : ''; $('demoCnt').textContent = ''; $('demoBar').style.width = (i / n * 100) + '%'; this.btn(); speak(txt);
  },
  btn() { $('demoGo').textContent = this.over ? '처음부터 다시 보기' : this.play ? '실행 중…' : this.L[this.i].pre ? '다음 ▶' : '▶ 실행'; $('demoGo').disabled = this.play; $('demoAuto').classList.toggle('on', this.auto); $('demoView').textContent = '시점: ' + { auto: '자동', near: '가까이', pilot: '조종자' }[this.view]; $('demoPrev').disabled = !this.i; $('demoSt').classList.toggle('hidden', !this.over); $('demoBox').classList.toggle('run', this.play); },
  run() { if (this.over) return this.go(0); if (this.play) return; speechSynthesis?.cancel?.(); if (this.L[this.i].pre) return this.go(this.i + 1); this.play = true; this.btn(); const it = this.L[this.i]; if (it.call) speak(it.t); },
  fin() { this.over = true; this.play = false; $('demoT').textContent = '시범 비행이 끝났습니다'; $('demoD').innerHTML = '이제 직접 해 볼 차례입니다. 비행 전 점검부터 같은 순서로 진행합니다.'; $('demoC').textContent = ''; $('demoBar').style.width = '100%'; this.btn(); speak('시범 비행이 끝났습니다. 이제 직접 해 보십시오.'); },
  acc(D) { return D < 1 ? 2 * Math.sqrt(D) : D + 1; },
  at(D, t) { const T = this.acc(D); if (t >= T) return D; if (D < 1) { const h = T / 2; return t < h ? t * t / 2 : D - (T - t) ** 2 / 2; } return t < 1 ? t * t / 2 : t > T - 1 ? D - (T - t) ** 2 / 2 : t - .5; },   // 부드럽게 출발·정지, 가운데는 일정한 속도
  begin(a) {
    const K = this.ak = { a, t: 0 }; $('demoCnt').textContent = '';
    if (a[0] === 'go') { K.c = [0]; for (let k = 1; k < a[1].length; k++) { const p = a[1][k - 1], q = a[1][k]; K.c.push(K.c[k - 1] + Math.max(Math.hypot(q.x - p.x, q.z - p.z) / this.vH, Math.abs(q.y - p.y) / this.vV, a[1].length > 9 ? 0 : Math.abs(q.yaw - p.yaw) / this.vYaw)); } K.D = K.c[K.c.length - 1]; if (this.cap) $('demoCnt').textContent = this.cap; }
    if (a[0] === 'hold') { K.n = -1; }
    if (a[0] === 'arm') { F.armed = !!a[1]; beep(a[1] ? 900 : 500); if (a[1]) beep(1200, .15); }
    if (a[0] === 'mode') { F.mode = a[1]; $('demoCnt').textContent = '자세모드 전환'; beep(1000); }
    if (a[0] === 'cap') { this.cap = a[1]; if (a[1]) speak(a[1]); }
  },
  update(dt) {
    const it = this.L[this.i]; if (!it) return; const ox = F.pos.x, oy = F.pos.y, oz = F.pos.z;
    if (!this.play && !this.over && this.auto) { this.wait -= dt; if (this.wait <= 0) this.run(); }
    if (this.play) {
      if (!this.ak) { if (this.k >= it.act.length) { this.cap = ''; this.go(this.i + 1); return this.update(0); } this.begin(it.act[this.k]); }
      const K = this.ak, a = K.a; K.t += dt; let done = false;
      if (a[0] === 'go') {
        const d = this.at(K.D, K.t), P = a[1]; let k = 1; while (k < P.length - 1 && K.c[k] < d) k++; const u = clamp((d - K.c[k - 1]) / ((K.c[k] - K.c[k - 1]) || 1), 0, 1), p = P[k - 1], q = P[k];
        F.pos.set(lerp(p.x, q.x, u), lerp(p.y, q.y, u), lerp(p.z, q.z, u)); F.yaw = lerp(p.yaw, q.yaw, u); done = K.t >= this.acc(K.D);
      } else if (a[0] === 'hold') { const n = Math.floor(K.t - .8); if (n !== K.n) { K.n = n; $('demoCnt').textContent = n < 0 ? '정지' : `정지  ${Math.min(n + 1, a[1])}`; if (n < 0) speak('정지'); else if (n < a[1]) beep(880, 0, .06); } done = K.t > a[1] + .9; }
      else done = a[0] === 'wait' ? K.t > a[1] : true;
      if (done) { this.ak = null; this.k++; }
    }
    if (dt > 0) {
      const vx = (F.pos.x - ox) / dt, vz = (F.pos.z - oz) / dt, q = 1 - Math.exp(-dt * 5); F.vel.set(vx, (F.pos.y - oy) / dt, vz);
      F.tilt.x = lerp(F.tilt.x, -.05 * (vx * -Math.sin(F.yaw) + vz * -Math.cos(F.yaw)), q); F.tilt.z = lerp(F.tilt.z, -.05 * (vx * Math.cos(F.yaw) - vz * Math.sin(F.yaw)), q);
    }
    F.landed = F.pos.y < .05; placeDrone(); spinProps(F.armed ? 1 : 0, dt); motorSound(F.armed ? 1 : 0);
    this.camera(dt, it);
  },
  camera(dt, it) {
    const c = camera, w = new V3(), look = new V3(), pos = new V3(), D = drone.parts; let fov = cfg.fov || 38;
    if (it.pre) {
      const at = o => (o?.getWorldPosition ? o : o?.g || o?.mesh || drone.g).getWorldPosition(w);
      if (it.f === 'field') { pos.copy(pt('P', eyeH())); look.set(0, 1.4, -8); }
      else { drone.g.updateMatrixWorld(true); look.copy(at(it.f === 'prop' ? D.prop[Math.floor(G.t / 2.5) % D.prop.length] : it.f === 'arm' ? D.arm[Math.floor(G.t / 4) % D.arm.length] : it.f === 'bat' ? D.slot : null)); if (it.f === 'body') look.y += .35; const a = G.t * .12 + .5; pos.set(look.x + Math.sin(a) * it.dist * .85, look.y + it.dist * .5, look.z + Math.cos(a) * it.dist * .85); }
    } else {
      const v = this.view === 'auto' ? (['arm', 'takeoff', 'callout', 'mode'].includes(it.s.type) ? 'near' : 'pilot') : this.view; look.copy(F.pos); look.y += .3;
      if (v === 'near') pos.set(F.pos.x * .8, Math.max(1.6, F.pos.y + 1.6), F.pos.z + 5.5); else { pos.copy(pt('P', eyeH())); fov = 34; look.lerp(new V3(0, 2.2, 0), .35); }
    }
    const S = this.cam || (this.cam = { p: pos.clone(), l: look.clone() }), k = 1 - Math.exp(-dt * 3); S.p.lerp(pos, k); S.l.lerp(look, k); c.position.copy(S.p); c.lookAt(S.l); c.fov = lerp(c.fov, fov, .1); c.updateProjectionMatrix();
  },
};
$('btnDemo').onclick = () => DEMO.start('setup'); $('rulesDemo').onclick = () => { $('rules').classList.add('hidden'); DEMO.start('rules'); }; $('rulesChk').addEventListener('change', () => { $('rulesDemo').disabled = !$('rulesChk').checked; });
$('demoGo').onclick = () => DEMO.run(); $('demoPrev').onclick = () => DEMO.go(DEMO.i - 1); $('demoNext').onclick = () => DEMO.over || DEMO.go(DEMO.i + 1); $('demoAuto').onclick = () => { DEMO.auto = !DEMO.auto; DEMO.btn(); };
$('demoView').onclick = () => { DEMO.view = { auto: 'near', near: 'pilot', pilot: 'auto' }[DEMO.view]; DEMO.btn(); }; $('demoX').onclick = () => DEMO.end(DEMO.from === 'rules'); $('demoSt').onclick = () => DEMO.end(true);
addEventListener('keydown', e => { if (G.phase !== 'demo' || e.code === 'KeyF') return; e.stopImmediatePropagation(); if (e.repeat) return; const f = { Space: () => DEMO.run(), ArrowRight: () => $('demoNext').onclick(), ArrowLeft: () => DEMO.go(DEMO.i - 1), Escape: () => $('demoX').onclick() }[e.code]; if (f) { e.preventDefault(); f(); } }, true);
/* ---------- 시범 비행 끝 ---------- */
