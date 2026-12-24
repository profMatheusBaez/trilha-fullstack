/* telas.js — as mecânicas de tela. Cada função recebe (area, t, ctx):
 * area = onde desenhar, t = dados da tela, ctx = botão, acerto, erro e próxima. */
import { realcar, esc } from './realce.js';
import { cena, cachorro, ICONES, MAO_FANTASMA } from './arte.js';
import { criarPagina, criarPaginaViva } from './pagina.js';
import { erroHTML, lerCSS, erroJS } from './analise.js';
import { GLOSSARIO } from './conteudo/glossario.js';
import { OUTRAS_PAGINAS } from './conteudo/paginas.js';
import { som } from './som.js';

const calma = matchMedia('(prefers-reduced-motion: reduce)');
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const el = (html) => { const m = document.createElement('template'); m.innerHTML = html.trim(); return m.content.firstElementChild; };

/* **negrito**, `código` e {palavra do glossário} */
export function md(s = '') {
  return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\{([\wÀ-ú -]+)\}/g, (tudo, p) => (GLOSSARIO[p.toLowerCase()] ? `<button type="button" class="termo" data-termo="${p.toLowerCase()}">${p}</button>` : tudo));
}
/* mesma lista sempre na mesma ordem embaralhada (o professor vê o que o aluno vê) */
export function embaralhar(lista, semente, podeIgual = true) {
  let h = 2166136261;
  for (const c of semente) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const sorteia = (n) => { h = (h + 0x6D2B79F5) >>> 0; let z = Math.imul(h ^ (h >>> 15), h | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) % n; };
  const r = lista.map((v, i) => [v, i]);
  for (let i = r.length - 1; i > 0; i--) { const j = sorteia(i + 1); [r[i], r[j]] = [r[j], r[i]]; }
  if (!podeIgual && r.length > 1 && r.every(([, i], k) => i === k)) r.push(r.shift());
  return r;
}

/* ---------- balão ancorado (sem blur e sem cobrir o alvo) ---------- */
export function tirarBalao() { document.querySelectorAll('.balao,.mao-fantasma').forEach((b) => b.remove()); }
export function balao(alvo, texto, acima = false) {
  document.querySelectorAll('.balao').forEach((b) => b.remove());
  const b = el(`<div class="balao" role="status">${md(texto)}</div>`);
  document.body.append(b);
  const a = alvo.getBoundingClientRect(), r = b.getBoundingClientRect(), L = innerWidth, A = innerHeight;
  const cabe = !acima && a.bottom + r.height + 24 < A;
  const x = Math.max(8, Math.min(L - r.width - 8, a.left + a.width / 2 - r.width / 2));
  b.style.left = x + 'px'; b.style.top = (cabe ? a.bottom + 16 : Math.max(8, a.top - r.height - 16)) + 'px';
  b.classList.add(cabe ? 'sobe-seta' : 'desce-seta');
  b.style.setProperty('--sx', Math.max(20, Math.min(r.width - 20, a.left + a.width / 2 - x)) + 'px');
  return b;
}
function maoFantasma(de, para) {
  document.querySelectorAll('.mao-fantasma').forEach((b) => b.remove());
  if (!de.isConnected) return; /* o aluno já saiu da tela */
  const a = de.getBoundingClientRect(), b = (para || de).getBoundingClientRect();
  const m = el(`<div class="mao-fantasma">${MAO_FANTASMA}</div>`); document.body.append(m);
  const p = (r) => `translate(${r.left + Math.min(r.width * 0.5, 160) - 12}px,${r.top + r.height * 0.75}px)`;
  m.style.transform = p(a);
  if (!calma.matches) m.animate(para ? [{ transform: p(a), opacity: 0 }, { transform: p(a), opacity: 1, offset: 0.2 }, { transform: p(b), opacity: 1, offset: 0.75 }, { transform: p(b), opacity: 0 }]
    : [{ transform: p(a) + ' scale(1)' }, { transform: p(a) + ' scale(.85)' }, { transform: p(a) + ' scale(1)' }], { duration: para ? 2200 : 1100, iterations: Infinity });
}

