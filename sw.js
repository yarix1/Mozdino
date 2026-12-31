const C='mazdino-v7';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','index.html','logo.png','manifest.json','icon-192-v7.png','icon-512-v7.png'].map(u=>c.add(u))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
