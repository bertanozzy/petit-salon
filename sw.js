const K='salon-v65';
const ON=['./','./index.html','./kedi-uyku.png','./kedi-uyanik.png','./manifest.json','./ortak.js','./kedi.js','./kopek.js','./yakin.js','./ses.js','./titret.js','./kelime/anlam.js','./ebeveyn.js','./icon-180.png','./icon-192.png','./icon-512.png','./bulmaca/','./bulmaca/index.html','./bulmaca/cev.js','./blok/','./blok/index.html','./okey/','./okey/index.html','./satranc/','./satranc/index.html','./satranc/motor.js','./kelime/','./kelime/index.html','./gazete/','./gazete/index.html','./gazete/sozluk.js','./gazete/bulmacalar.js','./yazi/fonts.css','./yazi/Rubik-latin.woff2','./yazi/Rubik-latin-ext.woff2','./yazi/BarlowCondensed-latin-600.woff2','./yazi/BarlowCondensed-latin-700.woff2','./yazi/BarlowCondensed-latin-ext-600.woff2','./yazi/BarlowCondensed-latin-ext-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(ON)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==K).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(K).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))}
  else if(u.hostname.includes('fonts.')){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const k=r.clone();caches.open(K).then(c=>c.put(e.request,k));return r})))}});
