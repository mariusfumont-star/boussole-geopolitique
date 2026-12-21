const C="boussole-v5";
const CORE=["./","index.html","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png",
"https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js","https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js",
"https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const isPage=e.request.mode==="navigate"||e.request.url.endsWith("veille.json");
 e.respondWith(isPage?fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html")))
 :caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})));});
