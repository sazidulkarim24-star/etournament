// আগে ইন্টারনেট থেকে আনে (আপডেট সাথে সাথে দেখায়), অফলাইনে জমানো কপি দেখায়
const C="etc-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const key=u.origin+u.pathname;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.status===200){const copy=r.clone();caches.open(C).then(c=>c.put(key,copy))}
    return r;
  }).catch(()=>caches.match(key).then(r=>r||Response.error())));
});