/* ---------- peças comuns ---------- */
const pedido = (t, humor = 'normal') => `<div class="pedido"><span class="pedido-cao">${cachorro({ humor }, '-105 -262 210 160')}</span><h1>${md(t.instr)}</h1></div>`;
const NOMES = { html: 'HTML', css: 'CSS', js: 'JavaScript' };
const zonaCodigo = (t, dentro) => `<section class="zona z-codigo"><span class="zona-nome">CÓDIGO: você escreve</span><div class="editor"><div class="editor-topo"><i></i><i></i><i></i><b class="lang-${t.lang}">${NOMES[t.lang]}</b></div>${t.lang === 'js' && t.pagina?.js ? `<div class="prontas" title="Já vem pronto">${t.pagina.js.split('\n').map((l) => `<code>${realcar(l, 'js')}</code>`).join('')}</div>` : ''}${dentro}</div></section>`;
const zonaPagina = (nome = 'PÁGINA: o navegador mostra', cls = '') => `<section class="zona z-pagina ${cls}"><span class="zona-nome">${nome}</span><div class="navegador"></div></section>`;
const ponte = '<div class="ponte" aria-hidden="true"><i></i></div>';
/* `solto`: igual ao texto digitado, com os espaços; senão, o recuo vira margem e a linha quebra melhor */
const linhasHTML = (codigo, lang, solto) => realcar(codigo, lang).split('\n').map((l, i) => {
  const n = solto ? 0 : l.match(/^ */)[0].length;
  return `<div class="linha" data-n="${i}"${n ? ` style="--n:${n}"` : ''}>${l.slice(n) || ' '}</div>`;
}).join('');

/* Junta o código da tela com o resto da página. %% marca o lugar do código no HTML. */
export function compor(t, codigo) {
  const p = t.pagina || {};
  if (t.lang === 'html') return { ...p, html: p.html?.includes('%%') ? p.html.replace('%%', () => codigo) : codigo };
  return { ...p, [t.lang]: (p[t.lang] ? p[t.lang] + '\n' : '') + codigo };
}
/* Mostra a página certa: parada (HTML/CSS) ou viva (JS). */
function visor(area, t, ctx, op = {}) {
  const alvo = op.alvo || area.querySelector('.z-pagina:not(.meta) .navegador');
  const viva = t.lang === 'js' || !!t.pagina?.js;
  if (!viva) { const p = criarPagina(alvo, { paginas: OUTRAS_PAGINAS, titulo: t.lang === 'html' ? '' : 'Pipoca', ...op }); return { viva, ...p, mostra: (c) => { faisca(area); p.mostrar(compor(t, c)); } }; }
  const vars = t.vars || [];
  let caixas = null;
  if (vars.length) { caixas = el('<div class="caixas"></div>'); alvo.after(caixas); }
  const pinta = (v = {}) => {
    if (!caixas) return;
    const antes = [...caixas.querySelectorAll('.caixa b')].map((b) => b.textContent);
    caixas.innerHTML = vars.map((n, i) => { const val = v[n] === undefined ? '?' : JSON.stringify(v[n]); return `<div class="caixa ${antes[i] !== undefined && antes[i] !== val ? 'mudou' : ''}"><span>${n}</span><b>${esc(val)}</b></div>`; }).join('');
  };
  const p = criarPaginaViva(alvo, { ao_clique: (m) => { pinta(m.vars); acenderLinhas(area, m.linhas, t.pagina?.js && t.lang === 'js' ? t.pagina.js.split('\n').length : 0); op.aoClicar?.(m); } });
  ctx.aoSair(() => p.fim());
  return { viva, ...p, mostra: async (c) => { faisca(area); const r = await p.rodar({ ...compor(t, c), vars }); pinta(r.vars); return r; } };
}
function faisca(area) { const p = area.querySelector('.ponte'); if (!p) return; p.classList.remove('viaja'); void p.offsetWidth; p.classList.add('viaja'); }
let giro = 0;
async function acenderLinhas(area, linhas = [], desloca = 0) {
  const meu = ++giro;
  const todas = area.querySelectorAll('.linha');
  todas.forEach((l) => l.classList.remove('roda'));
  for (const n of linhas.slice(0, 14)) {
    const l = todas[n - desloca]; if (!l) continue;
    l.classList.add('roda'); await espera(230); if (meu !== giro) return;
    l.classList.remove('roda'); await espera(30);
  }
}

