/* pagina.js — a "tela do navegador": mostra de verdade o código do aluno.
 * HTML e CSS: iframe com scripts barrados pela regra SEM_SCRIPT, atualizado sem piscar.
 * JS: iframe isolado (sandbox só com scripts), que conversa por mensagens. */
import { PIPOCA_URI, BOLA_URI } from './arte.js';
import { instrumentar } from './analise.js';

const FOTOS = { 'pipoca.png': PIPOCA_URI, 'bola.png': BOLA_URI };
const trocarFotos = (html) => html.replace(/src="([^"]*)"/g, (_, s) => `src="${FOTOS[s.trim()] || 'data:,'}" data-src="${s.replace(/"/g, '')}"`);
/* Aparência inicial igual à do navegador. Só a folga e o tamanho da foto são fixos, para caber na tela. */
const BASE = `html{font-size:clamp(17px,3.3vw,25px)}body{margin:14px 18px;overflow-wrap:break-word}img{height:clamp(110px,30vw,210px);max-width:100%}button{font-size:1.15em;cursor:pointer}
.__luz{outline:4px dashed #ffb300;outline-offset:3px}.__aqui{outline:4px solid #ff8a00;animation:__aqui 1.3s ease-out infinite}@keyframes __aqui{0%{outline-offset:0;outline-color:#ff8a00}80%,100%{outline-offset:10px;outline-color:#ff8a0000}}@media(prefers-reduced-motion:reduce){.__aqui{animation:none}}`;
/* página viva em tela baixa (celular): tudo encolhe para a fala e o botão aparecerem juntos */
const BAIXA = `@media(max-height:330px){body{margin:6px 10px!important}h1{font-size:24px!important;margin:2px 0!important}img{height:30vh!important;border-width:3px!important}#fala{font-size:20px!important;margin:3px 0!important}button{padding:7px 18px!important}}@media(max-height:150px){img{display:none}}`;
const BASE_MINI = BASE.replace('clamp(17px,3.3vw,25px)', 'clamp(9px,8vw,16px)').replace('clamp(110px,30vw,210px)', '40vw').replace('14px 18px', '8px 10px');

/* O Safari ignora toques em iframe sem `allow-scripts`, até os ouvidos daqui de fora (WebKit 218086).
 * Por isso o iframe permite scripts, e esta regra proíbe qualquer script que venha no código do aluno. */
const SEM_SCRIPT = `<meta http-equiv="Content-Security-Policy" content="script-src 'none'">`;
/* No iPhone, só vira clique o toque em algo com cara de clicável. */
const TOCAVEL = 'body *{cursor:pointer}';

/* traz o alvo para dentro da telinha, sem rolar o resto do jogo */
const aoCentro = (e) => { const d = e?.ownerDocument.documentElement; if (!d) return; const q = e.getBoundingClientRect(); if (q.bottom + 12 > d.clientHeight) d.scrollTop += q.bottom + 12 - d.clientHeight; };

function moldura(alvo, { mini }) {
  alvo.innerHTML = mini ? '<div class="nav-tela"></div>'
    : `<div class="nav-topo"><span class="nav-aba"></span></div><div class="nav-barra"><i></i><span class="nav-url">pipoca.com.br</span></div><div class="nav-tela"></div>`;
  return alvo.querySelector('.nav-tela');
}

/* Página de HTML + CSS. */
export function criarPagina(alvo, op = {}) {
  const tela = moldura(alvo, op), aba = alvo.querySelector('.nav-aba'), url = alvo.querySelector('.nav-url');
  const quadro = document.createElement('iframe');
  quadro.title = 'Página do aluno'; quadro.setAttribute('sandbox', 'allow-same-origin allow-scripts');
  if (op.mini) quadro.tabIndex = -1;
  let pend = null, pronto = false, atual = null, aqui = null;
  const doc = () => quadro.contentDocument;
  quadro.srcdoc = `<!doctype html><html lang="pt-BR"><head>${SEM_SCRIPT}<style>${op.mini ? BASE_MINI : BASE}${op.aoTocar ? TOCAVEL : ''}</style><style id="css"></style></head><body></body></html>`;
  quadro.addEventListener('load', () => {
    pronto = true;
    doc().addEventListener('click', (e) => {
      const a = e.target.closest('a'); if (a) e.preventDefault();
      if (op.aoTocar && op.aoTocar(e.target) !== false) return;
      if (a) navegar(a);
    });
    if (pend) mostrar(pend);
    brilhar();
  });
  tela.append(quadro);
  function navegar(a) {
    const para = a.getAttribute('href') || '';
    const outra = op.paginas?.[para];
    if (url) url.textContent = 'pipoca.com.br/' + para;
    const antes = atual;
    doc().body.innerHTML = (outra ? trocarFotos(outra) : `<h2>Página não encontrada</h2><p>Não existe ${para ? 'o arquivo ' + para.replace(/[<>&]/g, '') : 'endereço nesse link'}.</p>`) + '<p><a href="#">Voltar</a></p>';
    doc().body.querySelector('p:last-child a').addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); mostrar(antes); });
    op.aoNavegar?.(para, !!outra);
  }
  /* faz pulsar o lugar que o aluno deve tocar */
  const brilhar = () => { if (pronto) doc().querySelectorAll('body *').forEach((e) => e.classList.toggle('__aqui', !!aqui && e.matches(aqui))); if (aqui) aoCentro(doc().querySelector(aqui)); };
  function mostrar(pag) {
    atual = pag;
    if (!pronto) { pend = pag; return; }
    const lido = new DOMParser().parseFromString(trocarFotos(pag.html || ''), 'text/html');
    lido.querySelectorAll('script,iframe,meta[http-equiv]').forEach((e) => e.remove());
    lido.querySelectorAll('*').forEach((e) => [...e.attributes].forEach((x) => { if (/^on/i.test(x.name)) e.removeAttribute(x.name); }));
    const d = doc();
    if (aba) { const nome = lido.title || op.titulo; aba.textContent = nome || 'Sem título'; aba.classList.toggle('vazia', !nome); }
    if (url) url.textContent = 'pipoca.com.br';
    d.body.innerHTML = lido.body.innerHTML;
    d.getElementById('css').textContent = pag.css || '';
    if (aqui) brilhar();
  }
  return {
    mostrar, el: quadro, doc,
    luz(sel) { aqui = sel; brilhar(); },
    acender(sel, i = 0) { const e = pronto && doc().querySelectorAll(sel)[i]; doc()?.querySelectorAll('.__luz').forEach((x) => x.classList.remove('__luz')); if (e) { e.classList.add('__luz'); e.scrollIntoView({ block: 'nearest' }); } return !!e; },
    pronto: () => new Promise((ok) => { const v = () => (pronto ? ok() : setTimeout(v, 20)); v(); }),
  };
}

