// 홈페이지(index.html)
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const dir = '/tmp/claude-0/s/031272210547/scratchpad/video/frames/home5'; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
await pg.goto('http://localhost:8765/skydrill/index.html'); await pg.waitForTimeout(2500);
await pg.addStyleTag({ content: `#vcap{position:fixed;left:0;right:0;bottom:84px;margin:auto;width:fit-content;max-width:60vw;z-index:9999;font:700 30px "Noto Sans KR",sans-serif;color:#fff;background:rgba(8,14,20,.72);padding:12px 26px;border-radius:12px;border-left:6px solid #ff8a1f;text-align:center;word-break:keep-all}#vcap small{display:block;font-weight:500;font-size:20px;color:#ffd2a8;margin-top:4px}` });
await pg.evaluate(() => { const d = document.createElement('div'); d.id = 'vcap'; d.innerHTML = '웹 브라우저에서 바로 실행 — 설치 없이<small>홈페이지에서 "체험 시작"</small>'; document.body.appendChild(d); });
let n = 0; const shot = async () => { fs.writeFileSync(`${dir}/${String(n++).padStart(5, '0')}.jpg`, await pg.screenshot({ type: 'jpeg', quality: 90 })); };
const H = await pg.evaluate(() => document.body.scrollHeight - innerHeight);
for (let i = 0; i < 150; i++) { const y = i < 60 ? 0 : Math.min(H, (i - 60) / 90 * Math.min(H, 900)); await pg.evaluate(y => scrollTo(0, y), y); await shot(); }
console.log('home5 frames', n); await b.close();
