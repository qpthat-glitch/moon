# SKYDRILL 다음 세션 시작 프롬프트 (복사해서 붙여넣기)

```
나는 문석훈, 군 드론 교관이야. 우리가 만들고 있는 "SKYDRILL"(무인멀티콥터 1종 실기 훈련 웹 시뮬레이터) 작업을 이어서 해줘. 한국어로 대화해줘.

[저장 위치]
- GitHub 저장소: qpthat-glitch/moon
- 작업 브랜치: claude/fpv-drone-infiltration-game-vmn1ie  (여기에만 커밋·푸시)
- 시뮬레이터 본체: skydrill/sim.html  (HTML·CSS·JS 한 파일, Three.js r160, 빌드 없음)
- 홈페이지: skydrill/index.html  (7군단 마크, "체험 시작" → sim.html)
- 부속: skydrill/three.module.min.js, skydrill/hero.jpg
- 인수인계 문서: skydrill/HANDOFF.md  ← 먼저 전체를 읽어줘 (기능표, 코드 지도, 테스트 방법, 로드맵)
- 자동 테스트: skydrill/tests/*.mjs  (course_auto(오토파일럿 전 코스 채점), procedure(비행 전·후 절차), flow, inspect, transmitter, coach, replay, replay_saved, emergency, physics, atmos, camera, hud, inspect_ui, tassel — Playwright, 하나씩 실행)
- 채점 규정: skydrill/SCORING.md  (교관 제공 채점표·구호표 정본 + 6장 '교관 확인이 필요한 가정')
- 공유 링크(Claude 아티팩트): https://claude.ai/artifact/8dy8773kYTuAbPEBmqV48Y (현재 사용 중인 미리보기 링크. 원래 링크 99iAQnsqSp2CEsn5wGChHf 는 다른 계정 소유)
  → 수정하면 새 링크 만들지 말고 이 링크로 업데이트. 본문=index.html(3번째 줄부터, </head><body></body></html> 제거), 부속 파일 sim.html, dictation 기능 유지
- 마지막 커밋: 2026-12-16 v0.5 채점표·구호표 반영 커밋 (git log 확인)

[건드리지 말 것]
- 저장소 루트 index.html(FPV 게임), manifest.json, sw.js, 아이콘

[현재까지 완성된 것]
- 구호표 순서 흐름(v0.5): 설정(기준고도 선택) → 비행준비 → 배터리 장착 → 조종기 ON → 기체점검(부품 클릭) → 배터리 연결(셀체크 6S, 연결=기체 전원) → GPS 확인(표시등 적→녹) → 조종자 위치로 → 비행장 안전점검(풍향 문구 자동) → 시동(CSC/음성) → 5개 과제 22단계(이륙·공중정지·삼각·원주·비상착륙·정상접근 ATTI) → 비행 후 절차(배터리 분리·조종기 OFF·기체점검·퇴장·비행일지 자동) → 디브리핑(교관 채점표 100점) → 교관 분석
- 채점: 교관 제공 평가 점검표 100점 감점제(과제별 항목 1회), 합격 70점(교관 확정). 단계마다 시작 구호 + '정지' 구호, 정지 후 5초
- 저장 리플레이(IndexedDB): 교관이 나중에 하늘/꼬깔 정밀/조종자/자유/추적/자동 연출 시점으로 다시보기, 작은 화면, 계기 표시 항목 선택(m/ft·배터리 등)
- 실사 헥사콥터 + 7군단 마크, GPS 전방 화살표, 시동 후에만 프롭 회전·모터 소리
- 실사 잔디 + 하강풍(바로 아래 강하게, 주변 약하게), 꼬깔 수술(1.35배 크기)
- 배경 '군 훈련장'(멀리 전차·장갑차·철조망·초소), 좌우 대칭 비상착륙장 FL/FR
- 음성 구호 채점(아티팩트 dictation / 크롬 음성인식), 교관 분석 리포트
- 디브리핑 정답 고스트(청록 반투명 기체) + 이탈선 + 구간 분석 탭(구간별 좌우·고도 최대 이탈, 기준시간 비교, 감점 사유, 구간만 재생) + 자동 연출 시점
- 교관 돌발상황(돌풍·GPS 상실·모터 이상·배터리 저전압, 숫자키 5~8 또는 무작위) + 대응 채점, 분석 리포트 연동
- 물리: 난류·지면효과·배터리 전압 강하 / 환경: 한낮·아침·노을, 안개·비·눈, 설원 배경 / 비행 카메라 조종자·추적·상공(K)

[디자인 원칙]
- RealFlight·WFLY·셀체커 등 실제 제품은 참고만, 자체 디자인(SKYDRILL, SKY-TX, SKY CELL 6)
- 실제 절차 순서를 그대로 따를 것, 만화풍 금지(실사풍)

[다음 할 일 — HANDOFF.md 5-1 로드맵]
1순위: SCORING.md 6장 가정 확인 결과 반영(합격선 70점은 확정. 남은 것: 콘 간격, 원주 방향, 비상 2m 상승 위치, 비상착륙장 좌/우, 스틱·안전거리 기준, 비상착륙 후 시동 OFF)
그다음: 실제 조종기 USB 테스트 → ANALYSIS.md 순서(구간 연습 모드, 훈련 결과 보고서, 한국 실기장 배경) → 정식 배포(GitHub Pages, PWA) → 기록 서버(교육생 계정, B2B 구독) → 남은 것(모터 6개 개별 추력, 구름 그림자·야간, 리플레이 영상 저장)

HANDOFF.md를 읽고 1순위부터 시작해줘. 작업 후에는 테스트(Playwright 스크린샷), 커밋·푸시, 아티팩트 같은 링크로 재배포, HANDOFF.md 갱신까지 해줘.
```
