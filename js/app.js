/* app.js — home, mapa do módulo e jogador de fases.
 * Rotas: #inicio · #modulo-html · #fase-html1-0 */
import { MODULOS, UNIDADES, NOMES_FASES, EM_BREVE } from './conteudo/modulos.js';
import { ETAPAS } from './conteudo/paginas.js';
import { GLOSSARIO } from './conteudo/glossario.js';
import { TELAS, md, balao, tirarBalao } from './telas.js';
import { criarPagina } from './pagina.js';
import { cachorro, cena, ICONES } from './arte.js';
import { ler, gravar } from './memoria.js';
import { som, somLigado, alternarSom } from './som.js';

const app = document.getElementById('app');
const XP_FASE = 20;
const prog = ler('progresso', { feitas: {}, xp: 0 });
let professor = ler('professor', false);
/* ajuda ao aluno: uma escolha por trilha, ligada até alguém desligar */
const ajudaLigada = (m) => ler('ajuda-' + m.id, true);

const feita = (u, i) => !!prog.feitas[u + '-' + i];
const feitasDe = (us) => us.reduce((n, u) => n + u.fases.filter((_, i) => feita(u.id, i)).length, 0);
const fasesDe = (us) => us.reduce((n, u) => n + u.fases.length, 0);
const unidadeFeita = (u) => u.fases.every((_, i) => feita(u.id, i));
function liberada(u, i) {
  if (professor) return true;
  const irmas = MODULOS.find((m) => m.unidades.some((x) => x.id === u.id)).unidades;
  const k = irmas.findIndex((x) => x.id === u.id);
  return (k === 0 || unidadeFeita(irmas[k - 1])) && (i === 0 || feita(u.id, i - 1));
}
const proximaDe = (us) => { for (const u of us) { const i = u.fases.findIndex((_, k) => !feita(u.id, k)); if (i >= 0) return { u, i }; } return null; };

const topo = (volta = '') => `<header class="topo ${volta ? 'com-ajuda' : ''}"><a class="logo" href="#inicio"><span class="logo-cao">${cachorro({ humor: 'feliz' }, '-105 -262 210 160')}</span>FullStack <em>EDU</em></a>${volta}
  <span class="xp" title="Pontos de experiência">${ICONES.raio}<b>${prog.xp}</b> XP</span><button class="so-icone botao-som" aria-label="Ligar ou desligar o som">${somLigado() ? ICONES.som : ICONES.mudo}</button></header>`;
function ligarSom() { app.querySelector('.botao-som').onclick = (e) => { e.currentTarget.innerHTML = alternarSom() ? ICONES.som : ICONES.mudo; }; }

const botaoAssistencia = (m) => { const on = ajudaLigada(m); return `<button class="assistencia" aria-pressed="${on}" aria-label="Assistência nesta trilha">${ICONES.lampada}<span>Assistência</span><i></i></button>`; };
function ligarAssistencia(m) {
  const b = app.querySelector('.assistencia');
  b.onclick = () => {
    const on = !ajudaLigada(m); gravar('ajuda-' + m.id, on); b.setAttribute('aria-pressed', on); som('clique');
    atual?.mudouAjuda?.();
    const f = balao(b, on ? `Assistência ligada na trilha de ${m.nome}.` : `Assistência desligada na trilha de ${m.nome}. Agora é com você!`);
    setTimeout(() => f.remove(), 2600);
  };
}

/* ---------- desenho de cada módulo: a mesma página, montada, vestida e viva ---------- */
const CAPA = { html: () => cena('paginas', { foco: '60 60 350 480' }), css: () => cena('paginas', { css: 1, foco: '500 60 352 480' }), js: () => cena('campainha', { toca: 1 }) };

