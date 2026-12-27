const release={"build":"37","notes":"Bio-Nebula now has 10 minutes of regular flight. Face the Germinal at 3:20, Blightbud at 6:40, and Void Bloom at 10:00. Each fight has a checkpoint. Battles and cinematics pause the flight timer.","parts":["pack-000.bin","pack-001.bin","pack-002.bin","pack-003.bin","pack-004.bin","pack-005.bin","pack-006.bin","pack-007.bin","pack-008.bin","pack-009.bin","pack-010.bin","pack-011.bin","pack-012.bin","pack-013.bin","pack-014.bin","pack-015.bin","pack-016.bin","pack-017.bin","pack-018.bin","pack-019.bin"],"sizes":{"index.js":316237,"index.wasm":37685705,"index.audio.position.worklet.js":2973,"index.audio.worklet.js":7298,"pack-000.bin":16777216,"pack-001.bin":16777216,"pack-002.bin":16777216,"pack-003.bin":16777216,"pack-004.bin":16777216,"pack-005.bin":16777216,"pack-006.bin":16777216,"pack-007.bin":16777216,"pack-008.bin":16777216,"pack-009.bin":16777216,"pack-010.bin":16777216,"pack-011.bin":16777216,"pack-012.bin":16777216,"pack-013.bin":16777216,"pack-014.bin":16777216,"pack-015.bin":16777216,"pack-016.bin":16777216,"pack-017.bin":16777216,"pack-018.bin":16777216,"pack-019.bin":1607620,"index.html":48406,"manifest.webmanifest":436,"icon-180.png":50617,"icon-192.png":56778,"icon-512.png":301260},"files":{"index.js":"sha256-ZGUPijxXnwQANvibvk5yysI3ICfq2xV5n8jPFmLhPfs=","index.wasm":"sha256-mZYrKWd+QvO6Ali9kP3FKtkClZVMRHPoFq0Cz+X/HU8=","index.audio.position.worklet.js":"sha256-vjOYW8cWDWv5ZG8lnNhrJZzWewLMspfuXET4rIQye8g=","index.audio.worklet.js":"sha256-W0dqnJzmQsDuQlZDbRvDHZw4+GisoPmo4qV8GNLewqM=","pack-000.bin":"sha256-hqJ5nAzhzAghXLxsMCqljmvN1a73Or9bwVEmXp+ip8Y=","pack-001.bin":"sha256-rSHA5BmjMqY2Bh0r2co5FXQQiHPuzOn1xDVMhqTqg1w=","pack-002.bin":"sha256-Hwk7Em52okhOqW7kGr5ACrGWf/Ct4evvtJ7JzQQ26gg=","pack-003.bin":"sha256-lPihg2uoxN3axc4ebcwOyVcioCDXKdRXukaDB0qz8c4=","pack-004.bin":"sha256-Us9GBrhTrsR3Txp9OtX96rm0ZeBY2NgC+SXiI/RWVi8=","pack-005.bin":"sha256-iW1mdJASWZWjIYwCdoCvDtzLuJ3R54OGJUcZIAcvJCg=","pack-006.bin":"sha256-dUeIk7C1jeSgNV+kLrAmwRZgthjyxj5HDTiPx6BffvE=","pack-007.bin":"sha256-LXXE1ml1IaD3CBH1Y3oHKGPJCR5zYhvPh83IKGfXvGk=","pack-008.bin":"sha256-7xnD9it0HD+kZy+5U/WKxqLk/T2lgxUg2foZgQcwalI=","pack-009.bin":"sha256-tZqtAhFKbuVgEsTH12GOEXvHgttIML68smKxp2NUrxU=","pack-010.bin":"sha256-ONQqhlhvBdCiuOEBozAPJ5WFfQ4iMjGwHdGf6UK+qVE=","pack-011.bin":"sha256-fn4jHXu/AtD2mKlnPwwh2OYmUuhKA6UGAND7vbiNr1A=","pack-012.bin":"sha256-OSgXJNwlbMVsEEJ0YMsgkJCe/7ncnlaFtcHVPOPlTjU=","pack-013.bin":"sha256-xk8GP/AYDpqK9GnGVMD6nm39o/CwfMvBOmZusVvREGM=","pack-014.bin":"sha256-PH0l5uog994Z84q2XxiYS0BCEwUEHe1Ed5aoZVYLqyg=","pack-015.bin":"sha256-OvZboXXEYmK8r8gQV+C3BqICEpaGIzEsFFnzEwupTuo=","pack-016.bin":"sha256-g53WWQ42Np//1D7jl1EUSPd1vbvpPwv31AnkY+FB1cE=","pack-017.bin":"sha256-PKTJZUI6VoXDEpN3NmgzGpn88U+PoN2O0H74aPVk5rE=","pack-018.bin":"sha256-q4GMV8J7AWU+rIbgdkysPZ3BMi4815ShOi9c98qf0eA=","pack-019.bin":"sha256-wcVaqsMBRR386OresmvLsNvLZrtA5+Anux9VjBVirU4=","index.html":"sha256-F3ySIR4qXYMU+2eFYxqUJCXV63h5RyDf6lBkkOuQXQY=","manifest.webmanifest":"sha256-xIf7jEeU5tqmVOxabmri28hesioqRgjNxXLiGamxRhY=","icon-180.png":"sha256-3lX253tZ2PAbBvBiphYODgS8COwBuW3jenXmT5cqGaU=","icon-192.png":"sha256-nzz82qwNvAIycCbD2NjmWkNcIDqoUIQWV6zo04yPJSw=","icon-512.png":"sha256-bGYNbz3EWxBfFwrHI8HVskwrBq3Ihq2ScUnfn8LXYDQ="},"media":{"Germinal.mp4":"sha256-quM0AsWl5wfztOT4hUKZLajICN9p8rB85x12oaBl0BI="},"id":"FX4L5GRbOffUk8SGQu"};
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
