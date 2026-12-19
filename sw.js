/* Hält die App offline verfügbar: eigene Dateien zuerst aus dem Speicher, Schriften beim ersten Laden merken */
const V='koerper-seele-v2';
const FILES=['./','./index.html','./Sillhouette.jpg','./apple-touch-icon.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request.mode==='navigate'||/\.(html|js|webmanifest)$/.test(new URL(e.request.url).pathname)?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{const c=r.clone();if(r.ok||r.type==='opaque')caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
