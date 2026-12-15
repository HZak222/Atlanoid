const V="murbrot-v2",SHELL=["./","index.html","firebase-config.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),same=u.origin===location.origin,ext=/(^|\.)(gstatic|googleapis)\.com$/.test(u.hostname);
  if(!same&&!ext)return;
  const keep=res=>{if(res.ok||res.type==="opaque"){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
  e.respondWith(same
    ?fetch(r).then(keep).catch(()=>caches.match(r).then(m=>m||caches.match("./")))
    :caches.match(r).then(m=>m||fetch(r).then(keep)));
});
