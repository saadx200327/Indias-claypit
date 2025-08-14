
const CACHE_NAME = 'icp-cache-v1';
const ASSETS = [
  '/', '/index.html','/styles.css','/script.js','/menu.js','/register-sw.js',
  '/config.json','/menu.json','/assets/hero.jpg','/assets/dish1.jpg','/assets/dish2.jpg','/assets/dish3.jpg','/assets/interior.jpg','/assets/event.jpg'
];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('fetch', e=>{
  e.respondWith(
    caches.match(e.request).then(res=> res || fetch(e.request))
  );
});
