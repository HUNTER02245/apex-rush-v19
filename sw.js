const CACHE_NAME = 'apex-rush-v11-shell';
const CORE = ['./', './index.html', './manifest.webmanifest', './assets/apex-icon.svg',
  ...Array.from({length:10}, (_,i)=>`./assets/car-${String(i+1).padStart(2,'0')}.png`)];
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    try { const r=await fetch(THREE_URL,{mode:'cors'}); if(r.ok) await cache.put(THREE_URL,r); } catch (_) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key!==CACHE_NAME) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin===self.location.origin || req.url===THREE_URL){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE_NAME);
      const cached=await cache.match(req);
      if(cached) return cached;
      try { const response=await fetch(req); if(response.ok) cache.put(req,response.clone()); return response; }
      catch(error){ if(cached) return cached; throw error; }
    })());
  }
});
