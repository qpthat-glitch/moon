// 첫 화면(홈) + 연습 모드 / 모의시험(평가) 모드 설명
import { openSim } from './lib.mjs';
const S = await openSim('mode5', { rules: false, bg: 'grass', cone: 'orange', mark: 'corps7', windSpd: 2, windDir: 270, gust: 1, run: 'practice', baseAlt: 3, gfx: 'low', ui: '1' });
const pg = S.pg, ev = (f, a) => pg.evaluate(f, a);
await S.tag('SKYDRILL · 훈련 모드');
await pg.fill('#inName', '교육생 A'); for (let i = 0; i < 4; i++) { await ev(() => SKY.wiz.next()); await S.tick(300); }
await ev(() => { document.querySelector('#segRun button[data-v=practice]').click(); });
await S.cap('훈련 모드는 두 가지 — ① 연습 모드', '구호는 버튼으로도 인정 · 실수하면 바로 이유를 알려줌 · 시점 전환 · 구간 연습'); await S.rec(6);
await ev(() => { document.querySelector('#segRun button[data-v=exam]').click(); });
await S.cap('② 모의시험(평가) 모드', '실제 시험처럼 음성 구호만 인정 · 조종자 시점 고정 · 결과는 채점표로'); await S.rec(6);
await ev(() => { document.querySelector('#segRun button[data-v=practice]').click(); });
await S.cap('이 영상은 연습 모드로 진행합니다', '시작하면 조종자 준수사항부터'); await S.rec(3.5);
await S.close();
