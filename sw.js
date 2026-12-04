const C='sakan-v11';
const A=['./img/splash2.webp','./img/books.webp', './img/cup.webp', './img/field.webp', './img/hcorner.webp', './img/hsprig.webp', './img/ibook2.webp', './img/ibow2.webp', './img/icup2.webp', './img/imosque2.webp', './img/lantern.webp', './img/mosque.webp', './img/msg.webp', './img/pflower.webp', './img/qcorner.webp', './img/splash.webp', './img/sprig.webp', './img/tsprig.webp', './img/tsprig2.webp'].concat(['./art.js','./fonts/Amiri.ttf','./fonts/ArefRuqaa-Bold.ttf','./fonts/Tajawal-Medium.ttf','./fonts/Tajawal-Bold.ttf','./app.js','./style.css','./manifest.webmanifest','./icons/app2-192.png','./icons/app2-512.png','./icons/app2-180.png','./icons/app2-maskable-512.png']);
const SHELL=/\.(html|js|css|webmanifest)$/;const IMG=/\/img\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||SHELL.test(u.pathname)||IMG.test(u.pathname)){
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));
  return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
