const C='sakan-v25';
const A=['./img/splash2.webp','./img/books.webp', './img/cup.webp', './img/field.webp', './img/hcorner.webp', './img/hsprig.webp', './img/ibook2.webp', './img/ibow2.webp', './img/icup2.webp', './img/imosque2.webp', './img/lantern.webp', './img/mosque.webp', './img/msg.webp', './img/pflower.webp', './img/qcorner.webp', './img/splash.webp', './img/sprig.webp', './img/tsprig.webp', './img/tsprig2.webp'].concat(['./art.js','./fonts/Amiri.ttf','./fonts/ArefRuqaa-Bold.ttf','./fonts/Tajawal-Medium.ttf','./fonts/Tajawal-Bold.ttf','./app.js','./jar.js','./style.css','./manifest.webmanifest','./icons/app2-192.png','./icons/badge-96.png','./icons/app2-512.png','./icons/app2-180.png','./icons/app2-maskable-512.png']);
const SHELL=/\.(html|js|css|webmanifest|json)$/;const IMG=/\/img\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(
 caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))
 .then(()=>self.clients.claim())
 .then(()=>self.clients.matchAll({type:'window',includeUncontrolled:true}))
 .then(l=>Promise.all(l.map(c=>{try{return c.navigate(c.url)}catch(x){return null}})))
);});
self.addEventListener('message',e=>{if(e.data&&e.data.t==='skip')self.skipWaiting();});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||SHELL.test(u.pathname)||IMG.test(u.pathname)){
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok&&u.pathname.indexOf('build.json')<0){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));
  return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
 const t=(d.title||'سَكَن').toString().slice(0,60),o={body:(d.body||'').toString().slice(0,200),icon:'./icons/app2-192.png',image:d.image||undefined,badge:'./icons/badge-96.png',tag:d.tag||'sakan',renotify:true,lang:'ar',dir:'rtl',vibrate:[120,60,120],data:{url:d.url||'./'}};
 e.waitUntil(self.registration.showNotification(t,o));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)&&'focus'in c){try{c.postMessage({go:u})}catch(x){}return c.focus()}}return clients.openWindow(u)}));
});
