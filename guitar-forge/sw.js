const files=["./","index.html","app.js","manifest.webmanifest","192.png","512.png"],version="50efe6ff65be";
const prefix='guitar-forge-',name=prefix+version
const urls=files.map(f=>new URL(f,self.registration.scope).href)
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(urls)))
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
 await self.clients.claim()
})())
self.onfetch=e=>{
 if(e.request.method==='GET'&&urls.includes(e.request.url))e.respondWith(caches.open(name).then(async c=>await c.match(e.request)||fetch(e.request)))
}
