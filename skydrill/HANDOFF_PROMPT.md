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
- 자동 테스트: skydrill/tests/*.mjs  (flow, inspect, power_link, transmitter, coach — Playwright)
- 공유 링크(Claude 아티팩트): https://claude.ai/artifact/99iAQnsqSp2CEsn5wGChHf
  → 수정하면 새 링크 만들지 말고 이 링크로 업데이트. 본문=index.html(3번째 줄부터, </head><body></body></html> 제거), 부속 파일 sim.html, dictation 기능 유지
- 마지막 커밋: ce99478 이후 인수인계 갱신 커밋

[건드리지 말 것]
- 저장소 루트 index.html(FPV 게임), manifest.json, sw.js, 아이콘

[현재까지 완성된 것]
- 10단계 흐름: 설정 → 기체로 걷기 → 비행 전 점검(부품 클릭: 프롭 회전·파손, 모터 발열, 프레임 나사, GPS 나사, 6S 셀체커 4.20V×6 / 총 25.20V) → 조종기 전원 ON(전원 버튼 2개, LCD 부팅) → 배터리 결합 → 기체 전원 → 후면 표시등 적색 점멸 → 약 15초 후 녹색(연결) → 조종자 위치 P로 이동 → CSC 시동(왼쪽 5시 + 오른쪽 7시, 아래 가운데로 모으기) 또는 음성 "시동" → 1종 코스 비행·채점 → 디브리핑 → 교관 분석
- 실사 헥사콥터 + 7군단 마크, GPS 전방 화살표, 시동 후에만 프롭 회전·모터 소리
- 실사 잔디 + 하강풍(바로 아래 강하게, 주변 약하게), 꼬깔 수술(1.35배 크기)
- 배경 '군 훈련장'(멀리 전차·장갑차·철조망·초소), 좌우 대칭 비상착륙장 FL/FR
- 음성 구호 채점(아티팩트 dictation / 크롬 음성인식), 교관 분석 리포트

[디자인 원칙]
- RealFlight·WFLY·셀체커 등 실제 제품은 참고만, 자체 디자인(SKYDRILL, SKY-TX, SKY CELL 6)
- 실제 절차 순서를 그대로 따를 것, 만화풍 금지(실사풍)

[다음 할 일 — HANDOFF.md 5-1 로드맵]
1순위: 비행 궤적 리플레이 + 정답 고스트 드론(구간별 이탈·감점 표시)
그다음: 실제 채점표·구호 반영(내가 자료 줄게) → 교관 돌발상황 모드 → 물리 고도화(지면효과·난류) → 환경(시간대·비·안개) → 카메라 연출 → 정식 배포·기록 서버(B2B 구독)

HANDOFF.md를 읽고 1순위부터 시작해줘. 작업 후에는 테스트(Playwright 스크린샷), 커밋·푸시, 아티팩트 같은 링크로 재배포, HANDOFF.md 갱신까지 해줘.
```
