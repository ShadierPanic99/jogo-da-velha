// Service worker do Jogo da Velha Online (PWA)
// Estratégia pra nunca prender o jogador numa versão velha:
// - Página (HTML): network-first — online, sempre pega a versão nova;
//   offline, usa a cópia guardada.
// - Arquivos do jogo (CSS/JS/ícones/manifest): stale-while-revalidate —
//   abre rápido do cache e atualiza em segundo plano. Como o index.html
//   referencia style.css/script.js com ?v=N, cada atualização do jogo
//   pede arquivos novos e não mistura versão antiga com nova.
// Ao publicar uma versão nova, suba o número do CACHE e do ?v= no HTML.
const CACHE = 'jogo-da-velha-v7';
const ARQUIVOS = [
  './',
  './index.html',
  './style.css?v=7',
  './script.js?v=7',
  './manifest.webmanifest',
  './icon.svg',
  './icon-maskable.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(
        nomes.filter((nome) => nome !== CACHE).map((nome) => caches.delete(nome))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // HTML: rede primeiro, cache só como reserva offline
    event.respondWith(
      fetch(request)
        .then((resposta) => {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put('./index.html', copia));
          return resposta;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Demais arquivos: cache primeiro, atualizando em segundo plano
  event.respondWith(
    caches.match(request).then((emCache) => {
      const daRede = fetch(request)
        .then((resposta) => {
          if (resposta.ok) {
            const copia = resposta.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copia));
          }
          return resposta;
        })
        .catch(() => emCache);
      return emCache || daRede;
    })
  );
});
