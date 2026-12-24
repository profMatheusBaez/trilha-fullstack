/* Confere as 60 fases sem abrir o navegador: respostas, formato e tamanho dos textos. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
globalThis.matchMedia = () => ({ matches: false });
const { MODULOS, NOMES_FASES } = await import('../js/conteudo/modulos.js');
const { GLOSSARIO } = await import('../js/conteudo/glossario.js');
const { conferir, lerVaos, separarVaos, TELAS, compor } = await import('../js/telas.js');
const { CENAS } = await import('../js/arte.js');
const { erroHTML, lerCSS, instrumentar } = await import('../js/analise.js');

const telas = MODULOS.flatMap((m) => m.unidades.flatMap((u) => u.fases.flatMap((f, i) => f.telas.map((t, k) => ({ t, onde: `${u.id} fase ${i + 1} tela ${k + 1}` })))));
const cheio = (c) => c.replace(/\[\[(.+?)\]\]/g, (_, o) => o.split('|')[0]);
const correto = (lang, codigo, onde) => {
  if (lang === 'html') assert.equal(erroHTML(codigo), null, onde);
  if (lang === 'css') assert.equal(lerCSS(codigo).erro, null, onde);
  if (lang === 'js') { assert.doesNotThrow(() => new Function(codigo), onde); assert.doesNotThrow(() => new Function('__l', '__v', instrumentar(codigo)), onde + ' (marcado)'); }
};

test('cada módulo tem 4 unidades de 5 fases, no máximo 20', () => {
  for (const m of MODULOS) { assert.equal(m.unidades.length, 4); for (const u of m.unidades) assert.equal(u.fases.length, NOMES_FASES.length, u.id); }
});
test('toda tela usa uma mecânica e uma cena que existem', () => {
  for (const { t, onde } of telas) {
    assert.ok(TELAS[t.tipo], onde);
    for (const p of t.passos || []) assert.ok(CENAS[p.arte], onde + ' ' + p.arte);
    if (t.arte) assert.ok(CENAS[t.arte], onde);
    if (!['cena', 'conceito'].includes(t.tipo)) assert.ok(t.ok && t.instr && t.lang, onde);
  }
});
test('as respostas certas passam e o código inicial não', () => {
  for (const { t, onde } of telas) {
    if (t.tipo === 'digitar') {
      assert.equal(conferir(t, t.solucao), null, onde);
      correto(t.lang, t.solucao, onde);
      const { fixos, vaos } = lerVaos(t.inicial);
      assert.ok(separarVaos(fixos, t.solucao), onde + ': a solução mexe no que é travado');
      assert.notEqual(conferir(t, fixos.map((f, i) => f + (vaos[i] ?? '')).join('')), null, onde + ': o código inicial já passa');
    }
    if (t.tipo === 'lacuna') { correto(t.lang, cheio(t.codigo), onde); const n = t.codigo.match(/\[\[/g).length; if (t.dicas) assert.equal(t.dicas.length, n, onde + ': uma dica por lacuna'); }
    if (t.tipo === 'montar') { correto(t.lang, t.linhas.join('\n'), onde); assert.ok(t.erro, onde); }
    if (t.tipo === 'linha') { correto(t.lang, t.conserto, onde); assert.notEqual(t.codigo.split('\n')[t.certa], t.conserto.split('\n')[t.certa], onde); assert.ok(t.onde?.[1] && t.codigo.split('\n')[t.certa].includes(t.onde[0]), onde + ': falta dizer onde está o erro'); }
    if (t.tipo === 'escolha') { assert.ok(t.erro, onde); assert.equal(new Set(t.ops.map((o) => JSON.stringify(o))).size, t.ops.length, onde); }
    if (t.tipo === 'mexer') { const c = t.controle; if (t.alvo) { assert.ok(!t.alvo(c.ini), onde); assert.ok(c.ops ? c.ops.some((o) => t.alvo(o)) : t.alvo(c.max) || t.alvo(8), onde); } }
    if (t.pagina?.html) assert.equal(erroHTML(compor({ ...t, lang: 'css' }, '').html), null, onde);
  }
});
test('textos curtos: ninguém gosta de ler muito', () => {
  for (const { t, onde } of telas) {
    const conta = (s, n, q) => s && assert.ok(s.split(/\s+/).length <= n, `${onde}: ${q} com ${s.split(/\s+/).length} palavras`);
    conta(t.instr, 18, 'pedido'); conta(t.oque, 16, 'o que é'); conta(t.como || t.serve, 18, 'como funciona'); for (const p of t.passos || []) conta(p.leg, 18, 'legenda');
    for (const s of [t.instr, t.oque, t.como, t.serve, ...(t.passos || []).map((p) => p.leg)]) for (const [, g] of (s || '').matchAll(/(?<!`[^`]*)\{([\wÀ-ú -]+)\}/g)) if (!/^\s/.test(g)) assert.ok(GLOSSARIO[g.toLowerCase()], onde + ': falta no glossário ' + g);
  }
});
test('os erros comuns ganham uma explicação', () => {
  assert.match(erroHTML('<h1>Oi'), /não fechou/); assert.match(erroHTML('<h1>Oi</p>'), /fechou com/); assert.match(erroHTML('<hl>Oi</hl>'), /Você quis/); assert.match(erroHTML('<p>Oi</p'), /Falta o sinal/); assert.match(erroHTML('<img src="a.png>'), /aspa/);
  assert.match(lerCSS('h1 { color tomato; }').erro, /dois-pontos/); assert.match(lerCSS('h1 { color: red\n font-size: 2px; }').erro, /ponto e vírgula/); assert.match(lerCSS('h1 { color: red;').erro, /fechar a chave/); assert.match(lerCSS('h1 { font-size: 20; }').erro, /px/); assert.match(lerCSS('h1 { colr: red; }').erro, /Você quis/);
});
test('o modo sem internet guarda todos os arquivos', () => {
  const sw = readFileSync('sw.js', 'utf8');
  for (const p of ['js', 'js/conteudo', 'css']) for (const a of readdirSync(p).filter((x) => /\.(js|css)$/.test(x))) assert.ok(sw.includes(`'${p}/${a}'`), a);
});
