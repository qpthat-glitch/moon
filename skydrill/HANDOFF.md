# SKYDRILL 인수인계 문서 (v0.2 체험판)

무인멀티콥터 1종 실기 훈련용 웹 시뮬레이터. 단일 HTML + Three.js, 빌드 없음.
기획·요구사항: 문석훈 교관(군 드론 교관). 마지막 정리: 2026-12-15.

---

## 0. 한눈에 보기

| 항목 | 위치 |
|---|---|
| 저장소 / 브랜치 | `qpthat-glitch/moon` / `claude/fpv-drone-infiltration-game-vmn1ie` |
| 시뮬레이터 | `skydrill/sim.html` (HTML·CSS·JS 한 파일, 약 2,800줄) |
| 홈페이지 | `skydrill/index.html` (첫 접속 화면 → "체험 시작" → sim.html) |
| 공유 링크(Claude 아티팩트) | https://claude.ai/artifact/99iAQnsqSp2CEsn5wGChHf (홈 + sim.html, 마이크용 `dictation` 기능 선언) |
| 자동 테스트 | `skydrill/tests/*.mjs` (Playwright) |
| 이전 작업 (별개 게임) | 저장소 루트 `index.html` = FPV OPERATION 게임. **건드리지 말 것** (manifest.json, sw.js, 아이콘 포함) |

## 1. 실행

```bash
cd moon                         # 저장소 루트
python3 -m http.server 8765
# 브라우저: http://localhost:8765/skydrill/  (홈) → 체험 시작 → sim.html
```

- Three.js는 `skydrill/three.module.min.js`(r160, MIT) 로컬 사본을 먼저 쓰고, 없으면 CDN을 씁니다.
- **음성 인식(구호)**: 크롬 + https 또는 localhost에서 동작합니다. Claude 아티팩트 화면에서는 브라우저 마이크가 막혀 있어 플랫폼 받아쓰기(`claude.use('dictation')`)로 자동 전환합니다. 정식 배포는 GitHub Pages를 권장합니다.
- 아티팩트 화면에서는 CSV 다운로드가 막힙니다(로컬·Pages에서는 동작).

## 2. 파일

| 파일 | 내용 |
|---|---|
| `skydrill/index.html` | 홈페이지(소개, 6단계 흐름, 기능, 코스 평면도, 교관 리포트 예시, 배경, 요구사항, 체험 시작) |
| `skydrill/sim.html` | 시뮬레이터 전체 |
| `skydrill/hero.jpg` | 홈 첫 화면 이미지(시뮬레이터 실제 렌더링, 1600×900) |
| `skydrill/three.module.min.js` | Three.js r160 |
| `skydrill/tests/` | 자동 테스트 스크립트(아래 7장) |
| `skydrill/HANDOFF.md` | 이 문서 |

## 3. 교육생이 보는 진행 순서

1. **설정 마법사**: 이름(로그인) → 조종기 보정(게임패드 축 매핑) → 기체(1종 대형 헥사 / 2종 중형 헥사 / 입문 쿼드) → 배경(잔디 실기장 / 군 훈련장 / 사막, 그래픽 품질) → 바람(방향·풍속·돌풍)·모드(연습/모의시험)
2. **기체로 걸어가기**: WASD 걷기, 마우스 드래그 시점. 구호 "비행 전 점검"
3. **비행 전 점검 (부품 클릭 점검)**: 7개 부품. 각 부품의 점검 동작을 끝내야 이상무/이상 있음 판정 가능. 랜덤 결함 0~2개
   - 프롭 6개: 클릭 → 손으로 돌린 듯 회전 후 감속(깨짐이면 떨림, 빨리 멈춤)
   - 모터 6개: 🌡 온도(정상 22~26°C, 결함 46°C+), 고정나사 4개 순차 표시
   - 암대 6개: 잠금 슬리브 체결 확인
   - 메인프레임: 상판 나사 8개 순차 확인(결함 시 1개 들뜸·균열)
   - GPS: 흔들어 유격 + 나사 4개 조임, 상판 화살표 = 기체 전방(-z)
   - 스키드 좌/우: 휨·균열
   - 배터리: 셀체커 배치 → 밸런스 케이블 연결 애니메이션 → 6S 셀별 4.20V, 총 25.20V, 편차(ALL/셀별 보기). 결함 시 4번 셀 3.71V 불균형 + 팩 부풂
