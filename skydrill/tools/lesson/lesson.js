/* ---------- FPV 교육: 특성 교육 · 제작 교육(3D 조립) — tools/lesson/build.py 로 삽입 ---------- */
const LES = {
  on: false, mode: 'build', i: 0, quiz: false, spin: true,
  FEAT: [
    ['FPV는 드론의 눈으로 보며 납니다', ['기체 앞 카메라 영상을 고글로 보며 조종합니다. 밖에서 보는 교육용 드론과 달리 <b>옆과 뒤가 보이지 않습니다.</b>', '뒤와 옆은 관찰자가 봐 줍니다. 관찰자 없이 고글을 쓰고 비행하지 않습니다.', '크기와 거리 감각이 다르므로 넓은 곳에서 천천히 시작합니다.'], 'fwd'],
    ['위치를 스스로 잡지 않습니다', ['교육용 드론은 스틱을 놓으면 GPS로 멈춥니다. FPV는 <b>놓아도 밀려 나갑니다.</b>', '멈추려면 가던 방향의 반대로 기울여 속도를 줄여야 합니다.', '바람이 불면 바람 쪽으로 계속 기울여 버팁니다.'], 'slide'],
    ['스로틀은 맨 아래가 정지입니다', ['교육용은 가운데가 제자리입니다. FPV는 <b>맨 아래가 최저 출력</b>이고 올릴수록 힘이 세집니다.', '제자리 높이는 배터리 전압과 무게에 따라 계속 달라져 손으로 맞춥니다.', '조금씩 짧게 움직입니다. 크게 올리면 1초에 수십 미터를 올라갑니다.'], 'thr'],
    ['앵글 모드: 자동 수평', ['스틱을 놓으면 기체가 <b>수평으로 돌아옵니다.</b> 기울기에도 한계가 있습니다.', '처음 배울 때 씁니다. 수평은 잡아 주지만 <b>위치와 고도는 잡아 주지 않습니다.</b>', '이 시뮬레이터의 10등급부터 시작해 1등급까지 내려오십시오.'], 'angle'],
    ['아크로 모드: 완전 수동', ['스틱은 기울기가 아니라 <b>도는 빠르기</b>를 정합니다. 놓으면 그 기울기에서 그대로 멈춥니다.', '수평으로 돌리려면 반대로 스틱을 써야 합니다. 뒤집기와 회전이 됩니다.', '앵글에서 게이트를 편하게 통과한 다음에 넘어갑니다.'], 'acro'],
    ['카메라 각도가 속도를 정합니다', ['카메라를 위로 세우면 <b>빠르게 기울여 날 때 앞이 똑바로 보입니다.</b>', '처음은 10~15도, 익숙해지면 20~30도, 빠른 비행은 35도 이상을 씁니다.', '각도가 크면 천천히 날 때 하늘만 보이므로 1~2도씩 올립니다.'], 'cam'],
    ['힘이 세고 배터리가 짧습니다', ['5인치는 자기 무게의 몇 배 힘을 냅니다. 비행시간은 보통 <b>3~6분</b>입니다.', '셀당 3.5V 근처에서 돌아올 준비를 하고 3.3V 아래로 쓰지 않습니다.', '급가속 뒤에는 전압이 순간적으로 떨어집니다. 저전압 경고를 무시하지 않습니다.'], 'bat'],
    ['영상 전파가 끊기면 앞이 안 보입니다', ['산, 건물, 나무 뒤로 가면 영상이 흐려집니다. <b>화면이 깨지기 시작하면 바로 돌아옵니다.</b>', '두 안테나의 방향과 편파(RHCP/LHCP)를 맞춥니다.', '여러 명이 날 때는 채널을 먼저 정하고, 다른 사람이 나는 동안 전원을 넣지 않습니다.'], 'ant'],
    ['프로펠러는 칼과 같습니다', ['정비와 설정은 <b>반드시 프로펠러를 빼고</b> 합니다.', '시동 전에는 사람이 기체 앞과 옆에 없는지 확인하고 크게 알립니다.', '추락하면 먼저 시동을 끄고, 움직임이 멈춘 뒤 다가갑니다.'], 'prop'],
  ],
  // [제목, 부품·공구, 순서, 주의, 새로 붙는 부품 묶음]
  BUILD: [
    ['부품과 공구 확인', '프레임, 모터 4, 변속기, FC, 수신기, 카메라, VTX와 안테나, 프로펠러, 배터리 / 육각 드라이버, 인두, 납, 멀티미터', ['부품을 펼쳐 놓고 빠진 것과 깨진 것이 없는지 봅니다.', '모터, 변속기, 배터리의 셀 수가 서로 맞는지 확인합니다.', '나사를 길이별로 나눠 둡니다.'], '환기가 되는 곳에서, 불에 타지 않는 매트 위에서 작업합니다.', []],
    ['하판과 암 조립', '하판, 암 4개, M3 나사, 육각 드라이버', ['하판에 암 4개를 끼웁니다.', '나사를 모두 가볍게 끼운 뒤 대각선 순서로 조입니다.', '흔들어서 유격이 없는지 봅니다.'], '카본 가루는 몸에 해롭습니다. 갈아 낼 때는 물을 묻히고 마스크를 씁니다. 카본은 전기가 통합니다.', ['frame']],
    ['모터 장착', '모터 4개, 모터 나사 16개, 나사 고정제', ['암 끝 구멍에 모터를 맞추고 전선을 안쪽으로 향하게 합니다.', '나사 4개를 대각선으로 조입니다.', '손으로 돌려 걸림이 없는지 확인합니다.'], '나사가 너무 길면 모터 속 코일에 닿아 합선됩니다. 끼우기 전에 길이를 확인합니다.', ['motor']],
    ['변속기(ESC) 장착', '4in1 변속기, 방진 고무, 기둥 나사 4개', ['기둥 나사에 방진 고무를 끼운 변속기를 올립니다.', '배터리 선을 붙일 자리가 뒤쪽을 향하게 합니다.', '기판이 카본에 닿지 않는지 봅니다.'], '기판이 카본 프레임에 닿으면 합선됩니다.', ['esc']],
    ['납땜 기초 연습', '인두(약 350~380℃), 납, 플럭스, 연습용 기판', ['인두 끝을 깨끗이 닦고 납을 살짝 묻힙니다.', '<b>패드와 전선에 각각 먼저 납을 먹입니다.</b>', '둘을 붙이고 인두로 1~3초 가열합니다. 식을 때까지 움직이지 않습니다.', '매끈하고 반짝이는 산 모양이면 잘된 납땜입니다.'], '뭉툭하고 거친 납땜(냉납)은 비행 중 떨어집니다. 연기를 마시지 말고 보안경을 씁니다.', ['iron']],
    ['배터리 선과 콘덴서 납땜', 'XT60 커넥터와 굵은 전선, 저ESR 콘덴서', ['빨간 선은 +, 검은 선은 − 패드에 붙입니다.', '콘덴서는 같은 패드에 붙이고 <b>띠가 있는 쪽을 −</b>에 맞춥니다.', '당겨 보아 단단한지 확인합니다.'], '+와 −가 바뀌면 전원을 넣는 순간 부품이 타 버립니다. 두 번 확인합니다.', ['xt']],
    ['모터 선 납땜', '모터 선 12가닥(모터마다 3가닥)', ['모터 선을 알맞은 길이로 자르고 끝에 납을 먹입니다.', '변속기의 모터 패드 3개에 한 가닥씩 붙입니다.', '옆 패드와 납이 이어지지 않았는지 봅니다.'], '세 가닥의 순서는 상관없습니다. 회전 방향은 두 가닥을 바꾸거나 나중에 설정에서 바꿉니다.', ['mw']],
    ['비행제어기(FC) 장착', 'FC, 방진 고무, 변속기 연결 케이블', ['FC의 <b>화살표를 기체 앞쪽</b>으로 맞춥니다.', '변속기와 연결 케이블을 꽂습니다.', 'USB 단자에 손이 닿는지 확인하고 너트를 조입니다.'], '케이블의 핀 순서가 제조사마다 다릅니다. 두 설명서의 전원선(VBAT, GND) 위치를 비교합니다.', ['fc']],
    ['수신기 연결', '수신기, 가는 전선 4가닥', ['5V와 GND를 연결합니다.', '수신기 TX는 FC의 RX에, 수신기 RX는 FC의 TX에 <b>엇갈리게</b> 연결합니다.', '안테나를 카본에서 떨어뜨려 고정합니다.'], '카본은 전파를 막습니다. 안테나를 프레임 안에 넣지 않습니다.', ['rx']],
    ['카메라 장착', 'FPV 카메라, 옆 고정판, M2 나사', ['앞쪽 고정판 사이에 카메라를 끼웁니다.', '각도를 15도 정도로 맞추고 나사를 조입니다.', '렌즈가 프레임보다 튀어나오지 않게 합니다.'], '아날로그 카메라는 전원과 영상 선을 따로 연결하고, 디지털은 전용 케이블을 VTX에 꽂습니다.', ['cam']],
    ['영상 송신기(VTX)와 안테나', 'VTX, 안테나, 케이블 타이', ['뒤쪽에 VTX를 고정하고 전원, GND, 영상 신호를 연결합니다.', '<b>안테나를 먼저 단단히 끼웁니다.</b>', '프로펠러에 닿지 않게 안테나를 세워 고정합니다.'], '안테나 없이 전원을 넣으면 VTX가 망가집니다. 출력과 채널은 국내 전파 규정을 지킵니다.', ['vtx']],
    ['전원 넣기 전 합선 검사', '멀티미터, 쇼트 방지기(스모크 스토퍼)', ['멀티미터를 연속성(소리) 모드로 둡니다.', '배터리 커넥터의 +와 − 를 대어 봅니다. <b>계속 울리면 합선</b>이니 전원을 넣지 않습니다.', '쇼트 방지기를 끼우고 처음 전원을 넣습니다.'], '연기나 타는 냄새가 나면 바로 배터리를 뺍니다. 콘덴서 때문에 처음 잠깐 울리는 것은 정상입니다.', ['meter']],
    ['설정 프로그램에서 확인', 'PC, USB 케이블, 설정 프로그램(예: Betaflight)', ['기체를 기울여 화면의 기체가 같은 방향으로 움직이는지 봅니다.', '수신기 채널, 시동 스위치, 앵글/아크로 스위치를 정합니다.', '모터 순서와 회전 방향을 확인합니다.', '신호가 끊겼을 때 동작(페일세이프)을 정하고 시험합니다.'], '<b>프로펠러를 끼우지 않은 상태</b>에서 합니다.', ['usb']],
    ['상판 조립', '상판, 기둥(스탠드오프), M3 나사', ['전선이 눌리거나 프로펠러 쪽으로 나오지 않게 정리합니다.', '기둥 위에 상판을 올리고 나사를 조입니다.', '배터리 스트랩과 미끄럼 방지 패드를 붙입니다.'], '전선이 상판에 눌리면 진동으로 피복이 벗겨집니다.', ['top']],
    ['프로펠러 장착', '프로펠러 4개(시계 2, 반시계 2), 고정 너트', ['모터 회전 방향에 맞는 프로펠러를 고릅니다. <b>이웃한 모터는 서로 반대</b>로 돕니다.', '날의 높은 쪽이 돌아가는 앞쪽을 향하게 끼웁니다.', '너트를 단단히 조입니다.'], '방향이 틀리면 뜨지 않거나 시동과 동시에 뒤집힙니다.', ['prop']],
    ['배터리 장착과 첫 비행 점검', '배터리, 스트랩', ['무게중심이 가운데 오도록 배터리를 묶습니다.', '나사, 전선, 안테나, 프로펠러를 한 번 더 확인합니다.', '넓은 곳에서 5m 이상 떨어져 앵글 모드로 1m 높이 제자리비행을 합니다.', '1분 뒤 내려서 모터가 뜨거운지 만져 봅니다.'], '모터가 손을 대기 어려울 만큼 뜨거우면 비행을 멈추고 나사, 프로펠러, 설정을 다시 봅니다.', ['bat']],
  ],
  init() {
    if (this.r) return; const T = THREE, r = this.r = new T.WebGLRenderer({ canvas: $('lesCv'), antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
    const sc = this.sc = new T.Scene(); sc.background = new T.Color(0x20282c); this.cm = new T.PerspectiveCamera(32, 1, .05, 60); sc.add(new T.HemisphereLight(0xffffff, 0x5a6468, 1.9)); const d = new T.DirectionalLight(0xffffff, 2.6); d.position.set(3, 6, 4); sc.add(d); const d2 = new T.DirectionalLight(0xbfd8ff, 1.1); d2.position.set(-4, 3, -4); sc.add(d2);
    const gr = new T.GridHelper(12, 24, 0x4a565c, 0x333d42); gr.position.y = -.42; sc.add(gr);
    const M = (c, ro = .5, me = 0) => new T.MeshStandardMaterial({ color: c, roughness: ro, metalness: me }), P = this.P = {}, root = this.root = new T.Group(); sc.add(root); this.G = [];
    // 부품 하나 = 그룹. off: 조립 전 떠 있는 위치
    const part = (k, x, y, z, off, name) => { const g = new T.Group(); g.position.set(x, y, z); g.userData = { k, home: g.position.clone(), off: new T.Vector3(...off), name }; root.add(g); (P[k] ||= []).push(g); this.G.push(g); return g; };
    const add = (g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); g.add(o); return o; }, box = (a, b, c) => new T.BoxGeometry(a, b, c), cyl = (a, b, h, n = 24) => new T.CylinderGeometry(a, b, h, n);
    const wire = (g, c, w, ...p) => add(g, new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => new T.Vector3(...q))), 20, w, 7), c);
    const cb = M(0x1b1d20, .42, .2), al = M(0xb9bec3, .3, .85), org = M(0xe8762c, .35, .5), pcb = M(0x14181f, .45), gold = M(0xd8a940, .3, .9), chip = M(0x08090a, .35), red = M(0xc8281e, .5), blk = M(0x141414, .55), sol = M(0xd6d9dc, .2, .95), wht = M(0xe8e8e4, .5), yel = M(0xe8c22c, .5), grn = M(0x2f9a4a, .5);
    // 프레임
    const plate = (w, l) => { const s = new T.Shape(); const a = w / 2, b = l / 2, c = .07; s.moveTo(-a + c, -b); s.lineTo(a - c, -b); s.lineTo(a, -b + c); s.lineTo(a, b - c); s.lineTo(a - c, b); s.lineTo(-a + c, b); s.lineTo(-a, b - c); s.lineTo(-a, -b + c); s.closePath(); for (const z of [-.5, .5]) { const h = new T.Path(); h.absellipse(0, z * l * .62, w * .2, l * .06, 0, 7); s.holes.push(h); } const g = new T.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 1 }); g.rotateX(Math.PI / 2); return g; };
    const mp = [[.8, -.8], [-.8, -.8], [.8, .8], [-.8, .8]]; { const g = part('frame', 0, 0, 0, [0, 0, 0], '하판'); add(g, plate(.44, 1.55), cb, 0, .02, 0); for (const z of [-.68, -.3, .3, .68]) for (const x of [-.17, .17]) add(g, cyl(.022, .022, .02, 6), al, x, .035, z); }
    mp.forEach(([x, z], i) => { const g = part('frame', 0, 0, 0, [x * .7, 0, z * .7], '암'), L = Math.hypot(x, z) - .1; add(g, box(.15, .05, L), cb, x * .54, -.035, z * .54, 0, Math.atan2(x, z)); add(g, cyl(.15, .15, .05, 28), cb, x, -.035, z); });
    mp.forEach(([x, z], i) => { const g = part('motor', x, 0, z, [0, 1, 0], '모터'); add(g, cyl(.13, .13, .035, 28), blk, 0, .01, 0); add(g, cyl(.1, .1, .06, 24), gold, 0, .05, 0); add(g, cyl(.138, .138, .085, 30), org, 0, .105, 0); add(g, cyl(.12, .138, .025, 30), al, 0, .16, 0); add(g, cyl(.024, .024, .15, 12), al, 0, .23, 0); });
    const hole = (g, y) => { for (const x of [-.15, .15]) for (const z of [-.15, .15]) { add(g, cyl(.028, .028, .05, 12), red, x, y, z); } };
    { const g = part('esc', 0, .1, 0, [0, 1, 0], '변속기'); for (const x of [-.15, .15]) for (const z of [-.15, .15]) add(g, cyl(.014, .014, .3, 10), al, x, .06, z); add(g, box(.4, .018, .42), pcb); hole(g, 0); for (let i = 0; i < 8; i++) add(g, box(.045, .014, .045), chip, (i % 4 - 1.5) * .07, .016, i < 4 ? -.07 : .07); for (const s of [-1, 1]) for (const z of [-1, 1]) for (let k = 0; k < 3; k++) add(g, box(.035, .008, .03), gold, s * .182, .012, z * .1 + (k - 1) * .042); for (const x of [-.05, .05]) add(g, box(.07, .01, .05), gold, x, .012, .185); }
    { const g = part('iron', .05, .16, .22, [.5, .8, .5], '인두'); add(g, cyl(.022, .004, .16, 14), al, 0, .06, 0, -.6, 0, -.5); const h = add(g, cyl(.05, .045, .6, 18), M(0x2a6fb0, .5), .27, .4, .29, -.6, 0, -.5); h.position.set(.2, .36, .22); h.rotation.set(.55, 0, -.5); g.children[0].position.set(.035, .07, .04); g.children[0].rotation.set(.55, 0, -.5); add(g, new T.SphereGeometry(.028, 14, 10), sol, -.05, -.04, -.03).scale.y = .6; }
    { const g = part('xt', 0, .1, 0, [0, .3, 1], 'XT60 · 콘덴서'); wire(g, red, .024, [-.05, .02, .19], [-.05, .05, .4], [-.06, .03, .75], [-.04, .06, 1.0]); wire(g, blk, .024, [.05, .02, .19], [.05, .05, .4], [.06, .03, .75], [.04, .06, 1.0]); add(g, box(.17, .085, .17), yel, 0, .06, 1.08); for (const x of [-.04, .04]) { add(g, cyl(.02, .02, .06, 12), gold, x, .06, 1.18, Math.PI / 2); add(g, new T.SphereGeometry(.036, 14, 10), sol, x * 1.25, .014, .19).scale.y = .55; } add(g, cyl(.055, .055, .2, 20), M(0x1d3a6b, .4), .13, .06, .45, Math.PI / 2); add(g, box(.02, .085, .19), wht, .178, .06, .45); wire(g, al, .007, [.06, .02, .2], [.1, .05, .28], [.15, .06, .35]); wire(g, al, .007, [-.05, .025, .2], [.03, .07, .28], [.11, .06, .35]); }
    { const g = part('mw', 0, 0, 0, [0, .7, 0], '모터 선'); for (const [x, z] of mp) for (let k = 0; k < 3; k++) { const s = Math.sign(x), t = Math.sign(z), o = (k - 1) * .035; wire(g, blk, .011, [s * .72, .02, t * .72 + o], [s * .5 + o, .02, t * .5 - o], [s * .3, .06, t * .24 + o], [s * .185, .118, t * .1 + (k - 1) * .042]); add(g, new T.SphereGeometry(.017, 10, 8), sol, s * .182, .118, t * .1 + (k - 1) * .042).scale.y = .6; } }
    { const g = part('fc', 0, .22, 0, [0, 1, 0], 'FC'); add(g, box(.38, .018, .38), M(0x10264a, .45)); hole(g, 0); add(g, box(.1, .018, .1), chip, 0, .018, .02); add(g, box(.05, .016, .05), chip, .1, .018, -.05); add(g, box(.09, .035, .06), al, -.17, .02, .02); const a = new T.Shape(); a.moveTo(0, .06); a.lineTo(.04, 0); a.lineTo(-.04, 0); const m = add(g, new T.ShapeGeometry(a), wht, 0, .0105, -.11, -Math.PI / 2); m.position.z = -.1; for (let k = 0; k < 7; k++) add(g, box(.02, .006, .025), gold, -.09 + k * .03, .012, .175); add(g, box(.11, .03, .04), wht, 0, .02, -.17); wire(g, blk, .014, [0, .015, -.19], [0, .0, -.27], [0, -.08, -.26], [0, -.1, -.19]); }
    { const g = part('rx', .11, .24, .42, [.6, .5, .3], '수신기'); add(g, box(.11, .014, .17), pcb); add(g, box(.055, .014, .06), al, 0, .013, -.02); [red, blk, yel, grn].forEach((c, k) => wire(g, c, .006, [-.03 + k * .02, .008, -.08], [-.05 + k * .02, .03, -.15], [-.12 + k * .03, 0, -.235])); wire(g, blk, .006, [.02, .01, .08], [.1, .05, .2], [.12, .1, .3]); add(g, box(.13, .012, .012), blk, .12, .1, .3); }
    { const g = part('cam', 0, .22, -.68, [0, .2, -.9], '카메라'); for (const x of [-.13, .13]) add(g, box(.018, .3, .2), cb, x, 0, 0); const c = this.camP = new T.Group(); g.add(c); add(c, box(.2, .19, .15), blk); add(c, cyl(.07, .075, .1, 24), chip, 0, 0, -.11, Math.PI / 2); add(c, new T.SphereGeometry(.058, 20, 12), M(0x1a2a55, .05, .6), 0, 0, -.145).scale.z = .5; c.rotation.x = rad(15); wire(g, blk, .012, [0, -.05, .08], [0, -.08, .25], [0, .02, .45]); }
    { const g = part('vtx', 0, .16, .58, [0, .6, .8], 'VTX · 안테나'); add(g, box(.3, .05, .26), al); for (let k = 0; k < 7; k++) add(g, box(.28, .03, .012), al, 0, .035, -.1 + k * .034); wire(g, blk, .018, [0, 0, .12], [0, .02, .25], [0, .16, .34], [0, .38, .38]); add(g, cyl(.075, .075, .07, 24), red, 0, .42, .385); wire(g, blk, .01, [-.05, 0, -.13], [-.07, .04, -.25], [-.06, .06, -.4]); }
    { const g = part('meter', 1.35, -.2, .9, [.6, .5, .4], '멀티미터'); add(g, box(.5, .13, .85), yel, 0, 0, 0); add(g, box(.4, .02, .22), M(0xa9c0a0, .3), 0, .07, -.25); add(g, cyl(.13, .13, .05, 26), blk, 0, .08, .1); wire(g, red, .012, [-.1, .05, .4], [-.4, .1, .6], [-1.0, .3, .5], [-1.38, .38, .32]); wire(g, blk, .012, [.1, .05, .4], [-.3, .02, .75], [-1.0, .25, .6], [-1.3, .38, .33]); }
    { const g = part('usb', -.19, .24, .02, [-1, .1, 0], 'USB 케이블'); add(g, box(.12, .05, .09), blk, -.07, 0, 0); wire(g, blk, .02, [-.12, 0, 0], [-.5, .02, .1], [-1.0, -.3, .3], [-1.6, -.62, .2]); }
    { const g = part('top', 0, .44, 0, [0, 1, 0], '상판'); add(g, plate(.4, 1.5), cb, 0, .015, 0); for (const z of [-.45, .32, .66]) for (const x of [-.16, .16]) { add(g, cyl(.026, .026, .4, 6), org, x, -.21, z); add(g, cyl(.028, .028, .02, 14), al, x, .03, z); } }
    this.pr = []; mp.forEach(([x, z], i) => { const g = part('prop', x, .21, z, [0, .8, 0], '프로펠러'), cw = i === 0 || i === 3 ? 1 : -1, pm = new T.MeshStandardMaterial({ color: cw > 0 ? 0xff7a2a : 0x35b8e8, roughness: .3, transparent: true, opacity: .9, side: T.DoubleSide }); add(g, cyl(.045, .045, .05, 20), pm); add(g, cyl(.034, .034, .04, 6), al, 0, .045, 0); for (let k = 0; k < 3; k++) { const s = new T.Shape(); s.moveTo(.03, -.02); s.quadraticCurveTo(.25, -.09, .62, -.03); s.quadraticCurveTo(.645, .01, .6, .035); s.quadraticCurveTo(.3, .07, .03, .025); const b = new T.Group(), q = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .008, bevelEnabled: false }), pm); q.rotation.x = -Math.PI / 2 + cw * .28; b.add(q); b.rotation.y = k * Math.PI * 2 / 3; g.add(b); } g.userData.cw = cw; this.pr.push(g); });
    { const g = part('bat', 0, .62, .05, [0, 1, 0], '배터리'); add(g, box(.36, .28, .78), M(0x26282c, .55)); add(g, box(.365, .15, .5), yel, 0, 0, 0); for (const z of [-.15, .2]) add(g, box(.385, .3, .06), blk, 0, 0, z); wire(g, red, .02, [-.04, .02, .38], [-.05, .02, .55], [-.03, -.2, .8], [-.03, -.42, .98]); wire(g, blk, .02, [.04, .02, .38], [.05, .02, .55], [.03, -.2, .8], [.03, -.42, .98]); }
    const cv = $('lesCv'); let dn = null; this.az = .7; this.el = .55; this.ds = 4.6;
    cv.onpointerdown = e => { dn = [e.clientX, e.clientY]; this.spin = false; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!dn) return; this.az -= (e.clientX - dn[0]) * .008; this.el = clamp(this.el + (e.clientY - dn[1]) * .006, -.25, 1.45); dn = [e.clientX, e.clientY]; }; cv.onpointerup = () => { dn = null; }; cv.onwheel = e => { e.preventDefault(); this.zoom(e.deltaY > 0 ? 1.1 : .9); };
  },
  zoom(k) { this.ds = clamp(this.ds * k, 1.2, 9); },
  open(mode) { $('les').classList.remove('hidden'); this.init(); this.on = true; this.mode = mode; this.go(0); if (!this.raf) { this.last = performance.now(); this.loop(); } },
  close() { this.on = false; cancelAnimationFrame(this.raf); this.raf = 0; speechSynthesis?.cancel?.(); $('les').classList.add('hidden'); },
  list() { return this.mode === 'build' ? this.BUILD : this.FEAT; },
  tab() { $('lesFeat').classList.toggle('on', this.mode === 'feat'); $('lesBuild').classList.toggle('on', this.mode === 'build'); $('lesQz').classList.toggle('hidden', this.mode !== 'build'); $('lesQz').textContent = this.quiz ? '설명 보기' : '순서 맞히기'; },
  go(i) {
    const L = this.list(); this.i = i = clamp(i, 0, L.length - 1); this.t = 0; const s = L[i], b = this.mode === 'build'; this.tab(); this.asked = this.quiz && b && i > 0;
    $('lesN').innerHTML = L.map((x, k) => `<button data-i="${k}" class="${k === i ? 'cur' : k < i ? 'done' : ''}">${k + 1}. ${this.asked && k >= i ? '?' : x[0]}</button>`).join(''); $('lesN').querySelectorAll('button').forEach(e => e.onclick = () => this.go(+e.dataset.i)); $('lesN').querySelector('.cur')?.scrollIntoView({ block: 'nearest' });
    if (this.asked) return this.ask();
    this.setParts(); $('lesT').innerHTML = `<small>${b ? 'FPV 제작 교육' : 'FPV 특성 교육'} ${i + 1} / ${L.length}</small><h2>${s[0]}</h2>${b ? `<p class="lp">🧰 ${s[1]}</p><ol>${s[2].map(x => `<li>${x}</li>`).join('')}</ol><p class="lw">⚠️ ${s[3]}</p>` : `<ul>${s[1].map(x => `<li>${x}</li>`).join('')}</ul>`}`;
    $('lesT').scrollTop = 0; $('lesP').disabled = !i; $('lesNx').textContent = i < L.length - 1 ? '다음 ▶' : b ? '완료' : '제작 교육으로 ▶'; $('lesNx').disabled = false;
  },
  ask() {
    this.i--; this.setParts(); this.i++; const n = this.i, B = this.BUILD, O = [n]; while (O.length < 3) { const k = 1 + ((Math.random() * (B.length - 1)) | 0); if (k > n && !O.includes(k)) O.push(k); else if (B.length - n < 3 && !O.includes(k)) O.push(k); } O.sort(() => Math.random() - .5);
    $('lesT').innerHTML = `<small>순서 맞히기 ${n} / ${B.length - 1}</small><h2>다음에 할 일은 무엇입니까?</h2><div class="lq">${O.map(k => `<button data-k="${k}">${B[k][0]}</button>`).join('')}</div><p id="lesA"></p>`; $('lesNx').disabled = true; $('lesP').disabled = false;
    $('lesT').querySelectorAll('[data-k]').forEach(e => e.onclick = () => { if (+e.dataset.k === n) { beep(1320, 0, .1); const q = this.quiz; this.quiz = false; this.go(n); this.quiz = q; this.tab(); } else { beep(300, 0, .15); e.disabled = true; $('lesA').textContent = '아직 순서가 아닙니다. 다시 골라 보십시오.'; } });
  },
  next() { if (this.i < this.list().length - 1) this.go(this.i + 1); else if (this.mode === 'feat') { this.mode = 'build'; this.go(0); } else this.close(); },
  setParts() {
    const n = this.i, b = this.mode === 'build', TMP = ['iron', 'meter', 'usb']; this.t = 0; this.cur = [];
    for (const g of this.G) { const k = g.userData.k, st = this.BUILD.findIndex(s => s[4].includes(k)), all = b && n === 0; g.userData.new = b && st === n; g.userData.exp = all; g.visible = !b ? !TMP.includes(k) : all ? !TMP.includes(k) : TMP.includes(k) ? st === n : st <= n; g.rotation.set(0, 0, 0); if (g.userData.new) this.cur.push(g); }
    this.root.position.set(0, 0, 0); this.root.rotation.set(0, 0, 0); this.camP.rotation.x = rad(15); this.spin = true; if (b) { const z = { iron: 2.4, xt: 3.4, mw: 2.6, esc: 2.4, fc: 2.4, rx: 2.4, cam: 2.8, vtx: 3 }[this.BUILD[n][4][0]] || 4.6; this.dsT = n ? z : 6.6; this.el = { mw: .95, esc: .85, fc: .9, iron: .7, xt: .8 }[this.BUILD[n][4][0]] || .55; } else this.dsT = 5.6;
  },
  loop() {
    this.raf = requestAnimationFrame(() => this.loop()); const n = performance.now(), dt = Math.min(.1, (n - this.last) / 1000); this.last = n; this.tick(dt);
    const c = $('lesCv'), w = c.clientWidth, h = c.clientHeight; if (this.w !== w || this.h !== h) { this.w = w; this.h = h; this.r.setSize(w, h, false); this.cm.aspect = w / Math.max(1, h); this.cm.updateProjectionMatrix(); } this.r.render(this.sc, this.cm);
  },
  tick(dt) {
    const t = this.t += dt, R = this.root, b = this.mode === 'build'; if (this.dsT) { this.ds = lerp(this.ds, this.dsT, 1 - Math.exp(-dt * 4)); if (Math.abs(this.ds - this.dsT) < .02) this.dsT = 0; }
    if (this.spin) this.az += dt * .14; const f = new V3(0, .18, 0); if (b && this.cur?.length === 1) f.copy(this.cur[0].userData.home).multiplyScalar(['meter', 'usb', 'mw', 'top', 'frame'].includes(this.cur[0].userData.k) ? .3 : .8).setY(.2); (this.fo ||= f.clone()).lerp(f, 1 - Math.exp(-dt * 4));
    this.cm.position.set(this.fo.x + Math.sin(this.az) * Math.cos(this.el) * this.ds, this.fo.y + Math.sin(this.el) * this.ds, this.fo.z + Math.cos(this.az) * Math.cos(this.el) * this.ds); this.cm.lookAt(this.fo);
    for (const g of this.G) { const U = g.userData, k = U.new ? 1 - ease(clamp((t - .3) / 1.3, 0, 1)) : U.exp ? .75 : 0; g.position.copy(U.home).addScaledVector(U.off, k); }
    const spin = v => this.pr.forEach(g => { g.rotation.y -= g.userData.cw * v * dt; }); if (b) return;
    const k = this.FEAT[this.i][2], c = (t % 6) / 6, W = Math.sin(c * Math.PI * 2); R.position.set(0, 0, 0); R.rotation.set(0, 0, 0); spin(k === 'prop' ? 1.2 : 16);
    if (k === 'fwd') { R.rotation.x = -.22; R.position.z = -W * .5; }
    if (k === 'slide') { const u = clamp(c * 1.25, 0, 1); R.position.x = -1.1 + 2.2 * u; R.rotation.z = c < .3 ? -.35 * Math.sin(c / .3 * Math.PI) : 0; }
    if (k === 'thr') { R.position.y = Math.max(0, W) * .9; spin(Math.max(0, W) * 20); }
    if (k === 'angle') R.rotation.z = -.6 * Math.max(0, Math.sin(clamp(c * 1.6, 0, 1) * Math.PI));
    if (k === 'acro') R.rotation.z = c < .25 ? -1 * ease(c / .25) : c < .55 ? -1 : -1 - (Math.PI * 2 - 1) * ease(clamp((c - .55) / .35, 0, 1));
    if (k === 'cam') { const a = 20 + 20 * W; this.camP.rotation.x = rad(a); R.rotation.x = -rad(a); }
    const hi = { bat: 'bat', ant: 'vtx' }[k]; if (hi) this.P[hi].forEach(g => { g.position.y = g.userData.home.y + Math.abs(W) * .3; });
  },
};
$('btnFeat').onclick = () => LES.open('feat'); $('btnBuild').onclick = () => { LES.quiz = false; LES.open('build'); }; $('lesFeat').onclick = () => { LES.mode = 'feat'; LES.go(0); }; $('lesBuild').onclick = () => { LES.mode = 'build'; LES.go(0); };
$('lesP').onclick = () => LES.go(LES.i - 1); $('lesNx').onclick = () => LES.next(); $('lesX').onclick = () => LES.close(); $('lesQz').onclick = () => { LES.quiz = !LES.quiz; LES.go(LES.quiz ? 1 : LES.i); }; $('lesIn').onclick = () => { LES.dsT = 0; LES.zoom(.85); }; $('lesOut').onclick = () => { LES.dsT = 0; LES.zoom(1.18); };
addEventListener('keydown', e => { if (!LES.on || e.code === 'KeyF') return; e.stopImmediatePropagation(); const f = { ArrowRight: () => $('lesNx').disabled || LES.next(), ArrowLeft: () => LES.i && LES.go(LES.i - 1), Escape: () => LES.close(), Equal: () => $('lesIn').onclick(), Minus: () => $('lesOut').onclick(), NumpadAdd: () => $('lesIn').onclick(), NumpadSubtract: () => $('lesOut').onclick() }[e.code]; if (f) { e.preventDefault(); f(); } }, true);
/* ---------- FPV 교육 끝 ---------- */
