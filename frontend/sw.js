const cacheName = 'english-mastery-offline-v5';
const shell = [
  '/', '/index.html', '/styles.css', '/app.js', '/learning.js', '/state.js', '/ui.js', '/exam.js',
  '/curriculum.js', '/practice.js', '/conjugation.js', '/lexicon.js', '/progress.js',
  '/profile.js', '/resources.js', '/i18n.js', '/papers.js', '/ielts-diagnostic.js', '/coaching.js','/content/dreem.js','/content/maps.js',
  '/content/catalog.js', '/content/foundations.js', '/content/advanced.js', '/content/communication.js','/content/navigate.js',
  '/content/c1.js', '/content/extra-exercises.js', '/content/english.js', '/content/english-overrides.js',
  '/content/irregular.js', '/content/vocabulary.js', '/content/ielts.js', '/content/ielts-extra.js', '/manifest.webmanifest',
  '/icons/mastery.png', '/icons/mastery-512.png'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('english-mastery-')&&key!==cacheName)
    .map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const resource = new URL(event.request.url);
  if (event.request.method!=='GET' || resource.origin!==location.origin || !shell.includes(resource.pathname)) return;
  event.respondWith(fetch(event.request).then(response=>{
    if (response.ok) {
      const copy = response.clone();
      caches.open(cacheName).then(cache=>cache.put(event.request,copy));
    }
    return response;
  }).catch(()=>caches.match(event.request)));
});
