// Menyimpan aplikasi di HP supaya bisa dibuka tanpa internet.
const VERSI = 'nabungaca-v58';
const OCR = 'aca-ocr-v1';
const FILE = ['./', 'isi.bin', 'manifest.webmanifest', 'font/figtree.woff2', 'font/figtree-r.ttf', 'font/figtree-b.ttf', 'LISENSI.txt', 'lib/fflate.js', 'logo-180.png', 'logo-192.png', 'logo-512.png', 'film/pembuka.mp3', 'film/catat.mp3', 'film/jatah.mp3', 'film/target.mp3', 'film/bareng.mp3', 'film/dompet.mp3', 'film/aman.mp3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('nabungaca-') && n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // file kalender harus datang langsung dari alamatnya supaya HP mengenalinya
  if (/\/ingat\/\d+\.ics$/.test(e.request.url)) return;
  const cari = e.request.mode === 'navigate' ? caches.match('./') : caches.match(e.request, { ignoreSearch: true });
  e.respondWith(cari.then(r => r || fetch(e.request).then(b => {
    if (b.ok && /\/lib\/(core|lang|tesseract|worker)/.test(e.request.url)) { const c = b.clone(); e.waitUntil(caches.open(OCR).then(k => k.put(e.request, c))); }
    return b;
  })));
});
