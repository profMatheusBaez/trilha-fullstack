/* Jogador automático: joga todas as fases como um aluno (errando uma vez antes de acertar),
 * tira prints e falha se houver erro no console, arquivo faltando ou tela que não cabe.
 * Uso: node tests/jogador.mjs [url] [pasta-de-prints] [pc|cel|cel2|iphone] [html|css|js|html1…]
 * AJUDA=0 joga com a ajuda das trilhas desligada.
 * Precisa do Playwright (PW=/caminho/do/playwright). */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
globalThis.matchMedia = () => ({ matches: false });
const { MODULOS } = await import('../js/conteudo/modulos.js');
const { lerVaos, separarVaos } = await import('../js/telas.js');
const require = createRequire(import.meta.url);
const pw = require(process.env.PW || 'playwright');
const [URL_ = 'http://localhost:8110/', PASTA = 'prints', DISP = 'pc', SO = ''] = process.argv.slice(2);
const VP = { pc: { width: 1920, height: 1080 }, cel: { width: 390, height: 844 }, cel2: { width: 414, height: 896 }, iphone: { width: 390, height: 664 } }[DISP];
const toque = DISP !== 'pc', AJUDA = process.env.AJUDA !== '0';
const b = await pw.chromium.launch();
const cx = await b.newContext({ viewport: VP, hasTouch: toque, isMobile: toque });
const p = await cx.newPage(), cdp = await cx.newCDPSession(p);
const falhas = []; let onde = 'início';
const anota = (m) => { falhas.push(`${onde}: ${m}`); console.log('FALHA', onde, m); };
/* imagem com nome errado (de propósito em uma fase) e o próprio Playwright tentando entrar no iframe sem scripts não contam */
const IGNORA = /data:,|ERR_INVALID_URL|Blocked script execution in 'about:srcdoc'/;
p.on('console', (m) => { if (m.type() === 'error' && !IGNORA.test(m.text())) anota('console ' + m.text()); });
p.on('pageerror', (e) => anota('erro ' + e.message));
p.on('response', (r) => { if (r.status() >= 400) anota(r.status() + ' ' + r.url()); });
mkdirSync(`${PASTA}/${DISP}`, { recursive: true });
const print = (n) => p.screenshot({ path: `${PASTA}/${DISP}/${n}.png` });
const espera = (ms) => p.waitForTimeout(ms);
const acha = (s) => p.locator(s);
const bater = async (l) => (toque ? l.tap() : l.click());
/* todo toque certo tem de estar aceso ("toque aqui") */
const tocar = async (l) => {
  /* resposta mostrada pela ajuda: ela pulsa. Opção entre várias: quem pisca é o enunciado */
  const ok = await l.evaluate((e) => {
    const anima = (x) => getComputedStyle(x).animationName, varias = e.matches('.opcao,.peca,.linha');
    if (varias && document.querySelector('[data-foco=certa]')) return e.classList.contains('ajuda-aqui') && anima(e) === 'toque-aqui';
    return varias ? anima(document.querySelector('.pedido h1')) === 'pisca-pedido' : anima(e) === 'toque-aqui';
  });
  if (!ok) anota('toque sem destaque: ' + (await l.textContent()).trim().slice(0, 30));
  await bater(l);
};
/* dentro da página: a zona está acesa e o alvo aparece inteiro, sem rolar */
const tocarPagina = async (sel) => {
  const l = pagina().locator(sel).first(); await l.waitFor(); await espera(60);
  const a = await l.boundingBox(), z = await acha('.z-pagina:not(.meta) .nav-tela').boundingBox();
  if (a.y < z.y - 1 || a.y + a.height > z.y + z.height + 1) anota(`${sel} da página cortado: ${Math.round(a.y - z.y)} a ${Math.round(a.y + a.height - z.y)} de ${Math.round(z.height)}`);
  const bl = await acha('.balao').first().boundingBox({ timeout: 100 }).catch(() => null);
  if (bl && bl.y < a.y + a.height && bl.y + bl.height > a.y && bl.x < a.x + a.width && bl.x + bl.width > a.x) anota('balão em cima do alvo');
  if (!(await acha('[data-foco=pagina]').count())) anota('página sem destaque');
  await bater(l);
};
const principal = () => tocar(acha('.rodape .principal:not([disabled])'));
const semDestaque = () => bater(acha('.rodape .principal:not([disabled])'));
const certo = () => p.waitForSelector('.rodape.certo', { timeout: 15000 });
const errado = async () => { await p.waitForSelector('.rodape.errado', { timeout: 8000 }); await principal(); };
const pagina = () => p.frameLocator('.z-pagina:not(.meta) .navegador iframe');

