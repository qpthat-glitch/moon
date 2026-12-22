import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage({viewport:{width:640,height:360}});
p.setDefaultTimeout(180000);
await p.addInitScript(()=>localStorage.setItem('skydrill.cfg', JSON.stringify({rules:false,gfx:'low'}))); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(4000);
await p.screenshot({path:process.argv[2]+'/s0.png'});
await p.fill('#inName','테스트'); for(let i=0;i<5;i++){await p.click('#wizNext'); await p.waitForTimeout(400);}
await p.waitForTimeout(3000);
await p.evaluate(()=>{SKY.G.dtMax=.2;});
await p.screenshot({path:process.argv[2]+'/s1.png'});
// 비행 전 절차 빠르게 통과(구호표 순서: 배터리 장착 → 조종기 ON → 기체점검 → 배터리 연결 → GPS 확인 → 조종자 위치 → 안전점검)
const ph = () => p.evaluate(() => SKY.G.phase), until = async (f, n = 400) => { for (let i = 0; i < n && !(await f()); i++) await p.waitForTimeout(250); };
await p.evaluate(()=>{SKY.G.dtMax=.25; SKY.G.walk.pos.set(0,1.6,10);}); await until(async () => await ph() === 'battery');
await p.click('#btnBat'); await until(async () => await ph() === 'tx');
await p.evaluate(()=>SKY.txPowerOn()); await until(async () => await ph() === 'inspect');
await p.screenshot({path:process.argv[2]+'/s2.png'});
for(const k of ['prop','motor','arm','frame','gps','skid','battery']) await p.evaluate(k=>{SKY.autoCheck(k);SKY.markPart('ok')},k);
await until(() => p.evaluate(() => SKY.G.pre.ready)); await p.evaluate(() => SKY.gpsConfirmed());
console.log(await ph());
await p.evaluate(()=>{SKY.G.walk.pos.set(0,1.6,22.5);}); await until(async () => await ph() === 'field');
// 비행장 안전점검: 항목별 구호(정면 → 인원 → 장애물 → 풍향풍속 → 시정 → 날씨) 후 이상 무
for (const t of ['비행장 정면', '인원 이상무', '장애물 이상무', '풍향 풍속 동풍 2미터', '시정 상태 이상무', '날씨 맑음']) { await p.evaluate(t => SKY.onHeard(t), t); await p.waitForTimeout(250); }
await p.click('#btnField'); await p.waitForTimeout(1000);
console.log(await ph());
await p.evaluate(()=>{SKY.G.dtMax=.2});
for (const ks of [['KeyS','KeyA','ArrowDown','ArrowRight'],['KeyS','KeyD','ArrowDown','ArrowLeft']]) { for(const k of ks) await p.keyboard.down(k); await p.waitForTimeout(9000); for(const k of ks) await p.keyboard.up(k); await p.waitForTimeout(800); console.log(ks.join('+'),'armed=',await p.evaluate(()=>SKY.F.armed)); }
await p.evaluate(()=>{SKY.G.dtMax=.2});
await p.waitForTimeout(2500); console.log('ARMED',await p.evaluate(()=>SKY.F.armed+' '+SKY.EX.results.map(r=>r.id+r.g))); await p.evaluate(()=>SKY.onHeard('이륙')); await p.keyboard.down('KeyW'); await p.waitForTimeout(5000); await p.keyboard.up('KeyW');
for (let i = 0; i < 40 && (await p.evaluate(() => SKY.EX.i)) < 2; i++) await p.waitForTimeout(1000);
console.log(await p.evaluate(()=>JSON.stringify({ph:SKY.G.phase,y:SKY.F.pos.y,i:SKY.EX.i,r:SKY.EX.results.map(r=>r.id+r.g)})));
await p.screenshot({path:process.argv[2]+'/s3.png'});
await p.evaluate(()=>SKY.openDebrief()); await p.waitForTimeout(3000);
await p.screenshot({path:process.argv[2]+'/s4.png'});
console.log('ERR',errs.join('\n'));
await b.close();
