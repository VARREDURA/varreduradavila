const CACHE='varredura-v39c';
const CORE=['./','index.html','style.css?v=39c','app.js?v=39c','manutencao.js?v=39c','instalar.js?v=34','manifest.webmanifest','assets/marca.png','data/layouts.json?v=20','data/skins.json','data/trophies.json','data/catalogue.json?v=39c','data/gamedata.json?v=32'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // VLibras (acessibilidade) e outros dominios: direto da rede, fora do cache do aplicativo.
  if(new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)));
});