/* nada pode vazar da tela nem ficar cortado */
async function medir() {
  const r = await p.evaluate(() => {
    const ruim = [], L = innerWidth;
    if (document.documentElement.scrollWidth > L + 1) ruim.push('a página rola para o lado');
    for (const e of document.querySelectorAll('.principal,.opcao,.peca,.zona-nome,.pedido h1,.slide dd,.legenda,.ana code')) {
      const q = e.getBoundingClientRect(); if (!q.width) continue;
      if (q.left < -1 || q.right > L + 1) ruim.push('fora da tela: ' + (e.textContent || '').trim().slice(0, 30));
      if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') ruim.push('texto cortado: ' + e.textContent.trim().slice(0, 30));
    }
    for (const s of ['.gaveta', '.controle', '.opcoes']) { const e = document.querySelector(s); if (e?.children.length && innerWidth > 1000 && e.getBoundingClientRect().bottom > document.querySelector('.rodape').getBoundingClientRect().top + 1) ruim.push(s + ' atrás do rodapé'); }
    const n = document.querySelector('.area .z-pagina:not(.meta) .nav-tela'); if (n && n.clientHeight < 90) ruim.push('página muito baixa: ' + n.clientHeight);
    const c = document.querySelector('.area .z-codigo .codigo'); if (c && c.clientHeight < 60) ruim.push('código muito baixo: ' + c.clientHeight);
    const barra = [...document.querySelectorAll('.topo > *, .jogo-topo > *')].map((e) => [e, e.getBoundingClientRect()]).filter(([, q]) => q.width);
    barra.forEach(([e, q], i) => { if (i && q.left < barra[i - 1][1].right - 1 || q.right > L || e.scrollWidth > e.clientWidth + 2 && !e.matches('.onde')) ruim.push('barra do alto apertada: ' + e.className); });
    const dc = document.querySelector('.tocavel .dica-escreve'); if (dc && dc.getBoundingClientRect().bottom > document.querySelector('.rodape').getBoundingClientRect().top + 1) ruim.push('balão do erro cortado');
    if (document.querySelector('.area[data-t]') && ![...document.querySelectorAll('.area *,.rodape *')].some((e) => /toque-aqui|pisca-pedido/.test(getComputedStyle(e).animationName))) ruim.push('nenhum destaque de onde tocar');
    return ruim;
  });
  r.forEach(anota);
}
const jeitos = {
  async cena(t) { for (let i = 1; i < t.passos.length; i++) { await principal(); await espera(60); } if (t.passos.length > 1) { await espera(500); await print(onde + '-fim'); } await principal(); },
  async conceito() { await principal(); },
  async escolha(t) {
    const cls = async (certa) => { const n = await acha('.opcao').count(); for (let i = 0; i < n; i++) { await tocar(acha('.opcao').nth(i)); await principal(); const ok = await p.evaluate(() => document.querySelector('.rodape').classList.contains('certo')); if (ok) return i; await errado();
      const luz = acha('.opcao.ajuda-aqui'), tem = await luz.count(); if (tem !== (AJUDA ? 1 : 0)) anota('ajuda na escolha: ' + tem);
      if (tem) { await print(onde + '-ajuda'); await tocar(luz); await principal(); return i; } } anota('nenhuma opção certa'); };
    await cls(); await certo(); await print(onde + '-certo'); await principal();
  },
  async lacuna(t) {
    const certas = [...t.codigo.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1].split('|'));
    for (const [i, o] of certas.entries()) {
      const peca = (v) => acha('.gaveta .peca').filter({ has: p.locator('code', { hasText: new RegExp('^' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }) }).first();
      if (i === 0 && o[1]) { await tocar(peca(o[1])); if (!(await acha('.balao').count())) anota('erro sem dica'); if ((await acha('.gaveta .ajuda-aqui').count()) !== (AJUDA ? 1 : 0)) anota('ajuda na lacuna'); await espera(80); await print(onde + '-dica'); }
      await tocar(peca(o[0])); await espera(60);
    }
    await certo(); await print(onde + '-certo'); await principal();
  },
  async montar(t) {
    const por = async (l, arrasta) => {
      const k = await p.evaluate((l) => [...document.querySelectorAll('.gaveta .peca')].findIndex((e) => e.textContent === l), l.trim());
      if (k < 0) return anota('peça não achada: ' + l);
      const peca = acha('.gaveta .peca').nth(k);
      if (!arrasta) return tocar(peca);
      const a = await peca.boundingBox(), v = await acha('.vaga.vazia').first().boundingBox();
      /* arrasta direto pelo Chrome: o mouse do Playwright trava em páginas com iframe sem scripts */
      const rato = (type, x, y, buttons) => cdp.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1 });
      const [x0, y0, x1, y1] = [a.x + 20, a.y + 12, v.x + 60, v.y + 20];
      await rato('mousePressed', x0, y0, 1); for (let i = 1; i <= 6; i++) await rato('mouseMoved', x0 + (x1 - x0) * i / 6, y0 + (y1 - y0) * i / 6, 1); await rato('mouseReleased', x1, y1, 0);
    };
    if (t.linhas.length > 1) { for (const l of [...t.linhas].reverse()) await por(l); await principal(); await errado(); for (let i = await acha('.vaga .peca').count(); i > 0; i--) await bater(acha('.vaga .peca').first());
      if ((await acha('.gaveta .ajuda-aqui').count()) !== (AJUDA ? 1 : 0)) anota('ajuda no montar'); }
    for (const [i, l] of t.linhas.entries()) { await por(l, !toque && i === 0); await espera(50); }
    await principal(); await certo(); await print(onde + '-certo'); await principal();
  },
  async digitar(t) {
    if (!(await p.evaluate(() => { const v = document.querySelector('.vao.agora'); if (!v) return document.querySelector('.editor.livre'); const a = v.getBoundingClientRect(), b = document.querySelector('.escreve').getBoundingClientRect(); return a.top >= b.top && a.bottom <= b.bottom; }))) anota('o espaço de escrever não aparece');
    if (AJUDA !== await acha('.socorro').isVisible()) anota('botão de exemplo');
    await semDestaque(); await errado();
    if (!AJUDA) { if (await acha('.exemplo').count()) anota('exemplo com a ajuda desligada'); await semDestaque(); await p.waitForSelector('.socorro:not([hidden])', { timeout: 8000 }); await bater(acha('.socorro')); }
    await acha('.exemplo').waitFor({ timeout: 3000 }); await espera(60); await print(onde + '-socorro');
    /* tenta estragar o que é travado e depois escreve em cada espaço */
    const cx = acha('#codigo-aluno'), { fixos } = lerVaos(t.inicial), valor = () => cx.inputValue();
    await cx.focus(); await p.keyboard.press('Control+Home'); await espera(30);
    for (const k of ['Backspace', 'Backspace', 'ArrowLeft', 'Backspace', 'Control+Backspace']) await p.keyboard.press(k);
    if (!separarVaos(fixos, await valor())) anota('apagou o travado (volta): ' + await valor());
    await p.keyboard.press('Control+End'); await espera(30);
    for (const k of ['Delete', 'ArrowRight', 'Delete', 'Control+Delete']) await p.keyboard.press(k);
    if (!separarVaos(fixos, await valor())) anota('apagou o travado (frente): ' + await valor());
    await p.keyboard.press('Control+Home'); await espera(40);
    for (const [i, s] of separarVaos(fixos, t.solucao).entries()) {
      if (i) await p.keyboard.press('Tab');
      await p.keyboard.press('Control+a'); await espera(30); await p.keyboard.press('Delete');
      await cx.pressSequentially(s, { delay: 0 });
    }
    if ((await valor()) !== t.solucao) anota('texto diferente do digitado: ' + await valor());
    await p.waitForSelector('[data-foco=botao]', { timeout: 4000 }); await principal(); await certo(); await espera(150); await print(onde + '-certo'); await principal();
  },
  async mexer(t) {
    const c = t.controle, vivo = t.lang === 'js';
    if (c.tipo === 'slider') { const alvo = [c.max, 8].find((v) => t.alvo(v)); await acha('.controle input').evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); }, alvo); }
    else { let n = 0; for (const o of c.ops) { if (o === c.ini || (t.alvo && !t.alvo(o))) continue; await tocar(acha(`.controle .peca[data-v="${o}"]`)); if (t.alvo || ++n === 2) break; } }
    if (vivo) { await espera(300); await print(onde + '-pedir'); await tocarPagina('button'); }
    await certo(); await print(onde + '-certo'); await principal();
  },
  async apontar(t) { await espera(200); await tocarPagina(t.alvo); await certo(); await print(onde + '-certo'); await principal(); },
  async linha(t) { const L = acha('.tocavel .linha'); if ((await acha('.linha.ajuda-aqui .trecho-errado').count() > 0) !== AJUDA || (await acha('.tocavel .dica-escreve').count()) !== (AJUDA ? 1 : 0)) anota('ajuda na linha'); await bater(L.nth(t.certa ? 0 : 1)); await errado(); await tocar(L.nth(t.certa)); await certo(); await espera(100); await print(onde + '-certo'); await principal(); },
  async usar(t) { await espera(250); for (let i = 0; i < t.vezes; i++) { await tocarPagina(t.lang === 'js' || t.botao ? 'button' : 'a'); await espera(180); } await certo(); await print(onde + '-certo'); await principal(); },
};