/* ---------- 1. cena: história em passos ---------- */
function telaCena(area, t, ctx) {
  let n = 0;
  area.innerHTML = `<div class="cartao cena-cartao"><div class="cena-topo"><span class="selo">passo <b></b> de ${t.passos.length}</span></div><div class="cena-quadro"></div>
    <div class="cena-pe"><button class="redondo ant" aria-label="Voltar">${ICONES.esq}</button><div><p class="legenda"></p><div class="pontos">${t.passos.map((_, i) => `<button aria-label="Ir para o passo ${i + 1}"></button>`).join('')}</div></div><button class="redondo pro" aria-label="Avançar">${ICONES.dir}</button></div></div>`;
  const q = area.querySelector('.cena-quadro'), pontos = [...area.querySelectorAll('.pontos button')];
  let visto = 0;
  const ir = (k) => {
    if (k < 0 || k >= t.passos.length) return;
    n = k; visto = Math.max(visto, k); const p = t.passos[k];
    q.innerHTML = cena(p.arte, p); area.querySelector('.legenda').innerHTML = md(p.leg); area.querySelector('.selo b').textContent = k + 1;
    pontos.forEach((b, i) => b.classList.toggle('on', i === k));
    area.querySelector('.ant').disabled = k === 0; area.querySelector('.pro').disabled = k === t.passos.length - 1;
    const fim = visto === t.passos.length - 1;
    ctx.botao(fim ? 'CONTINUAR' : 'AVANÇAR', true, () => (visto === t.passos.length - 1 ? ctx.proxima() : (som('tique'), ir(n + 1))));
  };
  area.querySelector('.ant').onclick = () => { som('tique'); ir(n - 1); };
  area.querySelector('.pro').onclick = () => { som('tique'); ir(n + 1); };
  pontos.forEach((b, i) => { b.onclick = () => ir(i); });
  let x0 = null;
  q.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  q.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) ir(n + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  ctx.setas = (d) => ir(n + d);
  ctx.dica('← → passam as cenas'); ctx.foco('botao');
  ir(0);
}

/* ---------- 2. conceito: nome + figura + uma frase ---------- */
function telaConceito(area, t, ctx) {
  const fig = t.anatomia ? `<div class="anatomia ${t.anatomia.map((a) => a[0]).join("").length <= 30 ? "curta" : ""}">${t.anatomia.map(([txt, rot, cor], i) => `<span class="ana" style="--c:${cor};--i:${i}"><code>${esc(txt)}</code>${rot ? `<small>${rot}</small>` : ''}</span>`).join('')}</div>` : cena(t.arte, t.op || {});
  area.innerHTML = `<article class="cartao slide"><header><h1>${md(t.nome)}</h1><span>${md(t.sub || '')}</span></header>
    <div class="slide-corpo"><div class="slide-fig">${fig}</div><dl><div><dt>O que é</dt><dd>${md(t.oque)}</dd></div><div><dt>${t.como ? 'Como funciona' : 'Para que serve'}</dt><dd>${md(t.como || t.serve)}</dd></div></dl></div>
    <footer><b>Exemplo:</b> ${md(t.ex)}</footer></article>`;
  ctx.botao('CONTINUAR', true, ctx.proxima); ctx.foco('botao');
}

/* ---------- 3. escolha ---------- */
function telaEscolha(area, t, ctx) {
  const ops = embaralhar(t.ops, t.instr + t.ops[0]);
  const fmt = t.formato || 'texto';
  const lado = t.codigo !== undefined || t.mostra;
  area.innerHTML = pedido(t) + `<div class="escolha ${lado ? 'com-lado' : ''}">${lado ? `<div class="escolha-lado">${t.codigo !== undefined ? zonaCodigo(t, `<pre class="codigo">${linhasHTML(t.codigo, t.lang)}</pre>`) : zonaPagina()}</div>` : ''}
    <div class="opcoes f-${fmt}">${ops.map(([o], i) => `<button class="opcao" data-i="${i}">${fmt === 'codigo' ? `<code>${realcar(o, t.lang)}</code>` : fmt === 'pagina' ? '<span class="mini"></span>' : md(o).replace(/<\/?button[^>]*>/g, '')}</button>`).join('')}</div></div>`;
  if (t.mostra) { const v = visor(area, { ...t, lang: 'html', pagina: { css: t.mostra.css } }, ctx); v.mostra(t.mostra.html); if (t.destaque) v.pronto().then(() => setTimeout(() => v.acender(t.destaque), 60)); }
  const bs = [...area.querySelectorAll('.opcao')];
  if (fmt === 'pagina') bs.forEach((b, i) => { const pg = typeof ops[i][0] === 'string' ? { html: ops[i][0] } : ops[i][0]; criarPagina(b.querySelector('.mini'), { mini: true }).mostrar(pg); b.setAttribute('aria-label', 'Página da opção'); });
  let sel = -1;
  const marcar = (i) => {
    if (ctx.travado()) return;
    sel = i; som('clique'); bs.forEach((b, k) => b.classList.toggle('sel', k === i)); ctx.foco('botao');
    ctx.botao('VERIFICAR', true, () => {
      if (ops[sel][1] === 0) { bs[sel].classList.add('certa'); ctx.acerto(t.ok); }
      else { bs[sel].classList.add('errada'); ctx.erro(t.erro, () => { bs.forEach((b) => b.classList.remove('sel', 'errada')); ctx.botao('VERIFICAR', false); ctx.foco('opcoes'); }); }
    });
  };
  bs.forEach((b, i) => { b.onclick = () => marcar(i); });
  ctx.teclaNumero = (n) => bs[n - 1] && marcar(n - 1);
  ctx.botao('VERIFICAR', false); ctx.foco('opcoes');
}