4. **조종기 전원 ON** (기체보다 먼저): 장비 케이스 위 조종기 SKY-TX. 가운데 아래 흰색 전원 버튼 2개 클릭 또는 [⏻ 조종기 전원 켜기] → 부팅 로고 → 안전 확인(스로틀 최하단 등) → 메인 화면
5. **배터리 결합**: 6단계 애니메이션(들기→이동→레일 삽입→잠금 레버 딸깍→커넥터→유격 확인)
6. **기체 전원 ON**: 후면 연결 표시등(뒤쪽 암대 위) **적색 점멸 약 15초(LINK_SEC)** → 조종기와 연결되면 **녹색 점멸**. 그동안 GPS 0→14개. 조종기 LCD에도 RX 연결 표시
7. **조종자 위치(P)로 이동**: 조종기는 들고 감(바닥에서 사라짐)
8. **시동**: 구호 "시동" + CSC(왼쪽 스틱 5시 ↘, 오른쪽 스틱 7시 ↙ 끝, 아래 가운데로 모아 0.5초). 키보드 S+D+↓+← 또는 Space. 음성 "시동"이 인식되면 0.7초 뒤 자동 시동도 됨
   - 시동 전 프롭 정지·무음 → 시동 시 스풀업, 회전수 따라 모터음+프롭 바람 소리 → 시동 끄면 관성 감속
9. **1종 코스 25단계**: 시험관 음성(TTS) 지시, 정지 순간 채점(위치·고도·기수·유지시간·경로·멈춤·구호)
10. **디브리핑**: 하늘 시점 궤적 리플레이, 실수 핀, 채점표 → 기록 저장 → 교관 분석 리포트

## 4. 구현 기능 상세

| 영역 | 상태 |
|---|---|
| 조종기 입력: Gamepad API, 축 보정(localStorage), 모드1/2, CSC 시동(안쪽 모으기만 인정) | 완료 (실제 송신기 시험 필요) |
| 키보드: W/S 스로틀, A/D 러더, 방향키 피치/롤, Space 시동, G GPS↔ATTI, Tab 비행↔걷기, V 마이크, C 구호 수동 확인 | 완료 |
| 배경 3종: 꼬깔·패드·풍향계 위치는 모두 동일(실기장 좌표), 배경만 바뀜 | 완료 |
| 풍향계: 풍향·풍속·돌풍 반응 | 완료 |
| 비행 물리: GPS(위치유지)/ATTI(바람에 밀림), 고도유지, 착지 충격, 추락. 놓친 결함 → 진동·쏠림·GPS 떠돎·배터리 차단 | 완료 |
| 채점 엔진(EX) 25단계 + 구호 음성 인식(ko-KR) | 완료 (규정값은 초안) |
| 디브리핑: 색상 궤적, 기준 경로, 실수 핀, 0.5~4배속, 시점 3종, 고도 그래프 | 완료 |
| 교관 분석 리포트: 교육생별 기록, 일별 점수 그래프, 취약 항목 순위, 구간별 실패율, AI 코칭(규칙 기반), 시험 준비도, CSV | 완료 |
| 기체: 헥사콥터 PBR(카본 직조·아노다이징·클리어코트), 분사 노즐·배선·접이식 관절, 탱크 4면에 7군단 마크, 후면 연결 표시등 | 완료 |
| 조종기 SKY-TX(참고 사진 기반 자체 디자인): 전원 버튼 2개, 긴 토글 4개, 힌지 스텁 안테나, 크롬 손잡이·짐벌, 컬러 LCD, 비행 중 스틱 움직임 반영 | 완료 |
| 셀체커 SKY CELL 6(자체 디자인): 3D 모델 + 화면 패널, ALL/◀/CELL▶ 버튼 | 완료 |
| 실사 잔디(최대 20만 가닥, 하강풍에 눕기), 꼬깔 수술(기체가 정확히 수직 위면 아래로 쫙, 옆이면 반대쪽으로 날림) | 완료 |
| 주변: 숲 능선 3겹, 나무, 철망 펜스, 7군단 드론교육센터, 그늘막·장비·차량·경기장 라인 | 완료 |
| 그래픽 품질 높음/보통/낮음 | 완료 |
| 군 훈련장 배경(militaryRange): 정면 흙 둔덕 위 전차 3대(포신 들어 올림)·장갑차, 좌우 장갑차·전차·트럭, 위장망, 모래주머니 진지, 감시탑, 콘크리트 방호벽, 콘서티나 철조망, 7군단 깃발, 궤도 흙길. 모두 펜스 밖 원경, 코스 에셋은 그대로 | 완료 |
| 잔디 하강풍 개선: 기체 바로 아래 코어(반경 0.75m+고도×0.12)는 강하게 눕고 사방으로 퍼짐, 주변 후광(2.2m+고도×0.35)은 약하게, 고도 7m 이상이면 거의 없음. 자연풍 흔들림은 약하게 | 완료 |
| 왼쪽 비상착륙장(FL) 추가: H 기준 오른쪽 F와 대칭(7.5m), 기존 S 지점 소형 꼬깔은 패드로 대체 | 완료 |
| 꼬깔 1.35배 확대(약 95cm, 수술 포함) | 완료 |
| 홈페이지 첫 화면에 7군단 마크 크게 + 로고·푸터 작은 마크 | 완료 |

