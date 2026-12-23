const CACHE='varredura-v14';
const CORE=['./','index.html','style.css?v=14','app.js?v=14','manifest.webmanifest','assets/marca.png','data/layouts.json?v=14','data/skins.json','data/trophies.json','data/catalogue.json?v=14','data/gamedata.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // VLibras (acessibilidade) e outros dominios: direto da rede, fora do cache do aplicativo.
  if(new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)));
});