function home() {
  const prox = proximaDe(UNIDADES), total = fasesDe(UNIDADES), n = feitasDe(UNIDADES);
  app.innerHTML = topo() + `<main class="home">
    <section class="heroi"><div class="heroi-texto"><h1>Crie sua primeira página da internet</h1>
      <p>Ajude o Pipoca a ganhar um site e uma família.</p>
      ${prox ? `<a class="principal grande" href="#fase-${prox.u.id}-${prox.i}">${n ? 'Continuar' : 'Começar'}: ${prox.u.nome}</a>` : '<p><b>Trilha completa! Parabéns!</b></p>'}
      <div class="progresso"><span style="width:${(n / total) * 100}%"></span></div><small>${n} de ${total} fases</small></div>
      <div class="heroi-arte" aria-hidden="true"><div class="heroi-pagina"><div class="navegador"></div></div>${cachorro({ humor: 'feliz' })}</div></section>
    <h2>Módulos</h2>
    <div class="modulos">${MODULOS.map((m, k) => { const f = feitasDe(m.unidades), t = fasesDe(m.unidades); return `<a class="modulo" href="#modulo-${m.id}" style="--cor:${m.cor};--claro:${m.claro}">
      <span class="modulo-arte">${CAPA[m.id]()}</span><span class="modulo-info"><small>Módulo ${k + 1}</small><b>${m.nome} <i>${m.verbo}</i></b><span>${m.texto}</span>
      <span class="progresso"><span style="width:${(f / t) * 100}%"></span></span><small>${f} de ${t} fases</small></span></a>`; }).join('')}</div>
    <h2>Depois desta trilha</h2>
    <div class="breves">${EM_BREVE.map((b) => `<div class="breve"><span>${ICONES.cadeado}</span><div><b>${b.nome}</b><small>${b.texto}</small></div><em>Em breve</em></div>`).join('')}</div>
    <footer class="pe"><label class="professor"><input type="checkbox" id="professor" ${professor ? 'checked' : ''}> Modo professor: liberar todas as fases</label></footer></main>`;
  ligarSom();
  criarPagina(app.querySelector('.heroi-pagina .navegador'), { titulo: 'Pipoca' }).mostrar({ html: '<h1>Pipoca</h1><img src="pipoca.png"><p>Procuro uma família!</p><button>Quero adotar</button>', css: 'body{font-family:Verdana;text-align:center;background:#fff3d6}h1{color:tomato;margin:0 0 8px}img{border-radius:18px;height:min(34vw,150px)}p{margin:8px}button{background:teal;color:#fff;border:0;border-radius:18px;padding:9px 20px}' });
  app.querySelector('#professor').onchange = (e) => { professor = e.target.checked; gravar('professor', professor); som('clique'); };
}

const ICONE_FASE = [ICONES.olho, ICONES.mao, ICONES.varie, ICONES.forca, ICONES.trofeu];
function modulo(m) {
  const prontas = m.unidades.filter(unidadeFeita).length, prox = proximaDe(m.unidades);
  app.innerHTML = topo(botaoAssistencia(m)) + `<main class="mapa" style="--cor:${m.cor};--claro:${m.claro}"><div class="trilha">
    <a class="voltar" href="#inicio">${ICONES.esq} Módulos</a><h1>${m.nome} <i>${m.verbo}</i></h1>
    ${m.unidades.map((u, k) => { const aberta = liberada(u, 0); return `<section class="unidade ${aberta ? '' : 'fechada'}"><header><div><small>Unidade ${k + 1}</small><h2>${u.nome}</h2><span>${aberta ? u.sub : 'Termine a unidade anterior para abrir'}</span></div>${unidadeFeita(u) ? `<span class="medalha">${ICONES.trofeu}</span>` : aberta ? '' : ICONES.cadeado}</header>
      <ol class="nos">${u.fases.map((f, i) => { const ok = feita(u.id, i), lib = liberada(u, i), at = prox?.u.id === u.id && prox.i === i; return `<li><${lib ? `a href="#fase-${u.id}-${i}"` : 'span aria-disabled="true"'} class="no ${ok ? 'feito' : ''} ${lib ? '' : 'trancado'} ${at ? 'atual' : ''}" aria-label="${NOMES_FASES[i]}">${ok ? ICONES.estrela : lib ? ICONE_FASE[i] : ICONES.cadeado}</${lib ? 'a' : 'span'}><b>${NOMES_FASES[i]}</b></li>`; }).join('')}</ol></section>`; }).join('')}</div>
    <aside class="sua"><h2>Sua página até aqui</h2><div class="navegador"></div><p>${prontas === 4 ? 'Página pronta!' : `Termine a unidade <b>${m.unidades[prontas].nome}</b> para ela crescer.`}</p></aside></main>`;
  ligarSom(); ligarAssistencia(m);
  criarPagina(app.querySelector('.sua .navegador'), { titulo: m.id === 'html' && prontas < 4 ? '' : 'Pipoca' }).mostrar(ETAPAS[m.id][prontas]);
  const at = app.querySelector('.no.atual');
  if (at && prox.u.id !== m.unidades[0].id) requestAnimationFrame(() => at.closest('.unidade').scrollIntoView({ block: 'center' })); else scrollTo(0, 0);
}

/* ---------- jogador de fase ---------- */
let atual = null; /* contexto da tela aberta; telas antigas perdem a vez */
function sairDaTela() { atual?.saidas.forEach((f) => f()); atual = null; tirarBalao(); }

