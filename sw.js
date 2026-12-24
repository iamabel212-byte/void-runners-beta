const release={"build":"28","notes":"The Void Vault gets new art, rarity reveals, one active Legendary, stronger curses with perks and crystals for capped duplicates. Try Bio-Nebula and the Amalgam chase in Extras. Relics are on hold. Smoother late-game blooms, Nova and Shockwave.","parts":["pack-000.bin","pack-001.bin","pack-002.bin","pack-003.bin","pack-004.bin","pack-005.bin","pack-006.bin","pack-007.bin","pack-008.bin","pack-009.bin","pack-010.bin","pack-011.bin","pack-012.bin","pack-013.bin","pack-014.bin","pack-015.bin"],"sizes":{"index.js":316237,"index.wasm":37685705,"index.audio.position.worklet.js":2973,"index.audio.worklet.js":7298,"pack-000.bin":16777216,"pack-001.bin":16777216,"pack-002.bin":16777216,"pack-003.bin":16777216,"pack-004.bin":16777216,"pack-005.bin":16777216,"pack-006.bin":16777216,"pack-007.bin":16777216,"pack-008.bin":16777216,"pack-009.bin":16777216,"pack-010.bin":16777216,"pack-011.bin":16777216,"pack-012.bin":16777216,"pack-013.bin":16777216,"pack-014.bin":16777216,"pack-015.bin":7739868,"index.html":38942,"manifest.webmanifest":436,"icon-180.png":50617,"icon-192.png":56778,"icon-512.png":301260},"files":{"index.js":"sha256-ZGUPijxXnwQANvibvk5yysI3ICfq2xV5n8jPFmLhPfs=","index.wasm":"sha256-mZYrKWd+QvO6Ali9kP3FKtkClZVMRHPoFq0Cz+X/HU8=","index.audio.position.worklet.js":"sha256-vjOYW8cWDWv5ZG8lnNhrJZzWewLMspfuXET4rIQye8g=","index.audio.worklet.js":"sha256-W0dqnJzmQsDuQlZDbRvDHZw4+GisoPmo4qV8GNLewqM=","pack-000.bin":"sha256-/Gh79n6S1QLNv4DB8QoKQ08qHp+EEJoFuhIpKRBrp+w=","pack-001.bin":"sha256-rSHA5BmjMqY2Bh0r2co5FXQQiHPuzOn1xDVMhqTqg1w=","pack-002.bin":"sha256-SywNYT8WJpCyEeMBUPI7a8gCE1C0aVGl3Khrjab45+A=","pack-003.bin":"sha256-U+S48QqZZVZuWjJ0+lVl8xu1eGaRPKsYgIGW89Nrfbc=","pack-004.bin":"sha256-U5EnBBShXc1Pu5ADesGiU/i9uS71AJw+/JbLuMKS/KQ=","pack-005.bin":"sha256-KmXynnDBY7HIxVK9FFNWkXzvybaB/XEnZKNMCFgh808=","pack-006.bin":"sha256-VYuNYFP6wRV646DzLa0843QHv+4RKEfUgDFbq/29+iU=","pack-007.bin":"sha256-zsOAKI/ho6OOK5fWdPJj3R7qpBYopdTd27R2teK+OPs=","pack-008.bin":"sha256-TdEGCU0JYNjnPxzLxnaL+YWhBlwiAIVlgUaVD32NQrc=","pack-009.bin":"sha256-yWuRx6rpwX6HWsOeBBZkKHyXMcvauvb8ETLUACk2gMw=","pack-010.bin":"sha256-HtGIk0N4LsJPAXcqqKzaOBEAXOuq6gpxp0ngdSGxkoM=","pack-011.bin":"sha256-8wRnuAuLtoSU4y+AqhuQRTd/lCu6fpiKNZiK5e1Vcfc=","pack-012.bin":"sha256-BTr5BV7mKQO+yAdV7494bpr4c2R2HhCzPlHNiiC/fgo=","pack-013.bin":"sha256-hrkTq80iVeXhoCr9O0s2ZlGe8HgEkhJSIaGLRbZz+oM=","pack-014.bin":"sha256-PFkCB0TZTRAJdZ5F4233oHoLMHnOyvHjUebr5Y69nG4=","pack-015.bin":"sha256-0YYqmWonxjdq1luoyWJL1qUQQLCNuQZrVGzLOfrsvDo=","index.html":"sha256-Q77EQIkwBF+SN7blvcieQH7kUTUHVFaZy7oI/lVMt3M=","manifest.webmanifest":"sha256-xIf7jEeU5tqmVOxabmri28hesioqRgjNxXLiGamxRhY=","icon-180.png":"sha256-3lX253tZ2PAbBvBiphYODgS8COwBuW3jenXmT5cqGaU=","icon-192.png":"sha256-nzz82qwNvAIycCbD2NjmWkNcIDqoUIQWV6zo04yPJSw=","icon-512.png":"sha256-bGYNbz3EWxBfFwrHI8HVskwrBq3Ihq2ScUnfn8LXYDQ="},"id":"skCgCfqsZwLTARPeOS"};
const prefix='void-runners-beta-', cacheName=prefix+release.id;
const base=self.registration.scope;
const total=Object.values(release.sizes).reduce((a,b)=>a+b,0);
async function download(file){
 const url=new URL(file,base);
 url.searchParams.set('v',release.id);
 const response=await fetch(url,{cache:'no-store',integrity:release.files[file]});
 if(!response.ok)throw Error(file);
 return response;
}
// An installer fix can leave every pack piece unchanged. Reuse a verified
// response from an older beta without modifying that installation.
async function reuse(previous,file){
 if(!previous || !release.parts.includes(file))return null;
 const response=await previous.match(new URL(file,base));
 if(!response)return null;
 const bytes=await response.arrayBuffer();
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 const integrity='sha256-'+btoa(String.fromCharCode(...new Uint8Array(digest)));
 if(integrity!==release.files[file])return null;
 return new Response(bytes,{headers:{'Content-Type':'application/octet-stream','Content-Length':String(bytes.byteLength)}});
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).find(key=>key.startsWith(prefix)&&key!==cacheName);
 const previous=old?await caches.open(old):null;
 const cache=await caches.open(cacheName);
 try {
  let done=0;
  for(const file of Object.keys(release.files)){
   const hit=await reuse(previous,file).catch(()=>null);
   await cache.put(new URL(file,base),hit||await download(file));
   done+=release.sizes[file];
   const viewers=await self.clients.matchAll({type:'window',includeUncontrolled:true});
   for(const page of viewers)if(page.url.startsWith(base))page.postMessage({type:'progress',done,total});
  }
 }catch(err){await caches.delete(cacheName);throw err}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 for(const key of await caches.keys()) if(key.startsWith(prefix)&&key!==cacheName) await caches.delete(key);
})()));
self.addEventListener('message',event=>{
 if(event.data==='version') event.source.postMessage({build:release.build,notes:release.notes});
 if(event.data==='apply') event.waitUntil(self.skipWaiting());
});
async function asset(cache,file){
 const key=new URL(file,base);
 const hit=await cache.match(key);
 if(hit)return hit;
 const response=await download(file);
 await cache.put(key,response.clone());
 return response;
}
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(base)) return;
 const file=url.pathname.slice(new URL(base).pathname.length)||'index.html';
 if(!Object.hasOwn(release.files,file)) return;
 event.respondWith(caches.open(cacheName).then(cache=>asset(cache,file)));
});
