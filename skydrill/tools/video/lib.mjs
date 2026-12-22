// 홍보 영상 녹화 공통: 가상 시계(page.clock)로 한 프레임씩 진행 → 화면 스트림(screencast)에서 프레임 저장
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'fs';

export async function openSim(name, cfg, { w = 1280, h = 720 } = {}) {
  const dir = `/tmp/claude-0/s/031272210547/scratchpad/video/frames/${name}`;
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: w, height: h } }); const pg = await ctx.newPage();
  pg.setDefaultTimeout(600000);
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.clock.install({ time: new Date('2026-12-22T10:00:00') });
  const marks = cfg.__marks; delete cfg.__marks;
  await pg.addInitScript(([c, m]) => { localStorage.setItem('skydrill.cfg', JSON.stringify(c)); if (m) localStorage.setItem('skydrill.marks', m); try { speechSynthesis.speak = () => {}; } catch (e) {} }, [cfg, marks]);
  await pg.goto('http://localhost:8765/skydrill/sim.html');
  for (let i = 0; i < 300 && !(await pg.evaluate(() => !!window.SKY)); i++) await pg.clock.runFor(100);
  // 자막·타이틀 오버레이
  await pg.addStyleTag({ content: `
    #vcap{position:fixed;left:0;right:0;bottom:84px;margin:auto;width:fit-content;max-width:60vw;z-index:9999;pointer-events:none;
      font:700 30px "Noto Sans KR","WenQuanYi Zen Hei",sans-serif;color:#fff;background:rgba(8,14,20,.72);padding:12px 26px;border-radius:12px;
      border-left:6px solid #ff8a1f;letter-spacing:-.5px;text-align:center;transition:none;word-break:keep-all}
    #vcap small{display:block;font-weight:500;font-size:20px;color:#ffd2a8;margin-top:4px}
    #vcap.hide{display:none}
    #vtag{position:fixed;left:28px;top:24px;z-index:9999;pointer-events:none;font:800 18px "Noto Sans KR",sans-serif;color:#0f2230;background:#ff8a1f;padding:6px 14px;border-radius:8px;letter-spacing:1px}
    #vtag.hide{display:none}
    #vspd{position:fixed;right:28px;bottom:120px;z-index:9999;font:800 26px "Noto Sans KR",sans-serif;color:#fff;background:rgba(0,0,0,.5);padding:4px 14px;border-radius:8px}
    #vspd.hide{display:none}
    #vcard{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
      background:radial-gradient(ellipse at center,rgba(12,28,40,.86),rgba(4,8,12,.97));color:#fff;font-family:"Noto Sans KR",sans-serif;text-align:center}
    #vcard.hide{display:none}
    #vcard h1{font:900 96px "Noto Sans KR",sans-serif;letter-spacing:8px;margin:0}#vcard h1 b{color:#ff8a1f}
    #vcard h2{font:700 40px "Noto Sans KR",sans-serif;margin:0}#vcard p{font:500 26px "Noto Sans KR",sans-serif;color:#c8d6e0;margin:0}
  ` });
  await pg.evaluate(() => { for (const id of ['vcap', 'vtag', 'vspd', 'vcard']) { const d = document.createElement('div'); d.id = id; d.className = 'hide'; document.body.appendChild(d); } });
  const cdp = await ctx.newCDPSession(pg);
  let pend = null; cdp.on('Page.screencastFrame', f => { cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); if (pend) { const r = pend; pend = null; r(f.data); } });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: w, maxHeight: h, everyNthFrame: 1 });
  let n = 0, last = null;
  const S = {
    pg, errs, dir,
    get n() { return n; },
    async tick(ms = 1000 / 60) { await pg.clock.runFor(ms); },
    // sec 초 분량 녹화. speed: 게임 시간 배속(시뮬 dt = 1/30 × speed)
    async rec(sec, speed = 1, each) {
      await pg.evaluate(s => { SKY.G.timeScale = 2 * s; SKY.G.dtMax = Math.max(.05, 2 * s / 60 + .002); }, speed);
      const N = Math.round(sec * 30);
      for (let i = 0; i < N; i++) {
        if (each) await each(i);
        const p = new Promise(r => pend = r); await pg.clock.runFor(1000 / 60);
        const d = await Promise.race([p, new Promise(r => setTimeout(() => r(null), 4000))]);
        const buf = d ? Buffer.from(d, 'base64') : last; if (buf) { fs.writeFileSync(`${dir}/${String(n).padStart(5, '0')}.jpg`, buf); last = buf; n++; }
      }
    },
    async cap(t, sub) { await pg.evaluate(([t, sub]) => { const e = document.getElementById('vcap'); if (!t) return e.className = 'hide'; e.className = ''; e.innerHTML = t + (sub ? `<small>${sub}</small>` : ''); }, [t, sub]); },
    async tag(t) { await pg.evaluate(t => { const e = document.getElementById('vtag'); e.className = t ? '' : 'hide'; e.textContent = t || ''; }, t); },
    async spd(t) { await pg.evaluate(t => { const e = document.getElementById('vspd'); e.className = t ? '' : 'hide'; e.textContent = t || ''; }, t); },
    async card(html) { await pg.evaluate(h => { const e = document.getElementById('vcard'); e.className = h ? '' : 'hide'; e.innerHTML = h || ''; }, html); },
    async close() { await cdp.send('Page.stopScreencast').catch(() => {}); console.log(name, 'frames', n, 'ERR', errs.join(' | ') || '없음'); await b.close(); },
  };
  return S;
}