await p.goto(URL_); await espera(500);
await print('home'); await p.screenshot({ path: `${PASTA}/${DISP}/home-toda.png`, fullPage: true }); await medir();
await p.evaluate(() => localStorage.setItem('webedu-professor', 'true')); await p.reload();
let n = 0;
for (const m of MODULOS) {
  if (SO && !SO.startsWith(m.id)) continue;
  onde = 'mapa-' + m.id; await p.goto(URL_ + '#modulo-' + m.id); await espera(400); await medir();
  if ((await acha('.assistencia').getAttribute('aria-pressed')) !== 'true') anota('a ajuda não veio ligada');
  if (!AJUDA) { await bater(acha('.assistencia')); if (await p.evaluate((id) => localStorage.getItem('webedu-ajuda-' + id), m.id) !== 'false') anota('a ajuda não desligou'); }
  await print(onde);
  for (const u of m.unidades) {
    if (SO && SO !== m.id && SO !== u.id) continue;
    for (const [i, f] of u.fases.entries()) {
      await p.goto(URL_ + `#fase-${u.id}-${i}`);
      for (const [k, t] of f.telas.entries()) {
        onde = `${u.id}-f${i + 1}-t${k + 1}-${t.tipo}`;
        try {
          await p.waitForSelector(`.area.t-${t.tipo}[data-t="${k}"]`, { timeout: 5000 });
          await espera(t.tipo === 'conceito' ? 1300 : 550); await print(onde); await medir(); await jeitos[t.tipo](t); n++;
        } catch (e) { anota(e.message.split('\n')[0]); await print('FALHA-' + onde).catch(() => {}); break; }
      }
      if (i === 4 || i === 0) { onde = `${u.id}-f${i + 1}-fim`; await p.waitForSelector('.t-fim', { timeout: 4000 }).then(() => espera(500)).then(() => print(onde)).catch(() => anota('a fase não terminou')); }
    }
  }
}
await b.close();
console.log(`${DISP} ${SO || 'tudo'}: ${n} telas jogadas, ${falhas.length} falhas`);
process.exit(falhas.length ? 1 : 0);
