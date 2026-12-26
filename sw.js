// Menyimpan seluruh aplikasi di HP supaya bisa dibuka tanpa internet.
// Naikkan angka versi setiap kali ada file yang diubah.
const VERSI = 'nabungaca-v45';
// Pembaca struk besar, jadi disimpan terpisah dan tidak ikut terhapus saat aplikasi diperbarui.
const OCR = 'aca-ocr-v1';
const FILE = ['./', 'manifest.webmanifest', 'merek.js', 'bunyi.js', 'buka.js', 'gerak.js', 'grafik.js', 'sapa.js', 'font/figtree.woff2', 'LISENSI.txt', 'i18n.js', 'parse.js', 'pasar.js', 'simpanan.js', 'laporan.js', 'invest.js', 'tur.js', 'aturan.js', 'wish.js', 'sketsa.js', 'kunci.js', 'logoaset.js', 'pdf.js', 'font/figtree-r.ttf', 'font/figtree-b.ttf', 'scan.js', 'excel.js', 'app.js', 'lib/fflate.js', 'lib/template.xlsx', 'logo-180.png', 'logo-192.png', 'logo-512.png'];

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
