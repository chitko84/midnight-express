// node tools/v26/render-portraits.cjs [id ...] : needs the game server on :4173 and Playwright.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{
const out=path.join(__dirname,'../../assets/v26/cast');fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();const want=process.argv.slice(2);
const p0=await b.newPage();await p0.goto('http://localhost:4173/README.md');const ids=want.length?want:await p0.evaluate(async()=>Object.keys((await import('/src/cast-v26.mjs')).CAST26));await p0.close();
await Promise.all([0,1,2].map(async w=>{const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('http://localhost:4173/README.md');
for(let i=w;i<ids.length;i+=3){const r=await p.evaluate(async id=>{const {paint}=await import('/tools/v26/portrait-art.mjs'),{CAST26}=await import('/src/cast-v26.mjs');const c=document.createElement('canvas'),o=[];for(let e=0;e<8;e++){paint(c,id,CAST26[id],e);o.push(c.toDataURL('image/webp',.86));}return o;},ids[i]);r.forEach((u,e)=>fs.writeFileSync(path.join(out,`${ids[i]}-${e}.webp`),Buffer.from(u.split(',')[1],'base64')));}}));await b.close();console.log('portraits',ids.length*8);})();
