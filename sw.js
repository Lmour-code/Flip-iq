// Minimal pass-through worker so Chrome offers "Install". It caches nothing and intercepts nothing:
// every request, including Apify and Gemini calls, goes straight to the network exactly as before.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
