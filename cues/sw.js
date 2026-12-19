const STORE='aaif-cards-302289619';const HOME=new URL('./',self.location.href).href;
self.oninstall=e=>e.waitUntil((async()=>{const c=await caches.open(STORE);await c.add(new Request(HOME,{cache:'reload'}));await self.skipWaiting()})());
self.onactivate=e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('aaif-cards-')&&k!==STORE)await caches.delete(k);await self.clients.claim()})());
self.onfetch=e=>{if(e.request.mode==='navigate'&&new URL(e.request.url).pathname===new URL(HOME).pathname)e.respondWith(caches.open(STORE).then(async c=>(await c.match(HOME))||fetch(e.request)))};
