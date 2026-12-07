const CACHE="carnet-voyage-shell-v6";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon.svg","./v5.js?v=6"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("carnet-voyage-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(async r=>{if(r.ok){let c=await caches.open(CACHE);await c.put(e.request,r.clone())}return r}).catch(async()=>{let c=await caches.open(CACHE);return await c.match(e.request)||(e.request.mode==="navigate"?await c.match("./index.html"):null)||Response.error()}))});