const PONTE = (vars) => `
var __n=0;function __v(){if(++__n>3000){__n=0;throw new Error('repeticao sem fim')}}
var __fila=[];function __l(n){__fila.push(n)}
function __manda(m){parent.postMessage(Object.assign({webedu:__ID},m),'*')}
function __estado(){var v={};${vars.map((v) => `try{v[${JSON.stringify(v)}]=${v}}catch(e){}`).join('')}return v}
window.onerror=function(m){__manda({tipo:'erro',msg:String(m)});return true};
document.addEventListener('click',function(e){var a=e.target.closest('a');if(a)e.preventDefault();__n=0;__fila=[];setTimeout(function(){
  __manda({tipo:'clique',botao:!!e.target.closest('button'),linhas:__fila,vars:__estado()})},0)});
window.addEventListener('message',function(e){var p=e.data;if(!p||p.webedu!==__ID)return;
  if(p.tipo==='clicar'){__n=0;var b=document.querySelectorAll(p.sel)[0];if(b)b.click();}
  if(p.tipo==='luz')document.querySelectorAll('body *').forEach(function(e){e.classList.toggle('__aqui',!!p.sel&&e.matches(p.sel))}),p.sel&&(function(){var e=document.querySelector(p.sel),d=document.documentElement;if(e){var q=e.getBoundingClientRect();if(q.bottom+12>d.clientHeight)d.scrollTop+=q.bottom+12-d.clientHeight}})();
  if(p.tipo==='ler'){var r=document.querySelector(p.sel);__manda({tipo:'lido',achou:!!r,texto:r?r.textContent:'',botao:!!document.querySelector('button')})}});`;

let serie = 0;
/* Página com JavaScript: recarrega a cada execução. */
export function criarPaginaViva(alvo, op = {}) {
  const tela = moldura(alvo, op), aba = alvo.querySelector('.nav-aba');
  let quadro = null, id = '', aqui = null;
  const ouvir = (e) => {
    const m = e.data;
    if (!quadro || e.source !== quadro.contentWindow || !m || m.webedu !== id) return;
    esperando[m.tipo]?.(m); op['ao_' + m.tipo]?.(m);
  };
  const esperando = {};
  window.addEventListener('message', ouvir);
  function rodar(pag) {
    id = 'p' + (++serie);
    const nova = document.createElement('iframe');
    nova.title = 'Página do aluno'; nova.setAttribute('sandbox', 'allow-scripts');
    const vars = pag.vars || [];
    const js = instrumentar(pag.js || '').replace(/<\/script/gi, '<\\/script');
    nova.srcdoc = `<!doctype html><html lang="pt-BR"><head><style>${op.mini ? BASE_MINI : BASE}</style><style>${(pag.css || '').replace(/<\//g, '')}</style><style>${BAIXA}</style></head><body>${trocarFotos(pag.html || '')}
<script>var __ID=${JSON.stringify(id)};${PONTE(vars)}<\/script><script>${js}
<\/script><script>__manda({tipo:'pronto',linhas:__fila,vars:__estado()})<\/script></body></html>`;
    if (aba) aba.textContent = 'Pipoca';
    quadro?.remove(); quadro = nova; tela.append(nova);
    return new Promise((ok) => { let erro = null; esperando.erro = (m) => { erro ??= m.msg; }; esperando.pronto = (m) => { if (aqui) manda({ tipo: 'luz', sel: aqui }); ok({ ...m, erro }); }; setTimeout(() => ok({ erro, vars: {} }), 3000); });
  }
  const manda = (m) => quadro.contentWindow.postMessage({ webedu: id, ...m }, '*');
  return {
    rodar, get el() { return quadro; },
    luz(sel) { aqui = sel; if (quadro) manda({ tipo: 'luz', sel }); },
    clicar(sel = 'button') { return new Promise((ok) => { let erro = null; esperando.erro = (m) => { erro ??= m.msg; }; esperando.clique = (m) => ok({ ...m, erro }); manda({ tipo: 'clicar', sel }); setTimeout(() => ok({ erro, vars: {} }), 800); }); },
    ler(sel) { return new Promise((ok) => { esperando.lido = ok; manda({ tipo: 'ler', sel }); setTimeout(() => ok({ achou: false, texto: '' }), 800); }); },
    fim() { window.removeEventListener('message', ouvir); quadro?.remove(); },
  };
}
