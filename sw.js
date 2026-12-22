const release={"build":"23","notes":"The Beam Wheel adds slow-motion switching, animated weapon mounts and new sounds once you own two beams. Overdrive moves to the center. Improved low-health visuals, shield breaks, and rendering efficiency across galaxies.","parts":["pack-000.bin","pack-001.bin","pack-002.bin","pack-003.bin","pack-004.bin","pack-005.bin","pack-006.bin","pack-007.bin","pack-008.bin","pack-009.bin"],"sizes":{"index.js":315820,"index.wasm":37685705,"index.audio.position.worklet.js":2973,"index.audio.worklet.js":7298,"pack-000.bin":16777216,"pack-001.bin":16777216,"pack-002.bin":16777216,"pack-003.bin":16777216,"pack-004.bin":16777216,"pack-005.bin":16777216,"pack-006.bin":16777216,"pack-007.bin":16777216,"pack-008.bin":16777216,"pack-009.bin":6893044,"index.html":22491,"manifest.webmanifest":436,"icon-180.png":50617,"icon-192.png":56778,"icon-512.png":301260},"files":{"index.js":"sha256-aGxzBHMmq+I5D6CrEOwls6O4JSJBm5ErFRxpP/oBhDw=","index.wasm":"sha256-mZYrKWd+QvO6Ali9kP3FKtkClZVMRHPoFq0Cz+X/HU8=","index.audio.position.worklet.js":"sha256-vjOYW8cWDWv5ZG8lnNhrJZzWewLMspfuXET4rIQye8g=","index.audio.worklet.js":"sha256-W0dqnJzmQsDuQlZDbRvDHZw4+GisoPmo4qV8GNLewqM=","pack-000.bin":"sha256-etxtC65cVcg/b8lTK6k92MSd7iZ/vK7a+pfTJKrbJ2M=","pack-001.bin":"sha256-VQ62t1Q4LLN6gxrdH5AI5ajolwZel4iVPn9Di353axA=","pack-002.bin":"sha256-m4/fkWzmY16sdRL0Oo5EzkMJJi0F37ogrX4wkYfwBf0=","pack-003.bin":"sha256-OgR9F8HNbALf03tO3dgv7iftQsJ12a3gjRp1A+G1mc8=","pack-004.bin":"sha256-/C3btTq2/IyWp1shUqTK+tSzYMQ7C7GGVcovwP2R0F8=","pack-005.bin":"sha256-QlTLlsZR7+p9UP+D7CQ3OE+KZHaRFvV4oKfGToF137E=","pack-006.bin":"sha256-/2udSrbHqP/7K5T1ztdnK5QaJCXlcclYVVbg1QJFpE0=","pack-007.bin":"sha256-M/w0mU3Xg5whGmpYp1TVV0tBnaVTM3X/cmf4DbJvNbY=","pack-008.bin":"sha256-O9WgWMWrux+IMoVXQV2bz9LJKfSNwnwiCpNHSpjUgPw=","pack-009.bin":"sha256-GUL+9psnjhFYC2gwCWO6o8BVUbyS8JkraKgQ2sQiRZA=","index.html":"sha256-NZWJhH0fcTqGHwHHWXsy65RJDYkt56Xx6MaFTcTetTo=","manifest.webmanifest":"sha256-xIf7jEeU5tqmVOxabmri28hesioqRgjNxXLiGamxRhY=","icon-180.png":"sha256-3lX253tZ2PAbBvBiphYODgS8COwBuW3jenXmT5cqGaU=","icon-192.png":"sha256-nzz82qwNvAIycCbD2NjmWkNcIDqoUIQWV6zo04yPJSw=","icon-512.png":"sha256-bGYNbz3EWxBfFwrHI8HVskwrBq3Ihq2ScUnfn8LXYDQ="},"id":"Dr9B4K5UPPEjiwea5l"};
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
