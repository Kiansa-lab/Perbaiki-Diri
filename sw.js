const C='upgrade-diri-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),own=u.origin===location.origin,sdk=u.origin==='https://www.gstatic.com';
  if(e.request.method!=='GET'||!(own||sdk)||u.pathname.startsWith('/__/'))return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r});
  // file sendiri: ambil yang terbaru, cadangan dari cache saat offline
  e.respondWith(sdk?caches.match(e.request).then(m=>m||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
