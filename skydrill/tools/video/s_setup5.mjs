// 설정 화면 + 환경 몽타주
import { openSim } from './lib.mjs';
const S = await openSim('setup5', { rules: false, bg: 'grass', cone: 'orange', mark: 'corps7', windSpd: 2, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, gfx: 'high', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a);
await S.tag('SKYDRILL · 훈련 설정');
await S.rec(1);
await pg.fill('#inName', '교육생 A'); await S.cap('교육생 이름으로 시작 — 비행 기록이 이름별로 쌓입니다'); await S.rec(4);
await ev(() => SKY.wiz.next()); await S.cap('실제 조종기(USB)를 그대로 연결', '스틱 축 · 방향 · 끝값을 화면에서 보정 · 자세모드 스위치 지정'); await S.rec(4.5);
await ev(() => SKY.wiz.next()); await S.cap('훈련 기체 선택 · 기체 마크 교체', '1종 대형 헥사콥터 · 2종 · 입문 기체'); await S.rec(4.5);
await ev(() => SKY.wiz.next()); await S.cap('훈련장 배경 · 꼬깔 색 선택', '잔디 · 군 훈련장 · 설원 동계 훈련장 · 시간대 · 안개 · 비/눈'); await S.rec(4.5);
await ev(() => SKY.wiz.next()); await S.cap('바람 · 훈련 모드', '연습(버튼 구호 인정) · 모의시험(음성 구호만) · 돌발상황 · 원주 방향'); await S.rec(4.5);
await ev(() => document.getElementById('advSet') && (document.getElementById('advSet').open = true)); await S.rec(2.5);
await S.close();
