/* Jogador no motor do Safari (WebKitGTK), para o que só falha em iPhone e iPad.
 * Joga todas as telas até o acerto, com cliques reais do navegador.
 * Linux: apt install webkit2gtk-driver xvfb
 * Uso: xvfb-run -a node tests/safari.mjs [url] [html|css|js|html1…] [porta] */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
globalThis.matchMedia = () => ({ matches: false });
const { MODULOS } = await import('../js/conteudo/modulos.js');
const { lerVaos, separarVaos } = await import('../js/telas.js');
const [URL_ = 'http://localhost:8110/', SO = '', PORTA = '4455', PASTA = ''] = process.argv.slice(2);
const driver = spawn('WebKitWebDriver', [`--port=${PORTA}`], { stdio: 'ignore' });
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const ELEM = 'element-6066-11e4-a52e-4f735466cecf';
let base = `http://127.0.0.1:${PORTA}`;
async function pede(metodo, rota, corpo) {
  const r = await fetch(base + rota, { method: metodo, body: metodo === 'POST' ? JSON.stringify(corpo ?? {}) : undefined });
  const { value } = await r.json();
  if (value?.error) throw new Error(`${value.error}: ${value.message}`.split('\n')[0]);
  return value;
}
for (let i = 0; ; i++) { try { await fetch(base + '/status'); break; } catch (e) { if (i > 50) throw e; await espera(100); } }
const s = await pede('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: process.env.MINIBROWSER || '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } });
base += '/session/' + s.sessionId;
const js = (script, ...args) => pede('POST', '/execute/sync', { script, args });
const ate = async (script, oque, ms = 6000, ...args) => { const fim = Date.now() + ms; for (;;) { const v = await js(script, ...args); if (v) return v; if (Date.now() > fim) throw new Error('não aconteceu: ' + oque); await espera(40); } };
const clicaEm = (x, y) => pede('POST', '/actions', { actions: [{ type: 'pointer', id: 'dedo', parameters: { pointerType: 'mouse' }, actions: [{ type: 'pointerMove', x: Math.round(x), y: Math.round(y), duration: 0 }, { type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 }] }] });
/* clica no meio do elemento n que casa com o seletor (e com o texto exato, se vier) */
async function clica(sel, n = 0, texto = null) {
  const q = await ate(`const e=[...document.querySelectorAll(arguments[0])].filter(e=>arguments[2]===null||e.textContent.trim()===arguments[2].trim())[arguments[1]];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]`, `aparecer ${sel} ${texto ?? ''}`, 6000, sel, n, texto);
  await clicaEm(...q);
}
/* clica dentro da página do aluno */
const QUADRO = `document.querySelector('.z-pagina:not(.meta) .navegador iframe')`;
async function clicaPagina(sel, viva) {
  if (viva) {
    const f = await js(`return ${QUADRO}`);
    await pede('POST', '/frame', { id: f });
    try { const e = await pede('POST', '/element', { using: 'css selector', value: sel }); await pede('POST', `/element/${e[ELEM]}/click`); } finally { await pede('POST', '/frame', { id: null }); }
    return;
  }
  const q = await ate(`const f=${QUADRO},e=f?.contentDocument?.querySelector(arguments[0]);if(!e)return null;e.scrollIntoView({block:'nearest'});const a=f.getBoundingClientRect(),r=e.getBoundingClientRect();return[a.x+r.x+Math.min(r.width/2,60),a.y+r.y+r.height/2]`, `a página ter ${sel}`, 6000, sel);
  await clicaEm(...q);
}
const principal = async () => { await ate(`return !!document.querySelector('.rodape .principal:not([disabled])')`, 'liberar o botão'); await clica('.rodape .principal'); };
const certo = () => ate(`return !!document.querySelector('.rodape.certo')`, 'o acerto', 7000);
const jeitos = {
  async cena(t) { for (const _ of t.passos) { await principal(); await espera(60); } },
  async conceito() { await principal(); },
  async escolha(t) {
    for (let i = 0; i < t.ops.length; i++) {
      await clica('.opcao', i); await principal(); await espera(80);
      if (await js(`return document.querySelector('.rodape').classList.contains('certo')`)) break;
      await principal(); await espera(60);
    }
    await certo(); await principal();
  },
  async lacuna(t) { for (const m of t.codigo.matchAll(/\[\[(.+?)\]\]/g)) { await clica('.gaveta .peca', 0, m[1].split('|')[0]); await espera(80); } await certo(); await principal(); },
  async montar(t) { for (const l of t.linhas) { await clica('.gaveta .peca', 0, l); await espera(60); } await principal(); await certo(); await principal(); },
  async digitar(t) {
const teclas = (txt) => pede('POST', '/actions', { actions: [{ type: 'key', id: 'teclado', actions: [...txt].flatMap((c) => { const value = c === '\n' ? '\uE007' : c; return [{ type: 'keyDown', value }, { type: 'keyUp', value }]; }) }] }), valor = () => js(`return document.querySelector('#codigo-aluno').value`);
    const { fixos } = lerVaos(t.inicial), APAGA = '\uE003', TAB = '\uE004', ESQ = '\uE012';
    await clica('.escreve'); await espera(60); await js(`document.querySelector('#codigo-aluno').setSelectionRange(0, 0)`); await espera(60);
    await teclas(APAGA + APAGA + ESQ + APAGA); await espera(40);
    if (!separarVaos(fixos, await valor())) throw new Error('apagou o travado: ' + await valor());
    for (const [i, s] of separarVaos(fixos, t.solucao).entries()) {
      if (i) await teclas(TAB);
      await espera(40); await teclas((lerVaos(t.inicial).vaos[i] || '').replace(/[^]/g, '\uE014')); for (let n = 0; n < (lerVaos(t.inicial).vaos[i] || '').length; n++) await teclas(APAGA);
      await teclas(s);
    }
    if ((await valor()) !== t.solucao) throw new Error('texto diferente do digitado: ' + await valor());
    await espera(200); await principal(); await certo(); await principal();
  },
  async mexer(t) {
    const c = t.controle;
    if (c.tipo === 'slider') await js(`const e=document.querySelector('.controle input');e.value=arguments[0];e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))`, [c.max, 8].find((v) => t.alvo(v)));
    else { let n = 0; for (const o of c.ops) { if (o === c.ini || (t.alvo && !t.alvo(o))) continue; await clica(`.controle .peca[data-v="${o}"]`); if (t.alvo || ++n === 2) break; await espera(80); } }
    if (t.lang === 'js') { await espera(350); await clicaPagina('button', true); }
    await certo(); await principal();
  },
  async apontar(t) { await espera(200); await clicaPagina(t.alvo); await certo(); await principal(); },
  async linha(t) { await clica('.tocavel .linha', t.certa); await certo(); await principal(); },
  async usar(t) { await espera(300); for (let i = 0; i < t.vezes; i++) { await clicaPagina(t.lang === 'js' || t.botao ? 'button' : 'a', t.lang === 'js'); await espera(250); } await certo(); await principal(); },
};
let n = 0; const falhas = [];
try {
  await pede('POST', '/window/rect', { width: 460, height: 900 });
  await pede('POST', '/url', { url: URL_ }); await espera(500);
  await js(`localStorage.setItem('webedu-professor','true')`);
  for (const m of MODULOS) for (const u of m.unidades) {
    if (SO && SO !== m.id && SO !== u.id) continue;
    for (const [i, f] of u.fases.entries()) {
      for (let k = 0; k < f.telas.length; k++) {
        const t = f.telas[k], onde = `${u.id} fase ${i + 1} tela ${k + 1} (${t.tipo})`;
        try {
          if (k === 0) { await pede('POST', '/url', { url: 'about:blank' }); await pede('POST', '/url', { url: `${URL_}#fase-${u.id}-${i}` }); }
          await ate(`return !!document.querySelector(arguments[0])`, 'a tela abrir', 6000, `.area.t-${t.tipo}[data-t="${k}"]`);
          await espera(t.tipo === 'conceito' ? 900 : 350); await jeitos[t.tipo](t); n++;
        } catch (e) {
          falhas.push(onde); console.log('FALHA', onde, e.message);
          if (PASTA) { mkdirSync(PASTA, { recursive: true }); writeFileSync(`${PASTA}/${u.id}-${i + 1}-${k + 1}.png`, Buffer.from(await pede('GET', '/screenshot'), 'base64')); }
          break;
        }
      }
    }
  }
} finally { await pede('DELETE', '').catch(() => {}); driver.kill(); }
console.log(`Safari ${SO || 'tudo'}: ${n} telas jogadas, ${falhas.length} falhas`);
process.exit(falhas.length ? 1 : 0);
