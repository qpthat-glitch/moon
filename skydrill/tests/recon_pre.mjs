// 정찰: 비행 전 점검 → 비행 모드 선택. OUT=폴더 로 화면 저장
import { open } from './recon_lib.mjs';
const O = process.env.OUT, { b, p, E, shot } = await open({ gfx: 'mid' }), sh = async n => { if (O) { await p.waitForTimeout(700); await p.evaluate(() => { window._n = 8; }); await p.waitForFunction(() => window._n <= 0); await p.screenshot({ path: `${O}/pr_${n}.png` }); } };
await p.waitForTimeout(400); const ok = () => p.click('#spOkI'), dis = () => p.isDisabled('#spOkI');
await sh(0); await ok(); await sh(1); await ok(); await ok(); console.log('조종기 끔 → 잠김', await dis()); await p.click('#spTxOn'); await ok(); console.log('카메라 안 움직임 → 잠김', await dis());
for (const g of ['u', 'd', 'd', 'd', 'l', 'l', '+']) await p.click(`[data-g="${g}"]`); await sh(2); await ok(); console.log('위성 전 → 잠김', await dis()); await p.waitForFunction(() => SKY.SAR.sats >= 10, null, { timeout: 60000 }); await ok(); await ok();
console.log('모두', await p.evaluate(() => SKY.SAR.preOk.every(Boolean))); await p.click('#spN'); await sh(3);
await p.click('#spAt'); console.log('자세모드', await p.evaluate(() => [SKY.SAR.fm, document.getElementById('sarHud').style.visibility])); await p.waitForTimeout(500); await p.keyboard.press('KeyM'); await p.waitForTimeout(200); await p.click('#spAu'); console.log('자동 → 지도', await p.isVisible('#spMap'), await p.evaluate(() => SKY.SAR.pStep)); await sh(4); console.log('ERR', E.join('|') || '없음'); await b.close();
