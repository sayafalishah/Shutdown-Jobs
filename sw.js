const C="shutdown-v2",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"],M={ignoreSearch:true,ignoreVary:true};
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!=location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);let hit=await c.match(r,M);if(!hit&&r.mode=="navigate")hit=(await c.match("index.html",M))||(await c.match("./",M));
const net=fetch(r).then(x=>{if(x&&x.ok)c.put(r,x.clone());return x}).catch(()=>null);
if(hit){e.waitUntil(net);return hit}const x=await net;return x||new Response("Offline. Open the app once with internet first.",{status:503})})())});