### 디자인 원칙 (교관 요청 사항)
- RealFlight·WFLY·셀체커 제품 등은 **참고만**. 이름·로고·외형을 그대로 복제하지 않고 자체 디자인(SKYDRILL, SKY-TX, SKY CELL 6)으로 만듦.
- 드론은 만화풍이 아닌 실사풍. 헥사콥터, 7군단 마크(칠각형·녹색 테두리·주황/청보라·흰색 VII).
- 실제 절차 순서를 그대로 따른다: 점검 → 조종기 ON → 배터리 → 기체 전원 → 연결 확인 → 시동.

## 5. 남은 일 (다음 작업자)

1. **규정값 검수 (가장 중요)**: `sim.html` 상단 `PTS`, `TOL`, `STEPS`. 실제 1종 실기 채점표·구호 대본으로 확정.
   - 좌표: P(0,22.5) H(0,7.5) A(0,0) B(-7.5,0) C(0,-7.5) D(7.5,0) E(0,-40) 비상착륙장 오른쪽 FR(7.5,7.5)·왼쪽 FL(-7.5,7.5) (S 측풍 지점 = FL 위, 비상조작 단계는 현재 FR 사용)
   - 허용오차: 위치 1m, 고도 ±0.5m, 기수 ±15°, 기준고도 3~5m, 멈춤 3초, 호버링 5초
   - 구호 동의어(`call` 배열) 추가
2. 실제 송신기(USB 조이스틱 모드)로 축 방향·CSC 시동 시험. 스틱 부호가 반대면 보정 화면에서 반전.
3. 실제 마이크로 음성 인식 시험(아티팩트 dictation / localhost 크롬 각각). 새 모터 소리 크기 확인.
4. AI 분석 고도화: `buildCoachPrompt(name)`가 LLM용 요약 JSON을 만들어 둠. 서버(Cloudflare Workers / Supabase Edge Function)에서 Claude API 호출 → `.ai` 패널 표시. **API 키를 클라이언트에 넣지 말 것.**
5. 기록 서버 저장: 지금은 localStorage(브라우저별). 여러 PC 기록을 모으려면 로그인 + DB.
6. GitHub Pages 배포(음성 인식·CSV 안정 동작).
7. 선택: 결함 종류 추가(모터 발열 단독 등), 연결 대기 시간 조정(`LINK_SEC`), 배경 추가(해안·설원·야간), 모바일 터치 조종, 상단 상태바·미니맵.

## 6. 코드 지도 (`sim.html` 섹션)

0 규정(PTS/TOL/STEPS) · 1 유틸 · 2 렌더러·하늘·환경맵(updateEnv, MAT) · 2.5 잔디(lawnTex/buildGrass/updateGrass)·7군단 마크(drawEmblem)·주변(forestRidges/treeLine/chainFence/trainingCenter) · 3 배경 · 4 코스(TASSEL 수술, fieldProps, cone) · 5 기체(droneMats/makeDrone/makeBattery+셀체커 3D/layBal/spinProps)·결함(rollDefects/applyDefects/fixDefect) · 6 상태 · 7 입력(updateSticks) · 8 걷기 · 9 비행 전 점검(startPreflight/beginInspect/selectPart/markPart/finishInspect) · **9-B 부품 클릭 점검(CHK, doCheck, chkDone)·셀체커(CC, openCellChk, drawLCD)** · **9-C 조종기(makeTransmitter, drawTxLCD, txStage, txPowerOn, updateTx)·후면 표시등(updateStatusLed)·연결(updateLink, LINK_SEC)** · 배터리 결합(BAT_STAGES, updateBatAnim)·전원(powerOn) · 10 비행 물리(updatePhysics, CSC 시동) · 11 채점 엔진(EX) · 12 비행 기록(REC) · 13 음성(speak, toggleMic, dictation, onHeard) · 14 소리(audioInit, motorSound, beep) · 15 HUD · 16 메뉴 · 17 디브리핑 · 17-B 교육생 분석·AI 코칭 · 18 세션·마법사(startSession) · 19 메인 루프(frame)

