/* paginas.js — a página do Pipoca crescendo ao longo da trilha */
const h1 = '<h1>Pipoca</h1>', foto = '<img src="pipoca.png" alt="Foto do Pipoca">', p = '<p>Sou um cachorro caramelo.</p>';
const lista = '<h2>Do que eu gosto</h2>\n<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n  <li>Biscoito</li>\n</ul>';
const link = '<a href="adotar.html">Quero adotar</a>';
export const HTML = {
  titulo: h1, texto: h1 + '\n' + p, lista: h1 + '\n' + p + '\n' + lista,
  completa: [h1, foto, p, lista, link].join('\n'), curta: [h1, foto, p, link].join('\n'),
  viva: `${h1}\n${foto}\n<p id="fala">...</p>\n<button onclick="fazerCarinho()">Fazer carinho</button>`,
  bola: `${h1}\n<p id="fala"></p>\n<button onclick="jogarBola()">Jogar bola</button>`,
};
export const CSS = {
  cor: 'body {\n  background-color: #fff3d6;\n}\nh1 {\n  color: tomato;\n}',
  texto: 'body {\n  background-color: #fff3d6;\n  font-family: Verdana;\n  text-align: center;\n}\nh1 {\n  color: tomato;\n  font-size: 44px;\n}',
};
CSS.caixa = CSS.texto + '\nimg {\n  border: 6px solid tomato;\n  border-radius: 20px;\n}\na, button {\n  display: inline-block;\n  background-color: teal;\n  color: white;\n  padding: 12px 24px;\n  border: 0;\n  border-radius: 20px;\n  text-decoration: none;\n}\n#fala {\n  min-height: 34px;\n  font-size: 28px;\n  font-weight: bold;\n  margin: 14px 0;\n}\nul {\n  list-style: none;\n  padding: 0;\n}';
/* páginas para onde os links levam */
export const OUTRAS_PAGINAS = {
  'adotar.html': '<h1>Adotar o Pipoca</h1><img src="pipoca.png"><p>Venha conhecer o Pipoca na escola!</p>',
  'fotos.html': '<h1>Fotos do Pipoca</h1><img src="pipoca.png"> <img src="bola.png">',
};
/* "Sua página até aqui": o que já ficou pronto depois de N unidades */
export const ETAPAS = {
  html: ['<p>Sua página começa vazia.</p>', HTML.texto, HTML.lista, HTML.completa, HTML.completa + '\n<p><button>Fazer carinho</button></p>'].map((h) => ({ html: h })),
  css: ['', CSS.cor, CSS.texto, CSS.caixa, CSS.caixa + '\nul{display:flex;gap:10px;justify-content:center}\nli{background:#ffd772;padding:8px 14px;border-radius:14px}'].map((css) => ({ html: HTML.completa, css })),
  js: ['...', 'Au au!', 'Carinhos: 3', 'Estou muito feliz!', '♥♥♥♥♥'].map((t) => ({ html: HTML.viva.replace('...', t), css: CSS.caixa })),
};