const confete = () => `<div class="confete" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 9) * 0.13}s;--g:${i % 5}"></i>`).join('')}</div>`;
const MEDALHA = '<g transform="translate(0 -92)"><circle r="26" fill="#ffc53d" stroke="#c98a00" stroke-width="5"/><path d="M0-14l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fff"/></g>';

function fase(u, idx) {
  const f = u.fases[idx], m = MODULOS.find((x) => x.id === u.modulo);
  app.innerHTML = `<div class="jogo" style="--cor:${m.cor}"><header class="jogo-topo"><a class="so-icone" href="#modulo-${m.id}" aria-label="Sair da fase">${ICONES.fechar}</a>
    <div class="progresso" role="progressbar" aria-label="Progresso da fase"><span></span></div><span class="onde">${m.nome} · ${u.nome} · <b>${NOMES_FASES[idx]}</b></span>${botaoAssistencia(m)}
    <button class="so-icone botao-ajuda" aria-label="O que é isso?">${ICONES.ajuda}</button><button class="so-icone botao-som" aria-label="Ligar ou desligar o som">${somLigado() ? ICONES.som : ICONES.mudo}</button></header>
    <main class="area"></main><footer class="rodape"><div><span class="dica-tecla"></span><div class="retorno" role="status"><span class="retorno-ic"></span><div><b></b><p></p></div></div><button class="socorro" hidden></button><button class="principal"></button></div></footer></div>`;
  ligarSom(); ligarAssistencia(m);
  const rod = app.querySelector('.rodape'), bot = rod.querySelector('.principal'), soc = rod.querySelector('.socorro');
  const barra = app.querySelector('.jogo-topo .progresso span');
  bot.onclick = () => { if (!bot.disabled) bot.acao?.(); };
  app.querySelector('.botao-ajuda').onclick = explicarTela;

  function novoContexto(proxima) {
    let estado = '', rotulo = '', ligado = false, acao = null, foco = '';
    const vale = () => ctx === atual && rod.isConnected;
    const poe = (txt, on, fn) => { bot.textContent = txt; bot.disabled = !on; bot.acao = fn; };
    /* depois de um acerto ou erro, o próximo toque é sempre no botão do rodapé */
    const destacar = () => { app.querySelector('.area').dataset.foco = estado ? 'botao' : foco; };
    const retorno = (cls, ic, tit, txt) => {
      tirarBalao(); som(cls === 'certo' ? 'acerto' : 'erro'); estado = cls; rod.className = 'rodape ' + cls; soc.hidden = true;
      rod.querySelector('.retorno-ic').innerHTML = ic; rod.querySelector('.retorno b').textContent = tit; rod.querySelector('.retorno p').innerHTML = md(txt); destacar();
    };
    const limpar = () => { estado = ''; rod.className = 'rodape'; soc.hidden = true; poe(rotulo, ligado, acao); destacar(); };
    const ctx = {
      ajuda: () => ajudaLigada(m), mudouAjuda: null,
      saidas: [], setas: null, teclaNumero: null, proxima,
      aoSair: (fn) => ctx.saidas.push(fn),
      travado: () => estado !== '',
      /* ação normal da tela: volta sozinha depois de um erro */
      botao(txt, on, fn) { if (!vale()) return; rotulo = txt; ligado = on; acao = fn; if (!estado) poe(txt, on, fn); },
      /* onde agir agora. Um lugar só (botao, controle, editor, pagina): ele pulsa.
       * Com a ajuda ligada, `certa` acende o elemento .ajuda-aqui, que é a resposta.
       * Várias opções (opcoes, gaveta, linhas): o enunciado pisca e as opções ficam quietas. O brilho está no app.css */
      foco(nome) { if (!vale()) return; foco = nome; destacar(); },
      ocupado(txt) { if (vale()) poe(txt, false); },
      dica(txt) { rod.querySelector('.dica-tecla').textContent = txt; },
      acerto(txt) { if (!vale()) return; retorno('certo', ICONES.certo, 'Mandou bem!', txt); poe('CONTINUAR', true, proxima); bot.focus({ preventScroll: true }); },
      erro(txt, depois) { if (!vale()) return; retorno('errado', ICONES.varie, 'Quase!', txt); poe('TENTAR DE NOVO', true, () => { limpar(); depois?.(); }); },
      socorro(txt, fn) { if (!vale()) return; soc.textContent = txt; soc.hidden = !txt; soc.onclick = () => { limpar(); fn(); }; },
    };
    atual = ctx; estado = ''; rod.className = 'rodape'; soc.hidden = true; ctx.dica('');
    return ctx;
  }
  function areaNova(cls) { const n = document.createElement('main'); n.className = 'area ' + cls; app.querySelector('.area').replaceWith(n); return n; }
  function mostrar(t) {
    sairDaTela();
    barra.style.width = (t / f.telas.length) * 100 + '%';
    if (t >= f.telas.length) return fim();
    const tela = f.telas[t], area = areaNova('t-' + tela.tipo);
    area.dataset.t = t;
    TELAS[tela.tipo](area, tela, novoContexto(() => mostrar(t + 1)));
  }
  function fim() {
    const nova = !feita(u.id, idx), ultima = idx === u.fases.length - 1;
    if (nova) { prog.feitas[u.id + '-' + idx] = 1; prog.xp += XP_FASE; gravar('progresso', prog); }
    som('fim');
    const seg = ultima ? { u: UNIDADES[UNIDADES.findIndex((x) => x.id === u.id) + 1], i: 0 } : { u, i: idx + 1 };
    const segue = seg.u?.modulo === u.modulo;
    areaNova('t-fim').innerHTML = `<div class="fim">${confete()}${cachorro({ humor: 'feliz', extra: ultima ? MEDALHA : '' })}<h1>${ultima ? 'Unidade completa!' : 'Fase completa!'}</h1><p>${f.ganho}.</p><span class="ganhou">${ICONES.raio} ${nova ? '+' + XP_FASE + ' XP' : 'Fase revisada'}</span></div>`;
    const cf = novoContexto(); cf.foco('botao');
    cf.botao(segue ? 'PRÓXIMA FASE' : 'VER A TRILHA', true, () => { location.hash = segue ? `#fase-${seg.u.id}-${seg.i}` : `#modulo-${m.id}`; });
  }
  mostrar(0);
}