/* ---------- 4. lacuna: completar o código com peças ---------- */
function telaLacuna(area, t, ctx) {
  const slots = [];
  const molde = t.codigo.replace(/\[\[(.+?)\]\]/g, (_, o) => { slots.push(o.split('|')); return String.fromCharCode(0xE000 + slots.length - 1); });
  const cheio = (ate) => molde.replace(/[\uE000-\uE0FF]/g, (c) => (c.charCodeAt(0) - 0xE000 < ate ? slots[c.charCodeAt(0) - 0xE000][0] : c));
  area.innerHTML = pedido(t) + `<div class="bancada">${zonaCodigo(t, '<pre class="codigo"></pre>')}${ponte}${zonaPagina()}</div><div class="gaveta"></div>`;
  const pre = area.querySelector('pre'), gav = area.querySelector('.gaveta');
  const v = visor(area, t, ctx);
  let k = 0;
  const pinta = () => {
    pre.innerHTML = linhasHTML(cheio(k), t.lang).replace(/[\uE000-\uE0FF]/g, (c) => { const i = c.charCodeAt(0) - 0xE000; return `<span class="lacuna ${i === k ? 'agora' : ''}">${i === k ? '?' : ' '}</span>`; });
    pre.querySelector('.lacuna.agora')?.scrollIntoView({ block: innerWidth <= 760 || innerHeight <= 520 ? 'center' : 'nearest' });
    v.mostra(t.lang === 'js' ? (k === slots.length ? cheio(k) : '') : cheio(k).split('\n').filter((l) => !/[\uE000-\uE0FF]/.test(l)).join('\n'));
    if (k === slots.length) { gav.innerHTML = ''; tirarBalao(); ctx.foco(''); fim(); return; }
    gav.innerHTML = embaralhar(slots[k], t.instr + k + slots[k][0]).map(([o]) => `<button class="peca" data-v="${esc(o)}"><code>${esc(o)}</code></button>`).join('');
    gav.querySelectorAll('.peca').forEach((b) => { b.onclick = () => tentar(b); });
    if (t.mao && k === 0) setTimeout(() => { const b = [...gav.children].find((p) => p.dataset.v === slots[0][0]); if (b?.isConnected && k === 0) maoFantasma(b, pre.querySelector('.agora')); }, 500);
  };
  const tentar = (b) => {
    if (ctx.travado()) return;
    if (b.dataset.v === slots[k][0]) { som('encaixe'); tirarBalao(); k++; pinta(); return; }
    som('erro'); b.classList.remove('treme'); void b.offsetWidth; b.classList.add('treme');
    balao(pre.querySelector('.agora'), [].concat(t.dicas || t.dica || 'Olhe o que vem antes e depois do espaço.')[Math.min(k, [].concat(t.dicas || t.dica || '').length - 1)]);
  };
  async function fim() {
    if (t.clicar && v.viva) { await espera(700); for (let i = 0; i < t.clicar; i++) { await v.clicar(); await espera(450); } }
    ctx.acerto(t.ok);
  }
  ctx.botao('CONTINUAR', false); ctx.foco('gaveta');
  pinta();
}

