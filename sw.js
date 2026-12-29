// 오프라인에서도 열리도록 앱 파일과 글꼴을 저장해 둡니다.
// 앱 파일을 바꿀 때마다 VERSION 숫자를 올려 주세요.
const VERSION = 'kongdak-v26';
// 영어 음성은 앱을 새로 올려도 지우지 않습니다. 음성을 다시 녹음하면 숫자를 올려 주세요.
const VOICE = 'kongdak-voice-1';
const SHELL = ['./', './index.html', './firebase-config.js', './sync.js?v=5', './art.js?v=3', './math/index.html', './social/index.html', './science/index.html', './explore/explore.css?v=1', './explore/app.js?v=1', './explore/social.js?v=1', './explore/science.js?v=1', './gift.js?v=4', './voice/gift.bin', './voice/cheer-a.bin', './voice/cheer-b.bin', './voice/santa-ko.bin', './voice/santa-en.bin', './english/index.html', './train/index.html', './train/stations.js?v=1', './train/kit.js?v=1', './train/app.js?v=2', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('kongdak-') && k !== VERSION && k !== VOICE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;
  // 관리자 화면은 저장본을 만들지 않습니다.
  if (url.pathname.includes('/admin/')) return;
  // 페이지는 새 버전을 먼저 시도하고, 인터넷이 없으면 저장본을 씁니다.
  if (req.mode === 'navigate') {
    const dir = /\/(math|english|social|science|train)\//.exec(url.pathname), page = dir ? `./${dir[1]}/index.html` : './index.html';
    // 브라우저가 잠시 저장해 둔 옛 화면 대신 늘 최신 화면을 확인합니다.
    e.respondWith(fetch(req.url, { cache: 'no-cache', redirect: 'manual' }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(page, cp)); } return r; }).catch(() => caches.match(page)));
    return;
  }
  // 음성 파일은 한 번 받으면 저장본만 씁니다.
  if (url.pathname.includes('/english/voice/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VOICE).then(c => c.put(req, cp)); } return r; })));
    return;
  }
  // 나머지(아이콘, 글꼴)는 저장본을 먼저 쓰고 뒤에서 새로 받아 둡니다.
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
