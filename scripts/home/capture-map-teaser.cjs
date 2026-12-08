/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS capture script (lint fix, unrelated to the pins) */
// Captures the homepage map teaser (public/home/map-teaser-*.webp) from a running build of THIS site (npm run build && npx next start -p 4951).
// Usage: node scripts/home/capture-map-teaser.cjs out.png 4.4 7700 8290 4 440 330   (zoom, lat = source y, lng = source x of the GTADB base, dpr, clip W, clip H)
// Needs playwright-core + Chrome. Vice City islands + downtown, labels on, UI hidden; resize to 1200/800/480 px WebP (q82).
const { chromium } = require('playwright-core');
// node teaser4.cjs out.png zoom lat lng [dpr] [W H]  - sets the Leaflet view directly (map found through the React fibre)
(async()=>{
 const [out,zoom,lat,lng,dpr='3',W='560',H='420',url='/map']=process.argv.slice(2);
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:1100,height:800},deviceScaleFactor:+dpr});
 const pg=await ctx.newPage();
 await pg.goto('http://localhost:4951'+url,{waitUntil:'networkidle',timeout:60000});
 await pg.waitForTimeout(2500);
 await pg.addStyleTag({content:'header,[data-map-ui],.leaflet-control-container,.lvg-note,.lvg-hint,footer{display:none!important}'});
 const info=await pg.evaluate(([z,lat,lng])=>{
   const el=document.querySelector('.lvg-map'); const k=Object.keys(el).find(k=>k.startsWith('__reactFiber'));
   let found=null; const seen=new Set();
   const dfs=(f,d)=>{ if(!f||found||d>40||seen.has(f))return; seen.add(f); const v=f.memoizedProps&&f.memoizedProps.value; if(v&&v.map&&v.map.setView){found=v.map;return;} dfs(f.child,d+1); dfs(f.sibling,d+1); };
   dfs(el[k],0); if(!found) return 'nomap';
   if(z==='info'){return JSON.stringify([found.getZoom(),found.getCenter()]);}
   found.setView([+lat,+lng],+z,{animate:false}); return 'ok '+found.getZoom();
 },[zoom,lat,lng]);
 console.log(info);
 // fit the container to a W x H box in the corner for the clip
 await pg.waitForTimeout(5000);
 const box=await pg.evaluate(()=>{const r=document.querySelector('.lvg-map').getBoundingClientRect();return [r.x,r.y,r.width,r.height]});
 const cx=box[0]+box[2]/2, cy=box[1]+box[3]/2;
 await pg.screenshot({path:out,clip:process.env.FULL?undefined:{x:Math.max(0,cx-W/2),y:Math.max(0,cy-H/2),width:+W,height:+H}});
 await b.close();
})();