/* ---------- 5. montar: pôr as linhas na ordem ---------- */
function telaMontar(area, t, ctx) {
  const N = t.linhas.length;
  const pecas = embaralhar([...t.linhas, ...(t.extras || [])], t.instr + t.linhas[0], false).map(([v], i) => ({ v, i }));
  const postas = Array(N).fill(null);
  area.innerHTML = pedido(t) + `<div class="bancada">${zonaCodigo(t, '<div class="codigo vagas"></div>')}${ponte}${zonaPagina()}</div><div class="gaveta"></div>`;
  const vagas = area.querySelector('.vagas'), gav = area.querySelector('.gaveta');
  const v = visor(area, t, ctx);
  /* peças iguais, como duas chaves }, valem em qualquer uma das posições delas */
  const linhaEm = (p, i) => (pecas[p].v.trim() === t.linhas[i].trim() ? t.linhas[i] : pecas[p].v);
  const recuo = (l) => Math.min(6, l.match(/^ */)[0].length);
  function pinta(errados = []) {
    vagas.innerHTML = postas.map((p, i) => `<div class="vaga ${p === null ? 'vazia' : ''} ${errados.includes(i) ? 'errada' : ''}" data-i="${i}">${p === null ? '&nbsp;' : `<button class="peca posta" data-p="${p}" style="margin-left:${recuo(linhaEm(p, i))}ch"><code>${realcar(pecas[p].v.trim(), t.lang)}</code></button>`}</div>`).join('');
    gav.innerHTML = pecas.map((p) => (postas.includes(p.i) ? '' : `<button class="peca" data-p="${p.i}"><code>${realcar(p.v.trim(), t.lang)}</code></button>`)).join('');
    if (innerWidth <= 760 || innerHeight <= 520) vagas.querySelector('.vazia')?.scrollIntoView({ block: 'center' });
    const cod = postas.map((p, i) => (p === null ? null : linhaEm(p, i))).filter((l) => l !== null).join('\n');
    if (t.lang !== 'js') v.mostra(cod);
    const cheia = postas.every((p) => p !== null);
    ctx.botao('VERIFICAR', cheia, verificar); ctx.foco(cheia ? 'botao' : 'gaveta');
  }
  const por = (p, i) => { const antes = postas.indexOf(p); if (antes >= 0) postas[antes] = null; if (i >= 0) { postas[i] = p; som('encaixe'); } else som('tique'); tirarBalao(); pinta(); };
  const alvoDe = (e) => { const c = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.classList?.contains('vaga')); return c ? +c.dataset.i : -1; };
  /* arrastar ou só tocar: os dois funcionam, no mouse e no dedo */
  area.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.peca'); if (!b || ctx.travado()) return;
    e.preventDefault();
    const p = +b.dataset.p, x0 = e.clientX, y0 = e.clientY; let copia = null;
    const mover = (m) => {
      if (!copia && Math.hypot(m.clientX - x0, m.clientY - y0) < 8) return;
      if (!copia) { tirarBalao(); document.body.classList.add('arrastando'); copia = b.cloneNode(true); copia.classList.add('voando'); document.body.append(copia); b.classList.add('saiu'); }
      copia.style.left = m.clientX + 'px'; copia.style.top = m.clientY + 'px';
      const alvo = alvoDe(m); vagas.querySelectorAll('.vaga').forEach((g, i) => g.classList.toggle('mira', i === alvo));
    };
    const soltar = (m) => {
      removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar);
      document.body.classList.remove('arrastando');
      if (copia) { copia.remove(); por(p, m.type === 'pointercancel' ? -1 : alvoDe(m)); }
      else if (postas.includes(p)) por(p, -1); else por(p, postas.indexOf(null));
    };
    addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  });
  /* teclado: ENTER ou ESPAÇO na peça focada */
  area.addEventListener('click', (e) => { const b = e.target.closest('.peca'); if (!b || e.detail || ctx.travado()) return; const p = +b.dataset.p; por(p, postas.includes(p) ? -1 : postas.indexOf(null)); });
  async function verificar() {
    const fora = t.linhas.map((l, i) => (pecas[postas[i]].v.trim() === l.trim() ? -1 : i)).filter((i) => i >= 0);
    if (fora.length) { pinta(fora); ctx.erro(t.erro, () => { fora.forEach((i) => { postas[i] = null; }); pinta(); }); return; }
    if (t.lang === 'js') { ctx.ocupado('TESTANDO…'); ctx.foco(''); await v.mostra(t.linhas.join('\n')); for (let i = 0; i < (t.clicar || 0); i++) { await espera(500); await v.clicar(); } }
    ctx.acerto(t.ok);
  }
  pinta();
  if (t.lang === 'js') v.mostra('');
  if (t.mao) setTimeout(() => { const b = [...gav.children].find((p) => pecas[+p.dataset.p].v === t.linhas[0]); if (b && !postas.some((p) => p !== null)) maoFantasma(b, vagas.firstElementChild); }, 500);
  ctx.dica('Toque ou arraste a peça');
}

