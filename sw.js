const release={"build":"27","notes":"Eight new temporary cards and six returning favorites with new art. Build a five-card loadout, unlock linked attacks and watch for enemies circling behind you.","parts":["pack-000.bin","pack-001.bin","pack-002.bin","pack-003.bin","pack-004.bin","pack-005.bin","pack-006.bin","pack-007.bin","pack-008.bin","pack-009.bin","pack-010.bin","pack-011.bin","pack-012.bin","pack-013.bin"],"sizes":{"index.js":316015,"index.wasm":37685705,"index.audio.position.worklet.js":2973,"index.audio.worklet.js":7298,"pack-000.bin":16777216,"pack-001.bin":16777216,"pack-002.bin":16777216,"pack-003.bin":16777216,"pack-004.bin":16777216,"pack-005.bin":16777216,"pack-006.bin":16777216,"pack-007.bin":16777216,"pack-008.bin":16777216,"pack-009.bin":16777216,"pack-010.bin":16777216,"pack-011.bin":16777216,"pack-012.bin":16777216,"pack-013.bin":7146516,"index.html":24613,"manifest.webmanifest":436,"icon-180.png":50617,"icon-192.png":56778,"icon-512.png":301260},"files":{"index.js":"sha256-FOxPVoouFl+tcybpIUM32avpHtn/I/BdDiUOrPb9pbs=","index.wasm":"sha256-mZYrKWd+QvO6Ali9kP3FKtkClZVMRHPoFq0Cz+X/HU8=","index.audio.position.worklet.js":"sha256-vjOYW8cWDWv5ZG8lnNhrJZzWewLMspfuXET4rIQye8g=","index.audio.worklet.js":"sha256-W0dqnJzmQsDuQlZDbRvDHZw4+GisoPmo4qV8GNLewqM=","pack-000.bin":"sha256-JoIR9X9w+/ZpzEDkrxePYTgZOA2l4/+paYwZuG9evnU=","pack-001.bin":"sha256-VQ62t1Q4LLN6gxrdH5AI5ajolwZel4iVPn9Di353axA=","pack-002.bin":"sha256-wP/IA3SlTvPHC3ilnUh66viqPOE9cyCRHBfaevzEUaw=","pack-003.bin":"sha256-aHMyDHRUblJjFhEQcX1iKzhMQDnrLBNv1gVcjyadEcA=","pack-004.bin":"sha256-KT8AJ8Y/RQOpAG+q8BMajkODtf5mXHZPbPM0vQQ43oM=","pack-005.bin":"sha256-OPjrSA5kjbwOwwt88HJE7r0JgwQrYK4Nca6QaYUIMnQ=","pack-006.bin":"sha256-GQ/wQwaIKMGhtDUP7fJNKuOOVYzI20vMkvDrYIUs2hQ=","pack-007.bin":"sha256-nnawVU6pMhhf4zHcEz7XXK4laxdhMmh9k1CfOEfuaWo=","pack-008.bin":"sha256-dDeC3NE0RYQ6RtW5MsRrnPiBXXtFWql/v1VSaybXIe0=","pack-009.bin":"sha256-7UmE6ZkSffzCvRGogtkdVrebiOOvVFWP+SmEMcHRheo=","pack-010.bin":"sha256-bowm36nMTt+Fzkz6M9iScVFVzhFDkTWab/l1nBLrzzo=","pack-011.bin":"sha256-3LM8bW8hYv8ctf2Gx/hdRwBdFSkvJACzmQ5snNESxxM=","pack-012.bin":"sha256-RzoynONo2vVdJ9ydFJ1rXBFTUp5RQW+CmmrFRXTQCf8=","pack-013.bin":"sha256-aKOuZue1IhC80v71w9Hgt+cSEn2P42zEnpnqilYNpjw=","index.html":"sha256-4xQ0Wy27dLJ8YSVdXvIlBAuCSKv1Ev4sSAo2/ZB/8Hc=","manifest.webmanifest":"sha256-xIf7jEeU5tqmVOxabmri28hesioqRgjNxXLiGamxRhY=","icon-180.png":"sha256-3lX253tZ2PAbBvBiphYODgS8COwBuW3jenXmT5cqGaU=","icon-192.png":"sha256-nzz82qwNvAIycCbD2NjmWkNcIDqoUIQWV6zo04yPJSw=","icon-512.png":"sha256-bGYNbz3EWxBfFwrHI8HVskwrBq3Ihq2ScUnfn8LXYDQ="},"id":"VXWdcaIE72BaLvSyvt"};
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
