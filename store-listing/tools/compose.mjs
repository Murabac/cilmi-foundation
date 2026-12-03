import { chromium } from 'playwright';
import fs from 'fs';
const S=process.argv[2], OUT=process.argv[3], BRAND=process.argv[4];
const img=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const mark=img(BRAND+'/cilmi-mark-reversed.png');
const logoH=img(BRAND+'/cilmi-logo-horizontal-reversed.png');
const shots=[
 ['01-home','02-home','Qoyska oo dhan, hal meel','Your whole family in one place','#0F3D3E'],
 ['02-family-tree','03-family-tree','Geedka qoyska, jiil jiil','Explore the family tree, generation by generation','#0F3D3E'],
 ['03-lineage','04-lineage','Abtirsiintaada oo dhammaystiran','Your full lineage, back to Ahmed Cilmi','#0F3D3E'],
 ['04-give','06-give','Qaadhaanka ku bixi ZAAD ama e-Dahab','Pay your monthly contribution in seconds','#0F3D3E'],
 ['05-member-card','05-member-card','Xubin kasta, kaadhkiisa','Every member’s details, call or WhatsApp in one tap','#0b2c2d'],
 ['06-treasury','07-admin-treasury','Sanduuqa qoyska oo cad','A clear, shared view of the family treasury','#0F3D3E'],
];
const FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap">';
const phone=(src,bar,w)=>{const r=w/390;return `
<div style="width:${w}px;padding:${14*r}px;border-radius:${62*r}px;background:#081f20;box-shadow:0 ${40*r}px ${90*r}px rgba(0,0,0,.45),0 0 0 ${2*r}px rgba(227,194,90,.35);position:relative">
 <div style="border-radius:${48*r}px;overflow:hidden;background:${bar}">
  <div style="height:${50*r}px;display:flex;align-items:center;justify-content:space-between;padding:0 ${34*r}px;color:#F4F1EA;font:600 ${16*r}px Manrope;position:relative">
   <span style="padding-left:${8*r}px">9:41</span>
   <div style="position:absolute;left:50%;top:${11*r}px;transform:translateX(-50%);width:${110*r}px;height:${32*r}px;border-radius:${20*r}px;background:#000"></div>
   <span style="display:flex;gap:${6*r}px;align-items:center">
    <svg width="${18*r}" height="${12*r}" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#F4F1EA"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#F4F1EA"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#F4F1EA"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#F4F1EA"/></svg>
    <svg width="${26*r}" height="${12*r}" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="#F4F1EA" opacity=".5"/><rect x="2.5" y="2.5" width="18" height="7" rx="1.5" fill="#F4F1EA"/><rect x="23.5" y="4" width="1.8" height="4" rx=".9" fill="#F4F1EA" opacity=".5"/></svg>
   </span></div>
  <img src="${src}" style="display:block;width:100%">
 </div></div>`;};
const page=(W,H,body)=>`<!doctype html><html><head>${FONT}<style>
*{box-sizing:border-box}body{margin:0;width:${W}px;height:${H}px;overflow:hidden;font-family:Manrope,sans-serif;
background:radial-gradient(ellipse 80% 55% at 50% 0%,#1d5b5a 0%,rgba(15,61,62,0) 70%),radial-gradient(ellipse 60% 40% at 50% 100%,rgba(201,162,39,.16),rgba(0,0,0,0) 70%),linear-gradient(180deg,#0F3D3E,#0a2a2b);position:relative}
</style></head><body>${body}</body></html>`;
function portrait(W,H,s,phoneFrac,topFrac){
  const k=W/1320, pw=Math.round(W*phoneFrac);
  return page(W,H,`
  <img src="${mark}" style="position:absolute;right:${-W*.12}px;bottom:${H*.02}px;width:${W*.6}px;opacity:.05">
  <div id="tx" style="position:absolute;top:${H*topFrac}px;left:0;right:0;text-align:center;padding:0 ${80*k}px;text-wrap:balance">
   <div style="color:#E3C25A;font-weight:700;letter-spacing:.32em;font-size:${36*k}px">CILMI FOUNDATION</div>
   <div style="color:#F4F1EA;font-weight:800;font-size:${104*k}px;line-height:1.08;margin-top:${34*k}px;letter-spacing:-.01em">${s[2]}</div>
   <div style="color:#BFD9D4;font-weight:500;font-size:${44*k}px;line-height:1.3;margin-top:${30*k}px">${s[3]}</div>
  </div>
  <div id="ph" style="position:absolute;left:50%;top:0;transform-origin:top center">${phone(img(S+'/raw/'+s[1]+'.png'),s[4],pw)}</div>
  <script>window.fit=()=>{const t=document.getElementById('tx').getBoundingClientRect().bottom+${70*k};const ph=document.getElementById('ph');const h=ph.offsetHeight;const sc=Math.min(1,(${H}-t-${H*0.035})/h);ph.style.top=t+'px';ph.style.transform='translateX(-50%) scale('+sc+')';}</script>`);
}
const b=await chromium.launch();
async function shot(html,W,H,file){
  const p=await b.newPage({viewport:{width:W,height:H}});
  await p.setContent(html,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready);
  await p.evaluate(()=>window.fit&&window.fit());
  fs.mkdirSync(file.substring(0,file.lastIndexOf('/')),{recursive:true});
  await p.screenshot({path:file}); await p.close();
}
const sets=[
 ['app-store/iphone-6.3',1206,2622,.72,.065],
 ['app-store/iphone-6.9',1320,2868,.72,.065],
 ['app-store/iphone-6.5',1284,2778,.72,.065],
 ['app-store/ipad-13',2064,2752,.5,.05],
 ['google-play/phone',1080,1920,.62,.07],
 ['google-play/tablet-7in',1200,1920,.58,.07],
 ['google-play/tablet-10in',1600,2560,.56,.065],
];
for (const [dir,W,H,pf,tf] of sets) for (const s of shots) await shot(portrait(W,H,s,pf,tf),W,H,`${OUT}/${dir}/${s[0]}.png`);
// feature graphic
const fg=page(1024,500,`
 <img src="${mark}" style="position:absolute;left:-60px;bottom:-80px;width:420px;opacity:.05">
 <div style="position:absolute;left:64px;top:0;bottom:0;width:470px;display:flex;flex-direction:column;justify-content:center">
  <div style="display:flex;align-items:center;gap:14px"><img src="${mark}" style="height:58px"><div style="color:#E3C25A;font-weight:700;letter-spacing:.28em;font-size:17px">CILMI FOUNDATION</div></div>
  <div style="color:#F4F1EA;font-weight:800;font-size:40px;line-height:1.1;margin-top:28px">Qoyska Reer Ahmed Cilmi, hal meel</div>
  <div style="color:#BFD9D4;font-weight:500;font-size:19px;margin-top:14px">Family tree, monthly contributions and the family treasury</div>
 </div>
 <div style="position:absolute;left:560px;top:70px;transform:rotate(-7deg)">${phone(img(S+'/raw/03-family-tree.png'),'#0F3D3E',220)}</div>
 <div style="position:absolute;left:770px;top:38px;transform:rotate(5deg)">${phone(img(S+'/raw/02-home.png'),'#0F3D3E',220)}</div>`);
await shot(fg,1024,500,`${OUT}/google-play/feature-graphic-1024x500.png`);
await b.close();