/* ---------- 6. digitar: o aluno escreve de verdade ---------- */
const SIMBOLOS = { html: ['<', '>', '/', '"', '='], css: ['{', '}', ':', ';', '-', '.'], js: ['"', ';', '=', '+', '(', ')', '{', '}', '<', '>'] };
const plano = (s) => s.replace(/\s+/g, ' ').trim();
/* Diz o que falta no código (ou null). Usada também nos testes. */
export function conferir(t, codigo) {
  if (!codigo.trim()) return 'O código está vazio. Escreva a primeira linha.';
  if (t.lang === 'html') { const e = erroHTML(codigo); if (e) return e; }
  if (t.lang === 'css') { const { erro } = lerCSS(codigo); if (erro) return erro; }
  for (const [re, msg] of t.pede) if (!re.test(plano(codigo))) return msg;
  return null;
}
function telaDigitar(area, t, ctx) {
  const ini = (t.inicial || '').replace('‸', ''), cursor = (t.inicial || '').indexOf('‸');
  area.innerHTML = pedido(t) + `<div class="bancada ${t.meta ? 'com-meta' : ''}">${zonaCodigo(t, `<div class="escreve"><pre class="codigo" aria-hidden="true"></pre><textarea id="codigo-aluno" class="codigo" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Escreva o código aqui"></textarea></div>
    <div class="simbolos">${SIMBOLOS[t.lang].map((s) => `<button type="button" tabindex="-1">${esc(s)}</button>`).join('')}</div>`)}${ponte}<div class="pags">${t.meta ? zonaPagina('META: deixe igual', 'meta') : ''}${zonaPagina(t.meta ? 'PÁGINA: a sua' : undefined)}</div></div>`;
  const cx = area.querySelector('textarea'), pre = area.querySelector('pre');
  const v = visor(area, t, ctx);
  if (t.meta) { const m = criarPagina(area.querySelector('.meta .navegador'), { titulo: t.lang === 'html' ? '' : 'Pipoca' }); m.mostrar(compor(t, t.solucao)); }
  cx.value = ini;
  let rel = 0, erros = 0, pausa = 0;
  const pinta = () => { pre.innerHTML = linhasHTML(cx.value, t.lang, true); pre.scrollTop = cx.scrollTop; pre.scrollLeft = cx.scrollLeft; };
  const vivo = () => { clearTimeout(rel); if (t.lang !== 'js') rel = setTimeout(() => v.mostra(cx.value), 160); };
  cx.addEventListener('input', () => {
    pinta(); vivo(); tirarBalao();
    /* parou de escrever: o próximo toque é no botão que confere */
    ctx.foco(''); clearTimeout(pausa); pausa = setTimeout(() => ctx.foco('botao'), 1500);
  });
  cx.addEventListener('scroll', () => { pre.scrollTop = cx.scrollTop; pre.scrollLeft = cx.scrollLeft; });
  const inserir = (s) => { cx.focus(); cx.setRangeText(s, cx.selectionStart, cx.selectionEnd, 'end'); cx.dispatchEvent(new Event('input')); };
  cx.addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); inserir('  '); } });
  area.querySelectorAll('.simbolos button').forEach((b) => { b.addEventListener('pointerdown', (e) => e.preventDefault()); b.onclick = () => inserir(b.textContent); });
  pinta(); v.mostra(t.lang === 'js' ? '' : cx.value);
  if (matchMedia('(pointer: fine)').matches) { cx.focus(); }
  cx.setSelectionRange(cursor < 0 ? ini.length : cursor, cursor < 0 ? ini.length : cursor);
  /* mostra só as linhas que faltam, em cima da bancada, sem cobrir o código */
  const exemplo = () => {
    area.querySelector('.exemplo')?.remove();
    const tem = ini.split('\n').map((l) => l.trim()), faltam = t.solucao.split('\n').filter((l) => { const k = tem.indexOf(l.trim()); if (k >= 0) tem.splice(k, 1); return k < 0; });
    area.querySelector('.bancada').before(el(`<div class="exemplo"><b>Um jeito certo:</b><pre>${faltam.map((l) => realcar(l.trim(), t.lang)).join('\n')}</pre></div>`));
    area.querySelector('.exemplo').scrollIntoView({ block: 'nearest' }); cx.focus({ preventScroll: true });
  };
  const falha = (msg) => {
    erros++;
    clearTimeout(pausa); ctx.foco('editor'); ctx.erro(msg, () => { cx.focus(); });
    if (erros >= 2) ctx.socorro('VER UM EXEMPLO', exemplo);
  };
  const verificar = async () => {
    tirarBalao(); clearTimeout(pausa);
    const e = conferir(t, cx.value);
    if (t.lang !== 'js') { v.mostra(cx.value); if (e) falha(e); else ctx.acerto(t.ok); return; }
    ctx.ocupado('TESTANDO…'); ctx.foco('');
    const r = await v.mostra(cx.value);
    if (r.erro) return falha(erroJS(r.erro));
    if (e) return falha(e);
    let feitos = 0;
    for (const [n, sel, re, msg] of t.teste || []) {
      while (feitos < n) { await espera(380); const c = await v.clicar(); feitos++; if (c.erro) return falha(erroJS(c.erro)); }
      const lido = await v.ler(sel);
      if (!re.test(lido.texto)) return falha(msg);
    }
    ctx.acerto(t.ok);
  };
  ctx.botao(t.lang === 'js' ? 'TESTAR' : 'VERIFICAR', true, verificar);
  ctx.dica('Escreva no quadro escuro'); ctx.foco('editor');
}

