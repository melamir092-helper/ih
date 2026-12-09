/* Interview Helper service worker: installability only, never caches the page */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ e.respondWith(fetch(e.request, {cache:'no-store'}).catch(function(){ return new Response('offline', {status:503}); })); });
