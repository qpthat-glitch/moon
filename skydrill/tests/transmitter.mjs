import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const o=process.argv[2];
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage({viewport:{width:960,height:540}});
p.setDefaultTimeout(180000);
await p.addInitScript(()=>localStorage.setItem('skydrill.cfg', JSON.stringify({gfx:'low'}))); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.fill('#inName','테스트'); for(let i=0;i<5;i++){await p.evaluate(()=>SKY.wiz.next()); await p.waitForTimeout(300);}
await p.evaluate(()=>{SKY.G.dtMax=.25}); await p.waitForTimeout(2500);
await p.evaluate(()=>{SKY.G.walk.pos.set(0,1.6,10);}); await p.waitForTimeout(3000);
for(const k of ['prop','motor','arm','frame','gps','skid','battery']) await p.evaluate(k=>{SKY.autoCheck(k);SKY.markPart('ok')},k);
await p.waitForTimeout(3500);
await p.screenshot({path:o+'/x1_off.png'});
// click on power button via projection
const pt = await p.evaluate(()=>{const b=SKY.tx().pwBtns[0]; const v=b.getWorldPosition(b.position.clone()); v.project(SKY.cam()); return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight];});
console.log('btn at',pt); await p.mouse.click(pt[0],pt[1]); await p.waitForTimeout(400);
console.log('on?',await p.evaluate(()=>!!SKY.tx().anim||SKY.tx().on));
await p.evaluate(()=>{SKY.G.dtMax=.05}); await p.waitForTimeout(2500); await p.evaluate(()=>{SKY.G.dtMax=.25});
await p.evaluate(()=>{const t=SKY.tx(); t.anim=null; t.t=3; });  // keep on main screen
await p.evaluate(()=>{const f=SKY.tx().g.getWorldPosition(SKY.G.insp.focus);});
await p.waitForTimeout(2500); await p.screenshot({path:o+'/x2_on.png'});
await p.evaluate(()=>{SKY.G.insp.yaw=-1.1; SKY.G.insp.pitch=.5; SKY.G.insp.dist=.45;}); await p.waitForTimeout(2500); await p.screenshot({path:o+'/x3_side.png'});
console.log('ERR',errs.join('\n'));
await b.close();
