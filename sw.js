const cacheKey='margin-4-'+self.registration.scope
const assets=['./','./index.html','./manifest.webmanifest','./192.png','./512.png']
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheKey).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!assets.some(s=>new URL(s,self.registration.scope).href===url.href))return
 event.respondWith((async()=>{
 const cache=await caches.open(cacheKey)
 try{const reply=await fetch(event.request);if(reply.ok)await cache.put(event.request,reply.clone());return reply}
 catch{return await cache.match(event.request)||Response.error()}
 })())
})
