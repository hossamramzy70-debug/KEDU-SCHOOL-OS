'use strict';
const BASE=self.registration.scope;
const CACHE='kedu-school-direct-r2:'+BASE;
const ASSETS=['./','./index.html','./shell.css','./shell.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys()){if(key!==CACHE&&(key==='kedu-install-shell-415:'+BASE||key.startsWith('kedu-school-direct-')&&key.endsWith(':'+BASE)))await caches.delete(key);}await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!ASSETS.includes(e.request.url))return;e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||Response.error())));});