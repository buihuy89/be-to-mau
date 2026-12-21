/* Bé Tô Màu đã chuyển sang https://buihuy89.github.io/home/be-to-mau/
   Service worker này xoá bộ nhớ offline cũ rồi tự gỡ, để máy đã cài app cũ
   mở trang chuyển hướng thay vì bản game cũ. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k.startsWith('bbm-')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(c => c.navigate(c.url));
  })());
});
