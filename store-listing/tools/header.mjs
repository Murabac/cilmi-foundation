import { chromium } from 'playwright';
import fs from 'fs';
const [OUT,BRAND]=process.argv.slice(2);
const mark='data:image/png;base64,'+fs.readFileSync(BRAND+'/cilmi-mark-reversed.png').toString('base64');
const W=5244,H=2950;
const html=`<!doctype html><html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&display=swap"><style>
body{margin:0;width:${W}px;height:${H}px;overflow:hidden;font-family:Manrope;position:relative;
background:radial-gradient(ellipse 40% 45% at 50% 42%,#1f5a58 0%,rgba(15,61,62,0) 70%),linear-gradient(180deg,#0F3D3E,#082426)}
.pat{position:absolute;inset:0;background-image:url(${mark});background-size:150px 180px;background-repeat:space;opacity:.045;
 -webkit-mask-image:radial-gradient(ellipse 60% 60% at 50% 45%,transparent 25%,#000 70%)}
.c{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:120px}
.glow{position:absolute;width:900px;height:900px;left:50%;top:42%;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(227,194,90,.22),rgba(227,194,90,0) 65%)}
</style></head><body><div class="pat"></div><div class="glow"></div>
<div class="c">
 <img src="${mark}" style="height:430px;filter:drop-shadow(0 0 40px rgba(227,194,90,.35))">
 <div style="color:#F4F1EA;font-weight:800;font-size:190px;letter-spacing:-.01em;margin-top:70px">CILMI Foundation</div>
 <div style="color:#E3C25A;font-weight:600;font-size:78px;margin-top:34px">Family tree and contributions for Reer Ahmed Cilmi</div>
</div></body></html>`;
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:W,height:H}});
await p.setContent(html,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready);
fs.mkdirSync(OUT,{recursive:true});
await p.screenshot({path:OUT+'/universal-5244x2950.png'}); await b.close();