/* ---------- 7. mexer: mudar um valor e ver a página mudar ---------- */
function telaMexer(area, t, ctx) {
  const c = t.controle; let val = c.ini, vezes = 0, feito = false;
  area.innerHTML = pedido(t) + `<div class="bancada">${zonaCodigo(t, '<pre class="codigo"></pre>')}${ponte}${zonaPagina()}</div>
    <div class="controle"><b>Mexa aqui</b>${c.tipo === 'slider' ? `<input type="range" min="${c.min}" max="${c.max}" step="${c.passo || 1}" value="${c.ini}" aria-label="${esc(c.nome)}"><output></output>`
      : c.ops.map((o) => `<button class="peca ${c.tipo === 'cores' ? 'cor' : ''}" data-v="${esc(o)}">${c.tipo === 'cores' ? `<i style="background:${o}"></i>` : ''}<code>${esc(o)}</code></button>`).join('')}</div>`;
  const pre = area.querySelector('pre');
  const serve = () => (t.alvo ? t.alvo(val) : vezes >= 2);
  /* no JavaScript, só vale depois de tocar no botão da página */
  const v = visor(area, t, ctx, { aoClicar: (m) => { if (m.botao && serve() && !feito) { feito = true; tirarBalao(); ctx.foco(''); v.luz(null); setTimeout(() => ctx.acerto(t.ok), 900); } } });
  const codigo = () => t.codigo.replaceAll('{{v}}', val);
  const pinta = () => {
    pre.innerHTML = linhasHTML(t.codigo.replaceAll('{{v}}', '\uE000'), t.lang).replaceAll('\uE000', `<mark>${esc(String(val))}</mark>`);
    v.mostra(codigo());
    const o = area.querySelector('output'); if (o) o.textContent = val + (c.un || '');
    area.querySelectorAll('.controle .peca').forEach((b) => b.classList.toggle('sel', b.dataset.v === String(val)));
  };
  const confere = () => { if (feito) return; if (v.viva) { v.luz(serve() ? 'button' : null); ctx.foco(serve() ? 'pagina' : 'controle'); } if (!serve()) return; if (v.viva) { balao(area.querySelector('.z-pagina .nav-topo'), 'Agora toque no botão da página.', true); return; } feito = true; ctx.acerto(t.ok); };
  const r = area.querySelector('input');
  if (r) { r.addEventListener('input', () => { val = +r.value; tirarBalao(); som('tique'); pinta(); }); r.addEventListener('change', () => { vezes++; confere(); }); }
  area.querySelectorAll('.controle .peca').forEach((b) => { b.onclick = () => { if (b.dataset.v !== String(val)) vezes++; val = b.dataset.v; som('clique'); tirarBalao(); pinta(); confere(); }; });
  pinta(); ctx.botao('CONTINUAR', false); ctx.foco('controle');
  setTimeout(() => { const a = area.querySelector('.controle input, .controle .peca:not(.sel)'); if (a && !vezes) maoFantasma(a); }, 700);
}

