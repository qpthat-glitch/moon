import { open } from './recon_lib.mjs';
const sig = p => p.evaluate(() => SKY.SAR.targets.map(t => t.kind + (t.mv ? 'M' + (t.mv.x | 0) + ',' + (t.mv.z | 0) : (t.x | 0) + ',' + (t.z | 0))).join(' '));
const out = await Promise.all(['c1', 'c2', 'c3', 'c4', 'c5'].map(async c => {
  const a = await open({ sarCard: c }, 640, 400), s1 = await sig(a.p), r = await a.p.evaluate(() => { const S = SKY.SAR, n = {}; S.targets.forEach(t => n[t.kind] = (n[t.kind] || 0) + 1); return { goal: S.card.goal, n, mv: S.targets.filter(t => t.mv).length, night: S.night, jam: S.jamOn, rnd: Math.random.toString().includes('native') }; });
  await a.p.reload(); await a.p.waitForTimeout(400); await a.p.evaluate(() => { SKY.renderer.render = () => {}; SKY.SAR.start(); }); const s2 = await sig(a.p); await a.b.close(); return c + ' 같은배치 ' + (s1 === s2) + ' ' + JSON.stringify(r) + ' ERR ' + (a.E[0] || '없음');
})); console.log(out.join('\n'));
