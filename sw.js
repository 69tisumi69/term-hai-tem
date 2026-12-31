// Offline play. Generated: the version changes whenever any file does.
const P='term-hai-tem-',V=P+'39de8bac41fd',FILES=['./','index.html','manifest.webmanifest','icon.svg','favicon-32.png','apple-touch-icon.png','icon-192.png','icon-512.png','fonts/mitr-thai-400-normal.woff2','fonts/mitr-latin-400-normal.woff2','fonts/mitr-thai-500-normal.woff2','fonts/mitr-latin-500-normal.woff2','fonts/mitr-thai-600-normal.woff2','fonts/mitr-latin-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate'){ // newest page when online, saved page when offline or slow
  const saved=()=>caches.match('./',{cacheName:V});
  e.respondWith(new Promise(ok=>{const t=setTimeout(()=>saved().then(x=>x&&ok(x)),4000);
   fetch(r).then(x=>{clearTimeout(t);x.ok?ok(x):saved().then(y=>ok(y||x))},()=>{clearTimeout(t);saved().then(y=>ok(y||Response.error()))})}));return}
 e.respondWith(caches.match(r,{cacheName:V}).then(x=>x||fetch(r)))});
