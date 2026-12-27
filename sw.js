// الشبكة أولًا ليصل كل تحديث، والنسخة المحفوظة عند انقطاع الإنترنت
const C='lumaa-main';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-192.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||!u.href.startsWith(self.registration.scope))return;if(u.pathname.includes('/khassa/'))return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.open(C).then(async c=>await c.match(q,{ignoreSearch:true})||(q.mode=='navigate'?c.match('./'):Response.error()))))});
