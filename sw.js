/* sw.js — depois da primeira visita, o jogo abre sem internet.
 * Rede primeiro (para receber correções), cópia guardada se a rede falhar. */
const COPIA = 'fullstack-edu-1';
const ARQUIVOS = ['./', 'css/app.css', 'js/app.js', 'js/telas.js', 'js/pagina.js', 'js/analise.js', 'js/realce.js', 'js/arte.js', 'js/som.js', 'js/memoria.js', 'js/conteudo/modulos.js', 'js/conteudo/html.js', 'js/conteudo/css.js', 'js/conteudo/js.js', 'js/conteudo/paginas.js', 'js/conteudo/glossario.js', 'assets/fontes/nunito.woff2', 'assets/fontes/jetbrains-mono.woff2', 'assets/icone.svg', 'assets/icone-192.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(COPIA).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('fullstack-edu') && k !== COPIA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(COPIA).then((k) => k.put(e.request, c))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
