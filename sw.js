// Macht die App offline nutzbar. Mit Internet kommt immer die neueste Fassung.
const NAME='tour-5990488a4c',FILES=['./','zaehler.js','manifest.json','logo.svg','favicon-32.png','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','schriften/atkinson-400.woff2','schriften/atkinson-700.woff2','schriften/syne-800.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tour-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(NAME).then(c=>c.put('./',y)))}return x}).catch(()=>caches.open(NAME).then(c=>c.match('./'))));
  else if(r.url.endsWith('/zaehler.js'))e.respondWith(fetch(r,{cache:'no-cache'}).catch(()=>caches.open(NAME).then(c=>c.match(r))));
  else e.respondWith(caches.open(NAME).then(c=>c.match(r)).then(x=>x||fetch(r)))});
