import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage({viewport:{width:1100,height:760}});
p.setDefaultTimeout(180000);
const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/skydrill/sim.html'); await p.waitForTimeout(3000);
await p.evaluate(()=>{
  const ids=SKY.STEPS.map(s=>s.id), runs=[]; const miss=['고도','기수 방향','정지 위치','구호 "이륙"','러더턴 기수','멈춤'];
  for(let d=12;d>=0;d--) for(let k=0;k<3;k++){ const ts=Date.now()-d*864e5-k*3600e3; const dt=new Date(ts);
    const lvl=.45+(12-d)*.035+Math.random()*.08; const steps=ids.map(id=>{const f=Math.random()>lvl; return {id,g:f?'U':'S',miss:f?[miss[(id.length+k)%miss.length]]:[]}});
    runs.push({name:'김교육',ts,day:`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`,ac:'big',bg:'grass',wind:k*2.5,gust:1,run:d<4?'exam':'practice',dur:600,pass:steps.every(s=>s.g==='S'),score:Math.round(lvl*100),sCnt:steps.filter(s=>s.g==='S').length,n:ids.length,pre:{g:'S',miss:[]},steps,faults:2});}
  localStorage.setItem('skydrill.runs',JSON.stringify(runs));
  SKY.openCoach('김교육');
});
await p.waitForTimeout(1500);
await p.screenshot({path:process.argv[2]+'/c1.png'});
await p.evaluate(()=>document.querySelector('#coach .wiz').scrollIntoView({block:'end'})); await p.evaluate(()=>0);
await p.waitForTimeout(500); await p.screenshot({path:process.argv[2]+'/c2.png'});
console.log('ERR',errs.join('\n')); await b.close();
