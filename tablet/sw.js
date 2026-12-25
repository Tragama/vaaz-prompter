const key='vaaz-tablet-v11';
const files=['./','index.html','32-farz.html','32-farz.pdf','../quran.json','manifest.json','../icon-192.png','../icon-512.png','../icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.location),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.delete('vaaz-tablet-v10').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(u.searchParams.has('ders')||u.searchParams.has('v')){
  e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true}))));
  return;
 }
 e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
