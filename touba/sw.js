const cacheName='touba-detroit-v6'
const core=['./','./update.js','./update.css','./experience.js','./experience.css','./mark192.png','./mark512.png','./app.webmanifest','./404.html','./touba-qr.svg','./touba-card.pdf','./media/9.png', ...[2,3,4,5,6,7,8].map(i=>'./media/'+i+'.ttf'), ...[0,36,46,62].map(i=>'./media/'+i+'.jpeg'),'./media/38.webp']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(core)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('touba-detroit-')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||!u.href.startsWith(self.registration.scope)||r.headers.has('Range'))return
 const home=r.mode==='navigate'&&[self.registration.scope,new URL('index.html',self.registration.scope).href].includes(u.origin+u.pathname)
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 try{
 const res=await fetch(r)
 if(r.mode==='navigate'&&res.status===404)return await cache.match('./404.html')||res
 return res
 }catch{
 return await cache.match(home?'./':r,{ignoreSearch:true})||(r.mode==='navigate'?await cache.match('./404.html'):Response.error())
 }
 })())
})