/* ---------- 8. apontar: tocar na parte da página feita por uma linha ---------- */
function telaApontar(area, t, ctx) {
  area.innerHTML = pedido(t) + `<div class="bancada">${zonaCodigo(t, `<pre class="codigo">${linhasHTML(t.codigo, t.lang)}</pre>`)}${ponte}${zonaPagina()}</div>`;
  area.querySelectorAll('.linha').forEach((l, i) => l.classList.add(t.linha.includes(i) ? 'foco' : 'fraca'));
  let feito = false;
  const v = visor(area, t, ctx, { aoTocar: (e) => {
    if (feito || ctx.travado()) return true;
    if (e.closest?.(t.alvo)) { feito = true; v.acender(t.alvo); ctx.acerto(t.ok); } else if (e !== v.doc().body && e !== v.doc().documentElement) ctx.erro(t.erro);
    return true;
  } });
  v.mostra(t.codigo); ctx.botao('CONTINUAR', false); ctx.dica('Toque direto na página'); ctx.foco('pagina');
}

/* ---------- 9. linha: tocar na linha certa (ou na linha com erro) ---------- */
function telaLinha(area, t, ctx) {
  area.innerHTML = pedido(t) + `<div class="bancada">${zonaCodigo(t, `<div class="codigo tocavel">${linhasHTML(t.codigo, t.lang)}</div>`)}${ponte}${zonaPagina()}</div>`;
  const v = visor(area, t, ctx);
  v.mostra(t.codigo);
  if (t.destaque && v.pronto) v.pronto().then(() => setTimeout(() => v.acender(t.destaque, t.qual || 0), 80));
  const caixa = area.querySelector('.tocavel'); let feito = false;
  const ligar = () => caixa.querySelectorAll('.linha').forEach((l, i) => {
    l.tabIndex = 0; l.setAttribute('role', 'button');
    const tocar = async () => {
      if (feito || ctx.travado() || !l.textContent.trim()) return;
      if (i !== t.certa) { l.classList.add('errada'); ctx.erro(t.erro, () => l.classList.remove('errada')); return; }
      feito = true; ctx.foco(''); l.classList.add('certa'); som('encaixe');
      if (t.conserto) { await espera(350); caixa.innerHTML = linhasHTML(t.conserto, t.lang); caixa.children[t.depois ?? t.certa]?.classList.add('certa'); await v.mostra(t.conserto); if (t.clicar && v.viva) { await espera(300); await v.clicar(); } }
      ctx.acerto(t.ok);
    };
    l.onclick = tocar; l.onkeydown = (e) => { if (e.key === ' ') { e.preventDefault(); tocar(); } };
  });
  ligar(); ctx.botao('CONTINUAR', false); ctx.dica('Toque em uma linha do código'); ctx.foco('linhas');
}

/* ---------- 10. usar: brincar com a página pronta ---------- */
function telaUsar(area, t, ctx) {
  area.innerHTML = pedido(t) + `<div class="bancada">${zonaCodigo(t, `<pre class="codigo">${linhasHTML(t.codigo, t.lang)}</pre>`)}${ponte}${zonaPagina()}</div>`;
  let n = 0, feito = false;
  const fim = () => { if (!feito) { feito = true; ctx.foco(''); v.luz(null); setTimeout(() => ctx.acerto(t.ok), v.viva ? 900 : 300); } };
  const conta = area.querySelector('.z-pagina');
  const passo = () => { n++; som('clique'); conta.dataset.falta = Math.max(0, t.vezes - n); if (n >= t.vezes) fim(); };
  const v = visor(area, t, ctx, { aoClicar: (m) => { if (m.botao) passo(); }, aoNavegar: () => passo(), aoTocar: (e) => { if (t.botao && e.closest?.('button')) passo(); return false; } });
  v.mostra(t.codigo); ctx.botao('CONTINUAR', false); ctx.dica('Use a página como um visitante');
  ctx.foco('pagina'); v.luz(v.viva || t.botao ? 'button' : 'a');
}

export const TELAS = { cena: telaCena, conceito: telaConceito, escolha: telaEscolha, lacuna: telaLacuna, montar: telaMontar, digitar: telaDigitar, mexer: telaMexer, apontar: telaApontar, linha: telaLinha, usar: telaUsar };
