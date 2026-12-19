const STORE='aaif-cards-f00bd645a';const HOME=new URL('./',self.location.href).href;
self.oninstall=e=>e.waitUntil((async()=>{const c=await caches.open(STORE);await c.add(new Request(HOME,{cache:'reload'}));await self.skipWaiting()})());
self.onactivate=e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('aaif-cards-')&&k!==STORE)await caches.delete(k);await self.clients.claim()})());
self.onfetch=e=>{if(e.request.mode==='navigate'&&[new URL(HOME).pathname,new URL('index.html',HOME).pathname].includes(new URL(e.request.url).pathname))e.respondWith((async()=>{try{const fresh=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(2800)});if(fresh.ok)return fresh}catch{}return (await caches.match(HOME))||fetch(e.request)})())};
