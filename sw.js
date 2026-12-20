const release={"build":"20","notes":"Explore Leviathan Field, face the Wyrm and the Carrier, and watch the evacuation of Drift Sector. Also includes boss checkpoints, new menus, upgrades, pickup effects, music and sound.","parts":["pack-000.bin","pack-001.bin","pack-002.bin","pack-003.bin","pack-004.bin","pack-005.bin","pack-006.bin","pack-007.bin","pack-008.bin"],"sizes":{"index.js":315759,"index.wasm":37685705,"index.audio.position.worklet.js":2973,"index.audio.worklet.js":7298,"pack-000.bin":16777216,"pack-001.bin":16777216,"pack-002.bin":16777216,"pack-003.bin":16777216,"pack-004.bin":16777216,"pack-005.bin":16777216,"pack-006.bin":16777216,"pack-007.bin":16777216,"pack-008.bin":3150668,"index.html":20259,"manifest.webmanifest":436,"icon-180.png":50617,"icon-192.png":56778,"icon-512.png":301260},"files":{"index.js":"sha256-4/Vu5A5vhDcQU9sGaSz6wV4shllUexHGst+hmW2r2YE=","index.wasm":"sha256-mZYrKWd+QvO6Ali9kP3FKtkClZVMRHPoFq0Cz+X/HU8=","index.audio.position.worklet.js":"sha256-vjOYW8cWDWv5ZG8lnNhrJZzWewLMspfuXET4rIQye8g=","index.audio.worklet.js":"sha256-W0dqnJzmQsDuQlZDbRvDHZw4+GisoPmo4qV8GNLewqM=","pack-000.bin":"sha256-LOxKVR73aAK78rS/87Ipb1zqTexqNisZtZbbG2Uybis=","pack-001.bin":"sha256-VQ62t1Q4LLN6gxrdH5AI5ajolwZel4iVPn9Di353axA=","pack-002.bin":"sha256-YJuh0ZRvGJMDs9d/0mD/L3hCAOx947sdlaamEjieLP4=","pack-003.bin":"sha256-kP8YPkp/0BdBrbtJKogYUAyVTvNcLISxsd6XtR2Y6mE=","pack-004.bin":"sha256-8xjNBZR/TWHgH5RC8qFv9wmNovd6WOBnL4uWQvxqeqU=","pack-005.bin":"sha256-JqZKPPd43+0F7o4aMegNNdpITGM1wNWFBDRZLQTdNvM=","pack-006.bin":"sha256-2vYWNEvXM7cxyw7Mnhu2gTc1CkkSq/qOjnKve3FJNaY=","pack-007.bin":"sha256-8a0HYlUChTHT9a4jAozZIizd5Bw0FFugm/9PJo52g14=","pack-008.bin":"sha256-98itG3NdDAvVkPHE8bUQwN4yOy82gaAyh0uCyxnag6Q=","index.html":"sha256-YLf/a9h4Ddy2NjcduIcF6dBoggVh+MvJiMTHT59Lzos=","manifest.webmanifest":"sha256-xIf7jEeU5tqmVOxabmri28hesioqRgjNxXLiGamxRhY=","icon-180.png":"sha256-3lX253tZ2PAbBvBiphYODgS8COwBuW3jenXmT5cqGaU=","icon-192.png":"sha256-nzz82qwNvAIycCbD2NjmWkNcIDqoUIQWV6zo04yPJSw=","icon-512.png":"sha256-bGYNbz3EWxBfFwrHI8HVskwrBq3Ihq2ScUnfn8LXYDQ="},"id":"CQ7eYb3rMXO4qnrUT8"};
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
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 try {
  let done=0;
  for(const file of Object.keys(release.files)){
   await cache.put(new URL(file,base),await download(file));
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
// Read one cached piece at a time. Do not allocate a second copy of the
// full game in memory or on disk when Godot asks for its original URL.
function packResponse(cache){
 let cursor=0;
 const length=release.parts.reduce((n,f)=>n+release.sizes[f],0);
 const body=new ReadableStream({
  async pull(controller){
   const response=await asset(cache,release.parts[cursor++]);
   controller.enqueue(new Uint8Array(await response.arrayBuffer()));
   if(cursor===release.parts.length)controller.close();
  }
 });
 return new Response(body,{headers:{'Content-Type':'application/octet-stream','Content-Length':String(length)}});
}
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(base)) return;
 const file=url.pathname.slice(new URL(base).pathname.length)||'index.html';
 if(file!=='index.pck'&&!Object.hasOwn(release.files,file)) return;
 event.respondWith(caches.open(cacheName).then(cache=>
  file==='index.pck'?packResponse(cache):asset(cache,file)));
});
