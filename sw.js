const prefix='physio-'+self.registration.scope+'-'
const version=prefix+'__CACHE__'
const files=__FILES__
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const k of await caches.keys()) if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('message', e=>e.waitUntil((async()=>{
const cache=await caches.open(version)
e.ports[0]?.postMessage((await Promise.all(files.map(f=>cache.match(f)))).every(Boolean))
})()))
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
e.respondWith((async()=>{
const cache=await caches.open(version)
return (await cache.match(e.request.mode==='navigate'?'./index.html':e.request.url,{ignoreSearch:true}))||fetch(e.request)
})())
})
