'use strict';
const CACHE='diario-lactancia-shell-v1';
const SHELL=new URL('./',self.registration.scope).href;
const ASSETS=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(ASSETS.map(path=>new URL(path,self.registration.scope).href));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith('diario-lactancia-shell-')&&n!==CACHE).map(n=>caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request);
        return response;
      }catch(error){
        return await caches.match(SHELL)||new Response('No se pudo abrir la app sin conexión. Ábrela una vez con Internet.',{headers:{'Content-Type':'text/plain; charset=utf-8'},status:503});
      }
    })());
    return;
  }
  if(ASSETS.some(path=>new URL(path,self.registration.scope).href===request.url)){
    event.respondWith((async()=>{const cached=await caches.match(request);return cached||fetch(request)})());
  }
});
