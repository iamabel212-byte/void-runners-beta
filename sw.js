const release={"build":"30","notes":"Starbreaker's two-phase finale follows Encore. Defeat him to unlock Bio-Nebula, its new opening film and five-minute survival flight. Null Arbiter now has 200,000 HP, lighter heavy hits and a slower Overclock.","parts":["pack-000.bin","pack-001.bin","pack-002.bin","pack-003.bin","pack-004.bin","pack-005.bin","pack-006.bin","pack-007.bin","pack-008.bin","pack-009.bin","pack-010.bin","pack-011.bin","pack-012.bin","pack-013.bin","pack-014.bin","pack-015.bin","pack-016.bin","pack-017.bin"],"sizes":{"index.js":316237,"index.wasm":37685705,"index.audio.position.worklet.js":2973,"index.audio.worklet.js":7298,"pack-000.bin":16777216,"pack-001.bin":16777216,"pack-002.bin":16777216,"pack-003.bin":16777216,"pack-004.bin":16777216,"pack-005.bin":16777216,"pack-006.bin":16777216,"pack-007.bin":16777216,"pack-008.bin":16777216,"pack-009.bin":16777216,"pack-010.bin":16777216,"pack-011.bin":16777216,"pack-012.bin":16777216,"pack-013.bin":16777216,"pack-014.bin":16777216,"pack-015.bin":16777216,"pack-016.bin":16777216,"pack-017.bin":7868420,"index.html":46824,"manifest.webmanifest":436,"icon-180.png":50617,"icon-192.png":56778,"icon-512.png":301260},"files":{"index.js":"sha256-ZGUPijxXnwQANvibvk5yysI3ICfq2xV5n8jPFmLhPfs=","index.wasm":"sha256-mZYrKWd+QvO6Ali9kP3FKtkClZVMRHPoFq0Cz+X/HU8=","index.audio.position.worklet.js":"sha256-vjOYW8cWDWv5ZG8lnNhrJZzWewLMspfuXET4rIQye8g=","index.audio.worklet.js":"sha256-W0dqnJzmQsDuQlZDbRvDHZw4+GisoPmo4qV8GNLewqM=","pack-000.bin":"sha256-v/4ZaYX1TFJopfW8aJanGKdMVBi4vTplkz0krEf3xUw=","pack-001.bin":"sha256-rSHA5BmjMqY2Bh0r2co5FXQQiHPuzOn1xDVMhqTqg1w=","pack-002.bin":"sha256-SywNYT8WJpCyEeMBUPI7a8gCE1C0aVGl3Khrjab45+A=","pack-003.bin":"sha256-U+S48QqZZVZuWjJ0+lVl8xu1eGaRPKsYgIGW89Nrfbc=","pack-004.bin":"sha256-CUVtaBELEV4vv/S/DEQ94BZEvNUKPL258xW/Holh0fA=","pack-005.bin":"sha256-ffNlnSdIQ4MKhmUBBn6aVFmg56fAIIPwkgH6LZn6//M=","pack-006.bin":"sha256-SYZy0XMiUbRp0W0LgsH7mRHPORamdb2fdy9fVM9wEtU=","pack-007.bin":"sha256-kHXZb9cg2njY6FW5iU+9N68rlWr2zKXtDUiehuShVTE=","pack-008.bin":"sha256-kWC5v49Bw64c9h2fMnE98ImKlBYV0PRss0c9ebqi/qs=","pack-009.bin":"sha256-kvn/IHO2211nAb6vcubJs+NO3dTdG/B3FRG9Nw+lsx4=","pack-010.bin":"sha256-YQ6Lyj8e7j5WJBU55GY4GOi+B0WPlJm3MVLf65/6jic=","pack-011.bin":"sha256-f2VvRyMKgAo2jgALYt4VNgdHpzGi3Fg07P9oryczJqY=","pack-012.bin":"sha256-iQ8Q9xxvt+qIAXbJD1Jn7U77TuhRq5jLxu4WieHsi9g=","pack-013.bin":"sha256-pSN1kwoTDbWGKzHd81P+iJPyYJIy/VOEXJuBVcVyDvA=","pack-014.bin":"sha256-ARAwVRx6mCjkY/Il1h9dBTeQ58N3dzp/LmKtsSrErQk=","pack-015.bin":"sha256-EJ+K+7nyF+IUHbIR1HgBCV6P2DZsf71FdVhiPyiokjY=","pack-016.bin":"sha256-NvBIMktmJ7RMT7xiWqc87xbQoxl5q4E0ty0x5OFsjTA=","pack-017.bin":"sha256-TY+AWsQ5IEmgk0QeKKdzbu0wB4oG3iw6x/88MIvXfx8=","index.html":"sha256-0WghgxQXUZld1Lrb060I72E+uC87J9Odm0/LhuBFIvM=","manifest.webmanifest":"sha256-xIf7jEeU5tqmVOxabmri28hesioqRgjNxXLiGamxRhY=","icon-180.png":"sha256-3lX253tZ2PAbBvBiphYODgS8COwBuW3jenXmT5cqGaU=","icon-192.png":"sha256-nzz82qwNvAIycCbD2NjmWkNcIDqoUIQWV6zo04yPJSw=","icon-512.png":"sha256-bGYNbz3EWxBfFwrHI8HVskwrBq3Ihq2ScUnfn8LXYDQ="},"media":{"Germinal.mp4":"sha256-quM0AsWl5wfztOT4hUKZLajICN9p8rB85x12oaBl0BI="},"id":"Hop80BPYIu/slFqUg/"};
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
