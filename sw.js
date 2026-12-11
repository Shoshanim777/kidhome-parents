const C='kh-parents-v10', FILES=['./','index.html','manifest.json','icon-192.png','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));});
self.addEventListener('push',e=>{let d={};try{d=e.data.json();}catch(x){d={title:'KidHome',body:e.data&&e.data.text()};}
 e.waitUntil(self.registration.showNotification(d.title||'KidHome',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag,renotify:true,
  requireInteraction:!!d.urgent,vibrate:d.urgent?[500,200,500,200,500,200,500]:[150],dir:'rtl',lang:'he',data:{url:d.url||'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){c.postMessage('refresh');return c.focus();}}return clients.openWindow('./');}));});
