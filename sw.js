// 小台工作台 Service Worker - 最简版本，满足PWA打包要求
const CACHE_NAME = 'workspace-v1';
self.addEventListener('install', (e) => {
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});
self.addEventListener('fetch', (e) => {
  // 网络优先，失败则走缓存
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
