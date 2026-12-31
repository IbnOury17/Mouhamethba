const cacheName='touba-detroit-v5'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./update.js','./update.css','./mark192.png','./mark512.png','./app.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
 e.respondWith(fetch(r).then(resp=>{
 if(resp.ok&&r.mode==='navigate'&&new URL(r.url).pathname.endsWith('/')){const copy=resp.clone();caches.open(cacheName).then(c=>c.put('./',copy))}
 return resp
 }).catch(()=>caches.open(cacheName).then(c=>c.match(r.mode==='navigate'?'./':r))))
})
