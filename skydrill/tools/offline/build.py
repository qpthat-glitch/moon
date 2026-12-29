import base64,sys
import os; d=os.path.dirname(os.path.abspath(__file__))+'/../../'; s=open(d+'sim.html',encoding='utf-8').read()
a="try { THREE = await import('./three.module.min.js'); }\ncatch (e) { THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js'); }"
assert s.count(a)==1
b=base64.b64encode(open(d+'three.module.min.js','rb').read()).decode()
s=s.replace(a,"{ const u = URL.createObjectURL(new Blob([Uint8Array.from(atob('"+b+"'), c => c.charCodeAt(0))], { type: 'text/javascript' })); THREE = await import(u); }")
open(sys.argv[1],'w',encoding='utf-8').write(s)
