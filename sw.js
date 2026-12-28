// Newest version when online, saved copy when offline. Personal data never passes through here.
const C="mochi-doctors-v2",FILES=["./","manifest.webmanifest","icon.svg","greek.woff2","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("mochi-doctors-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=async(q,r)=>{if(r.ok||r.type==="opaque")(await caches.open(C)).put(q,r.clone());return r};
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET")return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.href.startsWith("https://www.gstatic.com/firebasejs/"))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>keep(q,r))));
 else if(u.origin===location.origin)e.respondWith(fetch(q,{cache:"no-cache"}).then(r=>keep(q,r)).catch(()=>caches.match(q).then(r=>r||caches.match("./"))))});