/* "O que é isso?": explica as partes da tela, uma de cada vez */
function explicarTela() {
  const partes = [['.z-codigo', 'Aqui fica o código: as instruções da página.'], ['.z-pagina:not(.meta)', 'Aqui o navegador mostra o que o código faz.'], ['.gaveta .peca', 'Estas são as peças de código. Toque em uma para usar.'], ['.caixas', 'Aqui você vê o valor guardado em cada variável.'], ['.simbolos', 'Teclas difíceis de achar? Toque aqui para escrever.'], ['.opcoes', 'Escolha uma resposta.'], ['.controle', 'Mude o valor e veja o que acontece.'], ['.assistencia', 'Luz acesa: eu mostro o caminho quando você travar. Toque para ligar ou desligar.'], ['.principal', 'Este botão confere ou continua.']]
    .map(([s, x]) => [document.querySelector('.jogo ' + s), x]).filter(([e]) => e && e.offsetParent);
  let i = 0;
  const passo = () => { document.querySelectorAll('.aceso').forEach((e) => e.classList.remove('aceso')); if (i >= partes.length) { tirarBalao(); return; } const [e, x] = partes[i++]; e.scrollIntoView({ block: 'nearest' }); e.classList.add('aceso'); const b = balao(e, x); b.classList.add('toca'); b.insertAdjacentHTML('beforeend', `<button type="button">${i === partes.length ? 'Entendi' : 'Próximo'}</button>`); const bt = b.querySelector('button'); bt.onclick = passo; bt.focus({ preventScroll: true }); };
  passo();
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('.termo');
  if (t) { e.preventDefault(); e.stopPropagation(); const b = balao(t, `**${t.textContent}**: ${GLOSSARIO[t.dataset.termo]}`); setTimeout(() => document.addEventListener('pointerdown', () => b.remove(), { once: true }), 0); }
}, true);
document.addEventListener('keydown', (e) => {
  if (!app.querySelector('.jogo') || e.ctrlKey || e.metaKey || e.altKey) return;
  const campo = e.target.matches('textarea,input');
  if (e.key === 'Enter' && !campo && !e.target.matches('button,a')) { e.preventDefault(); app.querySelector('.principal').click(); }
  else if (!campo && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) atual?.setas?.(e.key === 'ArrowRight' ? 1 : -1);
  else if (!campo && /^[1-4]$/.test(e.key)) atual?.teclaNumero?.(+e.key);
});

function rota() {
  sairDaTela();
  document.querySelectorAll('.aceso').forEach((e) => e.classList.remove('aceso'));
  const h = location.hash.slice(1);
  let r;
  if ((r = h.match(/^modulo-(\w+)$/))) { const m = MODULOS.find((x) => x.id === r[1]); if (m) return modulo(m); }
  if ((r = h.match(/^fase-(\w+)-(\d)$/))) { const u = UNIDADES.find((x) => x.id === r[1]); if (u?.fases[r[2]]) return liberada(u, +r[2]) ? fase(u, +r[2]) : modulo(MODULOS.find((x) => x.id === u.modulo)); }
  home(); scrollTo(0, 0);
}
addEventListener('hashchange', rota);
addEventListener('resize', tirarBalao);
rota();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
