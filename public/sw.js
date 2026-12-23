const C='offload-v1', F=['./','./manifest.webmanifest','./icon.svg']
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
// сначала сеть (свежая версия), без сети берём из кэша
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))})
