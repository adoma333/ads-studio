// node tools/sfx.mjs ID : يقرا تواقيت الأصوات الصغار من الإعلان
import {createRequire} from 'module';const {chromium}=createRequire(import.meta.url)('playwright');import fs from 'fs';import path from 'path';
const b=await chromium.launch(),p=await b.newPage();for(const i of process.argv.slice(2)){await p.goto('file://'+path.resolve(`ads/${i}/scene.html`));fs.writeFileSync(`out/${i}.sfx.json`,JSON.stringify(await p.evaluate(()=>({dur:AD.dur,e:SFX()}))))}await b.close();
