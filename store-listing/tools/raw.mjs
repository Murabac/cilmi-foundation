import { chromium } from 'playwright';
import fs from 'fs';
const S=process.argv[2];
const b=await chromium.launch();
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
for (const f of fs.readdirSync(S+'/src').filter(f=>f.endsWith('.html'))){
  await p.goto('file://'+S+'/src/'+f,{waitUntil:'networkidle'});
  await p.addStyleTag({content:'body{padding:0!important;margin:0!important;display:block!important;background:#F4F1EA!important}'});
  await p.evaluate(()=>document.fonts.ready);
  const el=await p.$('body > div');
  await el.screenshot({path:S+'/raw/'+f.replace('.html','.png')});
}
await b.close();
