const release={"build":"19","notes":"Fresh Drift saves, smarter enemies and a six-fragment limit.","files":{"index.js":"sha256-4/Vu5A5vhDcQU9sGaSz6wV4shllUexHGst+hmW2r2YE=","index.wasm":"sha256-mZYrKWd+QvO6Ali9kP3FKtkClZVMRHPoFq0Cz+X/HU8=","index.pck":"sha256-+QVCAxUolQQfwQxRIbsRxiCaQVU78vwurZ6FX59+QQg=","index.audio.position.worklet.js":"sha256-vjOYW8cWDWv5ZG8lnNhrJZzWewLMspfuXET4rIQye8g=","index.audio.worklet.js":"sha256-W0dqnJzmQsDuQlZDbRvDHZw4+GisoPmo4qV8GNLewqM=","index.html":"sha256-3wkteHucGvJGjwyzSlHGfWgvsN3ANOwPRzxQAvoCHB8=","manifest.webmanifest":"sha256-xIf7jEeU5tqmVOxabmri28hesioqRgjNxXLiGamxRhY=","icon-180.png":"sha256-3lX253tZ2PAbBvBiphYODgS8COwBuW3jenXmT5cqGaU=","icon-192.png":"sha256-nzz82qwNvAIycCbD2NjmWkNcIDqoUIQWV6zo04yPJSw=","icon-512.png":"sha256-bGYNbz3EWxBfFwrHI8HVskwrBq3Ihq2ScUnfn8LXYDQ="},"id":"G368PNzYMamqv199Nd"};
const prefix='void-runners-beta-', cacheName=prefix+release.id;
const base=self.registration.scope;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 try {
  for(const [file,integrity] of Object.entries(release.files)){
   const response=await fetch(new URL(file,base),{cache:'no-store',integrity});
   if(!response.ok) throw Error(file);
   await cache.put(new URL(file,base),response);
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
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(base)) return;
 const file=url.pathname.slice(new URL(base).pathname.length)||'index.html';
 if(!Object.hasOwn(release.files,file)) return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  const key=new URL(file,base);
  const hit=await cache.match(key);
  if(hit) return hit;
  const res=await fetch(key,{cache:'reload',integrity:release.files[file]});
  if(res.ok) await cache.put(key,res.clone());
  return res;
 })());
});