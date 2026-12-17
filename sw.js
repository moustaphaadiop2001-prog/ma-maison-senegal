// Service worker : l'outil reste disponible sans connexion après une première visite.
const V='maison-ba9ea0f6',CORE=['./','index.html','vendor/three.min.js','vendor/OrbitControls.js','vendor/fonts.css','accueil.jpg','icone-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==V&&k.startsWith('maison-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const page=r.mode==='navigate';
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:page});
  const net=fetch(r).then(res=>{if(res.ok)c.put(page?'index.html':r,res.clone());return res});
  if(page)return net.catch(()=>hit||c.match('index.html'));
  return hit||net}))});
