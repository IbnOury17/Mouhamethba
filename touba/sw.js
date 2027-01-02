const cacheName='touba-detroit-v10'
const core=['./','./pages.js','./routes.js','./shell.js','./adhan.js','./app.js','./presentation.js','./site.css','./sanctuary.css','./lattice.svg','./devotion.css','./home-polish.js','./home-polish.css','./update.js','./update.css','./lineage.js','./lineage.css','./experience.js','./experience.css','./app.webmanifest','./404.html','./reader.js','./reader.css','./history-of-touba.html','./histoire-de-touba.html','./cosaanu-tuubaa.html']
const extraPages=['./fr.html','./wo.html',...['mame-diarra-bousso','glossary','prayer-times','visit','community','cheikh-ahmadou-bamba','discover','history-of-touba-detroit','khalifs','magal','khassidas','events','community-gallery','video-gallery','give','khassida-day','magal-2026','store'].flatMap(name=>['','-fr','-wo'].map(suffix=>'./'+name+suffix+'.html'))]
const art=['./media/9.png','./mark192.png','./mark512.png','./touba-qr.svg','./touba-card.pdf',...[2,3,4,5,6,7,8].map(i=>'./media/'+i+'.ttf'), ...[0,1,12,13,36,46,47,56,62,88,116].map(i=>'./media/'+i+'.jpeg'),...[38,39,40,41,42,43,44,45].map(i=>'./media/'+i+'.webp')]
const assetPaths=new Set(art.map(path=>new URL(path,self.registration.scope).pathname))
const publicPaths=new Set([...core,...extraPages].map(path=>new URL(path,self.registration.scope).pathname))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(core.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
 // An unavailable illustration must not prevent offline access to the text.
 await Promise.allSettled(art.map(file=>cache.add(file)))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('touba-detroit-')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request,url=new URL(r.url)
 if(r.method!=='GET'||!url.href.startsWith(self.registration.scope)||r.headers.has('Range'))return
 const nav=r.mode==='navigate'
 const key=url.pathname===new URL('index.html',self.registration.scope).pathname?'./':url.pathname
 const artFile=assetPaths.has(url.pathname)
 const known=key==='./'||publicPaths.has(url.pathname)||artFile
 if(!known&&!nav)return
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 const saved=known&&await cache.match(key)
 if(saved&&artFile)return saved
 try{
  const response=await fetch(r,saved&&typeof AbortSignal.timeout==='function'?{signal:AbortSignal.timeout(6500)}:{})
  if(saved&&response.status>=500)return saved
  if(nav&&known&&response.ok&&cache.put)await cache.put(key,response.clone()).catch(()=>{})
  if(nav&&response.status===404){
   const fallback=await cache.match('./404.html')
   if(fallback)return new Response(fallback.body,{status:404,headers:{'Content-Type':'text/html; charset=utf-8'}})
  }
  return response
 }catch{
  if(saved)return saved
  if(nav)return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><h1>Keur Serigne Touba Detroit</h1><p>This page needs a connection. Please try again later.</p><a href="'+self.registration.scope+'">Home</a> · <a href="'+self.registration.scope+'history-of-touba.html">History of Touba</a>',{headers:{'Content-Type':'text/html;charset=utf-8'},status:503})
  return Response.error()
 }
 })())
})
