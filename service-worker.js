const CACHE='libro-v2';
const ARCHIVOS=['./','extras.js','clave.js','manifest.json','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>{
 self.skipWaiting();
 e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ARCHIVOS.map(a=>c.add(a)))));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
/* con internet trae lo nuevo; sin internet usa la copia guardada */
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copia=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copia)))}
  return r;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
});
