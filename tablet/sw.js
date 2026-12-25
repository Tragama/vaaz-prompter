const key='vaaz-tablet-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','index.html','../quran.json','manifest.json','../icon-192.png','../icon-512.png','../icon-maskable.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