진행 단계 값 `G.phase`: setup → walkDrone → inspect → tx → battery → walkP → flight → debrief

디버그 핸들(콘솔 `SKY`): `SKY.G.dtMax = .25`(시간 가속), `SKY.autoCheck('prop')`, `SKY.doCheck('motor', 2)`, `SKY.markPart('ok')`, `SKY.txPowerOn()`, `SKY.onHeard('시동')`, `SKY.toggleArm()`, `SKY.openDebrief()`, `SKY.openCoach('이름')`, `SKY.tx()`, `SKY.drone()`, `SKY.cam()`.

## 7. 테스트 방법

```bash
cd moon && python3 -m http.server 8765 &      # 서버
cd skydrill/tests
node flow.mjs out          # 전체 흐름: 마법사→점검→조종기→배터리→전원(15초 연결)→P→CSC 시동(바깥 조합 불가/안쪽 가능)→이륙
node inspect.mjs out       # 부품 클릭 점검 + 셀체커 스크린샷
node power_link.mjs out    # 조종기 부팅·후면 표시등 적색→녹색
node transmitter.mjs out   # 조종기 전원 버튼 클릭으로 켜기 + 정면/측면 스크린샷
node coach.mjs             # 교관 분석 리포트
```
- Playwright 경로가 `/opt/node-tools/node_modules/playwright/index.mjs`로 고정돼 있음. 다른 PC에서는 `import { chromium } from 'playwright'`로 바꿀 것. 첫 인자는 스크린샷 저장 폴더(미리 만들기).
- SwiftShader(소프트웨어 렌더)는 느려서 `gfx:'low'`, `SKY.G.dtMax`로 시간을 가속합니다. 마지막 실행에서 콘솔 오류 0건.

## 8. 저장 데이터 (localStorage)

- `skydrill.cfg`: 마지막 설정(기체·배경·바람·모드·감도·그래픽 품질)
- `skydrill.cal`: 조종기 보정
- `skydrill.runs`: 비행 기록 배열(이름, 날짜, 점수, 단계별 S/U·실수 항목, 바람, 모드…). 분석 리포트가 사용
- `skydrill.records`: 로그인 화면용 최근 기록 요약

## 9. 작업 이력 (커밋)

| 커밋 | 내용 |
|---|---|
| 34bf86d | SKYDRILL 첫 체험판 + 인수인계 문서 |
| a6e3e66 | 실사 잔디·하강풍, 꼬깔 수술, PBR 헥사콥터·7군단 마크, 배터리 결합 애니메이션, 홈페이지 |
| b103ec2 | 음성 "시동"/"시동 정지"로 시동, 아티팩트 받아쓰기 마이크 |
| a8e0d6e | 부품 클릭 점검 동작, 6S 셀 전압 체커 |
| b2433fa | GPS 상판 전방 화살표 각인 |
| 9f0550b | 조종기 먼저 켜기, 후면 연결 표시등(적→녹), 회전수 연동 소리 |
| 9edb6c1 | 조종기 디자인 개선(전원 버튼 2개, 긴 토글, 안테나, 컬러 LCD) |
| 7d4c99c | CSC 시동 안쪽 모으기만 인정, 키보드 조합 |

## 10. 다음 세션 시작용 메모

새 Claude 세션에서 이어 할 때 이렇게 요청하면 됩니다:
> `qpthat-glitch/moon` 저장소의 `claude/fpv-drone-infiltration-game-vmn1ie` 브랜치에서 `skydrill/HANDOFF.md`를 읽고 SKYDRILL 작업을 이어서 해줘. 아티팩트 https://claude.ai/artifact/99iAQnsqSp2CEsn5wGChHf 도 같은 링크로 업데이트해줘.

아티팩트 재배포 방법: 홈(`index.html`)을 아티팩트 본문으로, `sim.html`·`hero.jpg`·`three.module.min.js`를 같은 경로의 부속 파일로 올리고, 기능 선언 `dictation`을 유지합니다.
