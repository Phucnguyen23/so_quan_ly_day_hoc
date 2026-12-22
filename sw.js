/* Sổ dạy học: giữ sẵn trang và thư viện trong máy. Có mạng thì luôn lấy bản mới nhất, mất mạng thì mở bản đã lưu. Dữ liệu học sinh không đi qua đây. */
const C = 'sodayhoc-trang';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./so_quan_ly_day_hoc.html', './xlsx.lib.js', './qr.lib.js']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./so_quan_ly_day_hoc.html'))));
});
