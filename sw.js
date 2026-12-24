const C='imdm-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Ưu tiên mạng để luôn nhận bản mới, mất mạng thì dùng bản đã lưu
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(n=>{if(n.ok){const x=n.clone();caches.open(C).then(c=>c.put(r,x))}return n}).catch(()=>caches.match(r,{ignoreSearch:true})))});
