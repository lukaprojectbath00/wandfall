// Caches every file on install so both games run with no signal.
const CACHE='wandfall-v1';
const FILES=['./','index.html','manifest.webmanifest','fonts/fonts.css','fonts/Cinzel-600.woff2','fonts/Cinzel-800.woff2','fonts/AlegreyaSans-500.woff2','fonts/AlegreyaSans-700.woff2','fonts/AlegreyaSans-800.woff2','icons/icon-180.png','icons/icon-512.png','wandfall/','wandfall/index.html','territory/','territory/index.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Network first so updates arrive when online, cache when offline.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match(new URL(e.request.url).pathname.endsWith('/')?e.request.url+'index.html':e.request.url))))});
