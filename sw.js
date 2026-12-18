const CACHE='flexmap-ege-5dfa9a80a1625d',files=['./','./index.html','./app.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('flexmap-ege-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||!files.some(f=>new URL(f,self.registration.scope).pathname===u.pathname))return;
 e.respondWith(fetch(r).then(res=>{if(!res.ok)throw Error('offline');return res}).catch(()=>caches.match(r,{ignoreSearch:true})))
});
