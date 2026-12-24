/* html.js — Módulo 1: HTML monta a página. 4 unidades x 5 fases. Só dados.
 * Nas escolhas, a primeira opção é sempre a certa (o motor embaralha).
 * Em `codigo`, [[certa|outra|outra]] vira uma lacuna. `‸` marca o cursor. */
import { HTML } from './paginas.js';
const AZ = '#3b82f6', LA = '#e8590c', TE = '#0097a7', RO = '#8b5cf6';
const lang = 'html';

export const UNIDADES_HTML = [
  { id: 'html1', nome: 'Minha primeira página', sub: 'tags, título e texto', fases: [
    { ganho: 'Você descobriu o que é uma tag', telas: [
      { tipo: 'cena', passos: [
        { arte: 'mural', leg: 'O Pipoca mora na escola e procura uma família.' },
        { arte: 'mural', luz: 'nome', leg: 'O cartaz tem partes. O **título** é o nome dele, bem grande.' },
        { arte: 'mural', luz: 'texto', leg: 'O **texto** conta a história dele.' },
        { arte: 'celular', mao: 1, leg: 'Uma página da internet é um cartaz na tela. E dá para tocar!' },
        { arte: 'leitura', leg: 'Por trás da página existe um {código}. Quem lê é o {navegador}.' },
        { arte: 'leitura', pronta: 1, leg: 'O navegador lê o código e desenha a página.' },
        { arte: 'ganchos', leg: 'Duas etiquetas seguram o título. Cada etiqueta se chama **tag**.' },
      ] },
      { tipo: 'conceito', nome: 'TAG', sub: 'a etiqueta do HTML', anatomia: [['<h1>', 'abre', AZ], ['Pipoca', 'conteúdo', TE], ['</h1>', 'fecha', LA]],
        oque: 'Uma etiqueta que diz o que cada parte é.', como: 'Uma tag **abre** e a outra **fecha**. A que fecha tem a barra `/`.', ex: '`h1` é o título maior da página.' },
      { tipo: 'apontar', lang, instr: 'Toque na parte da página feita pela linha acesa.', codigo: HTML.texto, linha: [0], alvo: 'h1', ok: 'Isso! A tag `h1` faz o título grande.', erro: 'A linha acesa tem a palavra Pipoca. Onde ela aparece?' },
      { tipo: 'escolha', lang, instr: 'Qual tag **fecha** o título?', formato: 'codigo', ops: ['</h1>', '<h1>', '<h1/>'], ok: 'Isso! Quem fecha tem a barra antes do nome.', erro: 'Procure a barra `/` logo depois do sinal `<`.' },
    ] },
    { ganho: 'Você montou um título e um texto', telas: [
      { tipo: 'montar', lang, mao: true, instr: 'Monte o título: abre, nome, fecha.', linhas: ['<h1>', '  Pipoca', '</h1>'], ok: 'Título pronto! Você viu a página mudar?', erro: 'A ordem é: tag que abre, nome, tag que fecha.' },
      { tipo: 'conceito', nome: 'PARÁGRAFO', sub: 'a tag p', anatomia: [['<p>', 'abre', AZ], ['Sou um cachorro.', 'texto', TE], ['</p>', 'fecha', LA]],
        oque: 'Um texto comum da página.', serve: 'Para contar as coisas, como no texto do cartaz.', ex: 'a história do Pipoca é um parágrafo.' },
      { tipo: 'lacuna', lang, mao: true, instr: 'Complete o parágrafo.', codigo: '<h1>Pipoca</h1>\n[[<p>|</p>|<h1>]]Sou um cachorro caramelo.[[</p>|<p>|</h1>]]', dicas: ['É texto comum: use a tag `p`. Aqui ela abre.', 'Agora feche a tag `p`. Lembre da barra.'], ok: 'Título e texto: a página do Pipoca nasceu!' },
      { tipo: 'digitar', lang, instr: 'Escreva `Pipoca` dentro da tag.', inicial: '<h1>‸</h1>', solucao: '<h1>Pipoca</h1>', pede: [[/<h1>\s*pipoca\s*<\/h1>/i, 'Escreva Pipoca entre `<h1>` e `</h1>`.']], ok: 'Você escreveu seu primeiro código!' },
    ] },
    { ganho: 'Você troca o texto e a tag', telas: [
      { tipo: 'mexer', lang, instr: 'Troque a tag até o nome virar **texto comum**.', codigo: '<{{v}}>Pipoca</{{v}}>\n<p>Sou um cachorro caramelo.</p>', controle: { tipo: 'ops', ops: ['h1', 'h2', 'p'], ini: 'h1' }, alvo: (v) => v === 'p', ok: 'Com `p` ele ficou pequeno. `h1` é grande e `h2` é médio.' },
      { tipo: 'escolha', lang, instr: 'Qual página este código faz?', codigo: '<p>Oi!</p>\n<h1>Pipoca</h1>', formato: 'pagina', ops: ['<p>Oi!</p><h1>Pipoca</h1>', '<h1>Oi!</h1><p>Pipoca</p>', '<h1>Pipoca</h1><p>Oi!</p>'], ok: 'Isso! A página segue a ordem do código, de cima para baixo.', erro: 'Leia de cima para baixo. O que vem primeiro: `p` ou `h1`?' },
      { tipo: 'linha', lang, onde: ['<h1>', 'Faltou a barra `/` para fechar o título.'], instr: 'O texto inteiro ficou gigante! Toque na linha com erro.', codigo: '<h1>Pipoca<h1>\n<p>Sou um cachorro caramelo.</p>', certa: 0, conserto: '<h1>Pipoca</h1>\n<p>Sou um cachorro caramelo.</p>', ok: 'Achou! Faltava a barra. Sem fechar, o título não termina.', erro: 'Essa linha abre e fecha certinho. Procure a que não tem a barra `/`.' },
      { tipo: 'digitar', lang, instr: 'Escreva uma frase sua sobre o Pipoca no parágrafo.', inicial: '<h1>Pipoca</h1>\n<p>‸</p>', solucao: '<h1>Pipoca</h1>\n<p>Ele adora correr.</p>', pede: [[/<h1>.+<\/h1>/i, 'O título sumiu! Ele precisa de `<h1>` e `</h1>`.'], [/<p>\s*\S.{2,}<\/p>/i, 'Escreva sua frase entre `<p>` e `</p>`.']], ok: 'Ficou a sua cara! O navegador mostra o que você escrever.' },
    ] },
    { ganho: 'Você escreve tags sem ajuda', telas: [
      { tipo: 'montar', lang, instr: 'Monte a página: primeiro o título, depois o texto.', linhas: ['<h1>', '  Pipoca', '</h1>', '<p>Procuro uma família.</p>'], extras: ['<p>'], ok: 'Página montada, e sem ajuda!', erro: 'O título tem três partes. O parágrafo vem depois e já está completo.' },
      { tipo: 'digitar', lang, instr: 'Escreva a tag que fecha o título.', inicial: '<h1>Pipoca‸', solucao: '<h1>Pipoca</h1>', pede: [[/<h1>.+<\/h1>/i, 'Feche com `</h1>`.']], ok: 'Isso! Abriu, fechou.' },
      { tipo: 'digitar', lang, instr: 'Faça um parágrafo que diz `Oi!`', inicial: '<h1>Pipoca</h1>\n‸', solucao: '<h1>Pipoca</h1>\n<p>Oi!</p>', pede: [[/<h1>.+<\/h1>/i, 'Não apague o título.'], [/<p>\s*oi\W*<\/p>/i, 'O parágrafo usa a tag `p`: abre, escreve Oi! e fecha.']], ok: 'Você já escreve HTML!' },
    ] },
    { ganho: 'Medalha: primeira página no ar', telas: [
      { tipo: 'linha', lang, onde: ['<p>', 'O nome é um título. A tag deveria ser `h1`.'], instr: 'O nome não ficou grande. Qual linha está errada?', codigo: '<p>Pipoca</p>\n<p>Sou um cachorro caramelo.</p>', certa: 0, conserto: '<h1>Pipoca</h1>\n<p>Sou um cachorro caramelo.</p>', ok: 'Isso! O nome é título, então usa `h1`.', erro: 'Essa frase é texto comum mesmo. Procure o nome.' },
      { tipo: 'digitar', lang, meta: true, instr: 'Deixe a sua página igual à meta.', inicial: '‸', solucao: '<h1>Pipoca</h1>\n<p>Procuro uma família.</p>', pede: [[/<h1>\s*pipoca\s*<\/h1>/i, 'Falta o título grande com o nome Pipoca.'], [/<p>\s*procuro uma fam[ií]lia\W*<\/p>/i, 'Falta o texto “Procuro uma família.” em um parágrafo.'], [/<h1>.*<p>/i, 'O título vem antes do texto.']], ok: 'Igualzinho! Uma página inteira escrita por você.' },
      { tipo: 'escolha', lang, instr: 'Para que serve uma tag?', ops: ['Dizer o que cada parte da página é', 'Deixar a internet mais rápida', 'Guardar a senha do site'], ok: 'Isso! A tag é a etiqueta de cada parte.', erro: 'Pense na etiqueta: `h1` avisa que aquilo é um título.' },
    ] },
  ] },

  { id: 'html2', nome: 'Textos e listas', sub: 'subtítulo, destaque e listas', fases: [
    { ganho: 'Você conheceu as listas', telas: [
      { tipo: 'cena', passos: [
        { arte: 'caderno', leg: 'Você já fez uma lista no caderno. Um item por linha.' },
        { arte: 'caderno', luz: 1, leg: 'A lista inteira é uma coisa só. Dentro dela ficam os itens.' },
        { arte: 'caderno', luz: 1, leg: 'No HTML, a lista é a tag `ul`. Cada item é uma tag `li`.' },
      ] },
      { tipo: 'conceito', nome: 'LISTA', sub: 'ul e li', anatomia: [['<ul>', 'abre a lista', AZ], ['<li>Bola</li>', 'um item', TE], ['</ul>', 'fecha a lista', LA]],
        oque: '`ul` é a lista. `li` é cada item.', como: 'Os itens ficam **dentro** da lista.', ex: 'as coisas de que o Pipoca gosta.' },
      { tipo: 'apontar', lang, instr: 'Toque no item feito pela linha acesa.', codigo: '<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n</ul>', linha: [2], alvo: 'li:nth-child(2)', ok: 'Isso! Cada `li` vira uma linha com bolinha.', erro: 'Leia a palavra dentro do `li` aceso.' },
      { tipo: 'escolha', lang, instr: 'Quantos itens esta lista tem?', codigo: '<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n  <li>Biscoito</li>\n</ul>', ops: ['3 itens', '1 item', '5 itens'], ok: 'Isso! Três tags `li`, três itens.', erro: 'Conte só as linhas com `li`.' },
    ] },
    { ganho: 'Você montou uma lista', telas: [
      { tipo: 'montar', lang, mao: true, instr: 'Monte a lista: abre, itens, fecha.', linhas: ['<ul>', '  <li>Bola</li>', '</ul>'], ok: 'Lista pronta, com um item dentro!', erro: 'O item fica no meio, entre `<ul>` e `</ul>`.' },
      { tipo: 'lacuna', lang, instr: 'Complete a lista do Pipoca.', codigo: '[[<ul>|<li>|<p>]]\n  <li>Bola</li>\n  [[<li>|<ul>|<h1>]]Carinho[[</li>|</ul>|<li>]]\n[[</ul>|</li>|<ul>]]', dicas: ['Comece abrindo a **lista**: `ul`.', 'Agora é um **item**: `li`.', 'Feche o item. Lembre da barra.', 'Falta fechar a lista inteira.'], ok: 'Lista com dois itens!' },
      { tipo: 'digitar', lang, instr: 'Escreva `Biscoito` no item vazio.', inicial: '<ul>\n  <li>Bola</li>\n  <li>‸</li>\n</ul>', solucao: '<ul>\n  <li>Bola</li>\n  <li>Biscoito</li>\n</ul>', pede: [[/<li>\s*biscoitos?\s*<\/li>/i, 'Escreva Biscoito entre `<li>` e `</li>`.']], ok: 'Mais um item na lista!' },
    ] },
    { ganho: 'Você usa subtítulo, destaque e lista numerada', telas: [
      { tipo: 'conceito', nome: 'SUBTÍTULO', sub: 'a tag h2', anatomia: [['<h2>', 'abre', AZ], ['Do que eu gosto', 'subtítulo', TE], ['</h2>', 'fecha', LA]], oque: 'Um título menor que o `h1`.', serve: 'Para dar nome a uma parte da página.', ex: '“Do que eu gosto” em cima da lista.' },
      { tipo: 'mexer', lang, instr: 'Troque a lista por uma lista **com números**.', codigo: '<h2>Como cuidar</h2>\n<{{v}}>\n  <li>Dar água</li>\n  <li>Dar comida</li>\n  <li>Passear</li>\n</{{v}}>', controle: { tipo: 'ops', ops: ['ul', 'ol'], ini: 'ul' }, alvo: (v) => v === 'ol', ok: '`ol` numera os itens. `ul` usa bolinhas.' },
      { tipo: 'mexer', lang, instr: 'Troque a tag para deixar o nome **forte**.', codigo: '<p>Eu sou o <{{v}}>Pipoca</{{v}}>, muito prazer!</p>', controle: { tipo: 'ops', ops: ['em', 'strong'], ini: 'em' }, alvo: (v) => v === 'strong', ok: '`strong` quer dizer forte: o nome ganhou destaque.' },
      { tipo: 'linha', lang, onde: ['<p>', 'Item de lista usa `li`, e aqui está `p`.'], instr: 'Um item ficou sem bolinha. Toque na linha com erro.', codigo: '<ul>\n  <li>Bola</li>\n  <p>Carinho</p>\n  <li>Biscoito</li>\n</ul>', certa: 2, conserto: '<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n  <li>Biscoito</li>\n</ul>', ok: 'Achou! Dentro da lista, cada item usa `li`.', erro: 'Essa linha está certa. Qual não usa a tag de item?' },
    ] },
    { ganho: 'Você cria listas sem ajuda', telas: [
      { tipo: 'montar', lang, instr: 'Monte o subtítulo e a lista completa.', linhas: ['<h2>Do que eu gosto</h2>', '<ul>', '  <li>Bola</li>', '</ul>'], extras: ['<ol>', '<li>'], ok: 'Subtítulo em cima, lista embaixo!', erro: 'Subtítulo primeiro. Depois: abre a lista, item, fecha a lista.' },
      { tipo: 'digitar', lang, instr: 'Acrescente um item `Carinho` na lista.', inicial: '<ul>\n  <li>Bola</li>\n  ‸\n</ul>', solucao: '<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n</ul>', pede: [[/<li>\s*carinhos?\s*<\/li>/i, 'O item precisa de `<li>`, a palavra Carinho e `</li>`.'], [/<ul>.*carinho.*<\/ul>/i, 'O item precisa ficar antes de `</ul>`.']], ok: 'Item novo, dentro da lista!' },
      { tipo: 'digitar', lang, instr: 'Deixe a palavra `Pipoca` forte com `strong`.', inicial: '<p>Eu sou o ⟦Pipoca⟧!</p>', solucao: '<p>Eu sou o <strong>Pipoca</strong>!</p>', pede: [[/<strong>\s*pipoca\W*<\/strong>/i, 'Coloque `<strong>` antes e `</strong>` depois de Pipoca.']], ok: 'Agora o nome chama atenção!' },
    ] },
    { ganho: 'Medalha: página com lista', telas: [
      { tipo: 'linha', lang, onde: ['<p>', 'Subtítulo usa `h2`, e aqui está `p`.'], instr: 'Este texto deveria ser subtítulo. Toque na linha com erro.', codigo: '<h1>Pipoca</h1>\n<p>Do que eu gosto</p>\n<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n</ul>', certa: 1, conserto: '<h1>Pipoca</h1>\n<h2>Do que eu gosto</h2>\n<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n</ul>', ok: 'Isso! Subtítulo usa `h2`.', erro: 'Procure a frase que dá nome à lista.' },
      { tipo: 'digitar', lang, meta: true, instr: 'Deixe a sua página igual à meta.', inicial: '<h1>Pipoca</h1>\n‸', solucao: '<h1>Pipoca</h1>\n<h2>Do que eu gosto</h2>\n<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n</ul>', pede: [[/<h2>\s*do que eu gosto\s*<\/h2>/i, 'Falta o subtítulo “Do que eu gosto” com `h2`.'], [/<ul>.*<\/ul>/i, 'Falta a lista: `<ul>` e `</ul>`.'], [/<ul>\s*<li>\s*bola\s*<\/li>\s*<li>\s*carinho\s*<\/li>\s*<\/ul>/i, 'Dentro da lista: um `li` com Bola e outro com Carinho.']], ok: 'Lista completa, escrita por você!' },
      { tipo: 'escolha', lang, instr: 'Uma **receita de bolo** tem passos em ordem. Qual tag usar?', formato: 'codigo', ops: ['<ol>', '<ul>', '<h1>'], ok: 'Isso! `ol` mostra 1, 2, 3…', erro: 'A ordem importa. Qual lista mostra números?' },
    ] },
  ] },

  { id: 'html3', nome: 'Fotos e links', sub: 'imagem, atributo e link', fases: [
    { ganho: 'Você sabe de onde a foto vem', telas: [
      { tipo: 'cena', passos: [
        { arte: 'mural', luz: 'foto', leg: 'O cartaz tem uma foto. Como ela entra na página?' },
        { arte: 'arquivo', leg: 'A foto fica guardada em um {arquivo}, com nome: `pipoca.png`.' },
        { arte: 'arquivo', leg: 'O código não guarda a foto. Ele diz **qual arquivo** pegar.' },
        { arte: 'arquivo', sai: 1, leg: 'O navegador acha o arquivo e mostra a foto na página.' },
      ] },
      { tipo: 'conceito', nome: 'IMAGEM E ATRIBUTO', sub: 'img e src', anatomia: [['<img', 'tag da imagem', AZ], ['src=', 'atributo', RO], ['"pipoca.png"', 'nome do arquivo', LA], ['>', '', AZ]],
        oque: '**Atributo** é uma informação extra dentro da tag.', como: '`src` diz qual arquivo mostrar. A tag `img` não precisa fechar.', ex: '`src="bola.png"` mostra a foto da bola.' },
      { tipo: 'mexer', lang, instr: 'Troque o arquivo para mostrar a **bola**.', codigo: '<h1>Minhas fotos</h1>\n<img src="{{v}}">', controle: { tipo: 'ops', ops: ['pipoca.png', 'bola.png'], ini: 'pipoca.png' }, alvo: (v) => v === 'bola.png', ok: 'Mudou o nome do arquivo, mudou a foto.' },
      { tipo: 'escolha', lang, instr: 'Qual parte diz **qual foto** mostrar?', codigo: '<img src="pipoca.png">', formato: 'codigo', ops: ['src="pipoca.png"', '<img', '>'], ok: 'Isso! `src` aponta para o arquivo.', erro: 'Procure o nome do arquivo.' },
    ] },
    { ganho: 'Você colocou a foto do Pipoca', telas: [
      { tipo: 'lacuna', lang, mao: true, instr: 'Complete a tag da foto.', codigo: '<h1>Pipoca</h1>\n<[[img|p|ul]] [[src|h1|li]]="[[pipoca.png|pipoca|foto]]">', dicas: ['Imagem em inglês é image. A tag é `img`.', 'O atributo que aponta o arquivo é `src`.', 'O nome do arquivo é completo, com `.png` no fim.'], ok: 'Olha ele aí!' },
      { tipo: 'conceito', nome: 'TEXTO DA IMAGEM', sub: 'o atributo alt', anatomia: [['<img src="pipoca.png"', 'a foto', AZ], ['alt="Cachorro caramelo"', 'o que ela mostra', LA], ['>', '', AZ]], oque: 'Uma frase que descreve a foto.', serve: 'Para quem não enxerga ouvir a descrição, ou se a foto não abrir.', ex: '`alt="Foto do Pipoca"`.' },
      { tipo: 'digitar', lang, instr: 'Escreva o nome do arquivo: `pipoca.png`', inicial: '<img src="‸" alt="Foto do Pipoca">', solucao: '<img src="pipoca.png" alt="Foto do Pipoca">', pede: [[/<img[^>]*src="pipoca\.png"/, 'Entre as aspas do `src`, escreva pipoca.png, com letra minúscula.']], ok: 'O navegador achou o arquivo!' },
      { tipo: 'linha', lang, onde: ['pipoka.png', 'O nome está com `k`. O arquivo se chama `pipoca.png`.'], instr: 'A foto não abriu! Toque na linha com erro.', codigo: '<h1>Pipoca</h1>\n<img src="pipoka.png" alt="Foto do Pipoca">\n<p>Sou um cachorro caramelo.</p>', certa: 1, conserto: '<h1>Pipoca</h1>\n<img src="pipoca.png" alt="Foto do Pipoca">\n<p>Sou um cachorro caramelo.</p>', ok: 'Isso! O nome precisa ser igual, letra por letra.', erro: 'Procure o nome do arquivo. Ele se chama `pipoca.png`.' },
    ] },
    { ganho: 'Você liga uma página na outra', telas: [
      { tipo: 'cena', passos: [
        { arte: 'porta', leg: 'Você toca no texto azul…' },
        { arte: 'porta', foi: 1, leg: '…e outra página abre. Isso é um **link**.' },
      ] },
      { tipo: 'conceito', nome: 'LINK', sub: 'a tag a', anatomia: [['<a href="adotar.html">', 'para onde vai', AZ], ['Quero adotar', 'texto do link', TE], ['</a>', 'fecha', LA]], oque: 'Um texto que leva para outra página.', como: '`href` guarda o endereço de destino.', ex: 'os vídeos sugeridos de um site são links.' },
      { tipo: 'usar', lang, instr: 'Toque no link e veja para onde ele leva.', codigo: '<h1>Pipoca</h1>\n<a href="adotar.html">Quero adotar</a>', vezes: 1, ok: 'Você foi para `adotar.html`, o endereço do `href`!' },
      { tipo: 'lacuna', lang, instr: 'Complete o link para as fotos.', codigo: '<h1>Pipoca</h1>\n<[[a|img|p]] [[href|src|alt]]="fotos.html">Ver fotos</[[a|p|href]]>', dicas: ['A tag do link tem uma letra só: `a`.', 'No link, o destino vai em `href`. O `src` é da imagem.', 'Feche com a mesma letra que abriu.'], ok: 'Link pronto! O texto ficou azul e sublinhado.' },
    ] },
    { ganho: 'Você usa atributos sem ajuda', telas: [
      { tipo: 'montar', lang, instr: 'Monte: título, foto e link.', linhas: ['<h1>Pipoca</h1>', '<img src="pipoca.png" alt="Foto">', '<a href="adotar.html">Adotar</a>'], extras: ['<img href="pipoca.png">'], ok: 'Título, foto e link na ordem!', erro: 'A foto usa `src`. O link usa `href`. Siga a ordem do pedido.' },
      { tipo: 'digitar', lang, instr: 'Escreva a tag da foto `pipoca.png`', inicial: '<h1>Pipoca</h1>\n‸', solucao: '<h1>Pipoca</h1>\n<img src="pipoca.png">', pede: [[/<img/i, 'A tag da foto é `img`.'], [/<img[^>]*src="pipoca\.png"/, 'Falta dizer o arquivo: `src="pipoca.png"`.']], ok: 'Foto na página, sem ajuda!' },
      { tipo: 'digitar', lang, instr: 'Faça o link ir para `adotar.html`', inicial: '<a href="‸">Quero adotar</a>', solucao: '<a href="adotar.html">Quero adotar</a>', pede: [[/<a[^>]*href="adotar\.html"/, 'Entre as aspas do `href`, escreva adotar.html']], ok: 'Agora dá para adotar o Pipoca!' },
    ] },
    { ganho: 'Medalha: página com foto e link', telas: [
      { tipo: 'linha', lang, onde: ['fotos.html', 'O link vai para `fotos.html`. O certo é `adotar.html`.'], instr: 'O link leva para a página errada. Toque na linha com erro.', codigo: '<h1>Pipoca</h1>\n<img src="pipoca.png" alt="Foto do Pipoca">\n<a href="fotos.html">Quero adotar</a>', certa: 2, conserto: '<h1>Pipoca</h1>\n<img src="pipoca.png" alt="Foto do Pipoca">\n<a href="adotar.html">Quero adotar</a>', ok: 'Isso! O texto diz adotar, então o `href` é `adotar.html`.', erro: 'O destino de um link fica no `href`.' },
      { tipo: 'digitar', lang, meta: true, instr: 'Deixe a sua página igual à meta. A foto é `pipoca.png` e o link vai para `adotar.html`', inicial: '<h1>Pipoca</h1>\n‸', solucao: '<h1>Pipoca</h1>\n<img src="pipoca.png">\n<a href="adotar.html">Quero adotar</a>', pede: [[/<img[^>]*src="pipoca\.png"/, 'Falta a foto: `img` com `src="pipoca.png"`.'], [/<a[^>]*href="adotar\.html"[^>]*>/, 'Falta o link: `a` com `href="adotar.html"`.'], [/<a[^>]*>\s*quero adotar\s*<\/a>/i, 'O texto do link é: Quero adotar.']], ok: 'Página com foto e link, feita por você!' },
      { tipo: 'escolha', lang, instr: 'Um colega cego usa um leitor de tela. O que conta a foto para ele?', ops: ['O `alt`', 'O `src`', 'O `href`'], ok: 'Isso! O leitor de tela lê o `alt` em voz alta.', erro: 'Qual atributo **descreve** a foto?' },
    ] },
  ] },

  { id: 'html4', nome: 'Página completa', sub: 'head, body e botão', fases: [
    { ganho: 'Você conhece a parte escondida da página', telas: [
      { tipo: 'cena', passos: [
        { arte: 'aba', leg: 'Olhe uma página aberta no navegador.' },
        { arte: 'aba', luz: 'corpo', leg: 'A parte grande é o **corpo**. Em inglês: `body`.' },
        { arte: 'aba', luz: 'aba', leg: 'O nome na aba fica na **cabeça** da página. Em inglês: `head`.' },
      ] },
      { tipo: 'conceito', nome: 'HEAD E BODY', sub: 'cabeça e corpo', arte: 'aba', op: { luz: 'corpo' }, oque: '`body` é o que aparece. `head` são as informações da página.', como: 'O `title`, dentro do `head`, dá o nome da aba.', ex: '`<title>Pipoca</title>` escreve Pipoca na aba.' },
      { tipo: 'apontar', lang, instr: 'Toque na parte feita pela linha acesa, dentro do `body`.', codigo: '<html>\n  <head>\n    <title>Adote!</title>\n  </head>\n  <body>\n    <h1>Pipoca</h1>\n  </body>\n</html>', linha: [5], alvo: 'h1', ok: 'Isso! E o `title` foi parar lá em cima, na aba.', erro: 'A linha acesa é um `h1`.' },
      { tipo: 'escolha', lang, instr: 'Onde aparece o texto do `title`?', codigo: '<title>Adote!</title>', ops: ['Na aba do navegador', 'No meio da página', 'Embaixo da foto'], ok: 'Isso! O `title` é o nome da aba.', erro: 'Ele fica no `head`, que não aparece no corpo da página.' },
    ] },
    { ganho: 'Você montou um documento HTML', telas: [
      { tipo: 'montar', lang, mao: true, instr: 'Monte: a cabeça vem antes do corpo.', linhas: ['<html>', '  <head><title>Pipoca</title></head>', '  <body><h1>Oi!</h1></body>', '</html>'], ok: 'Documento montado! Veja o nome na aba.', erro: '`html` abraça tudo. Dentro: primeiro `head`, depois `body`.' },
      { tipo: 'lacuna', lang, instr: 'Complete o documento.', codigo: '<!DOCTYPE html>\n<html>\n  <[[head|body|title]]>\n    <title>Pipoca</title>\n  </head>\n  <[[body|head|h1]]>\n    <h1>Oi!</h1>\n  </body>\n</[[html|body|head]]>', dicas: ['O `title` mora na cabeça: `head`.', 'O que aparece na página fica no `body`.', 'Feche a primeira que abriu.'], ok: 'Completo! `<!DOCTYPE html>` avisa: isto é HTML.' },
      { tipo: 'digitar', lang, instr: 'Dê um nome para a aba: `Adote o Pipoca`', inicial: '<html>\n  <head>\n    <title>‸</title>\n  </head>\n  <body>\n    <h1>Pipoca</h1>\n  </body>\n</html>', solucao: '<html>\n  <head>\n    <title>Adote o Pipoca</title>\n  </head>\n  <body>\n    <h1>Pipoca</h1>\n  </body>\n</html>', pede: [[/<title>\s*adote o pipoca\s*<\/title>/i, 'Escreva Adote o Pipoca entre `<title>` e `</title>`.']], ok: 'Olhe a aba: ela ganhou nome!' },
    ] },
    { ganho: 'Você fecha as tags na ordem certa', telas: [
      { tipo: 'conceito', nome: 'UMA DENTRO DA OUTRA', sub: 'a ordem de fechar', anatomia: [['<p>', 'abre 1', AZ], ['<strong>', 'abre 2', LA], ['Oi', '', TE], ['</strong>', 'fecha 2', LA], ['</p>', 'fecha 1', AZ]], oque: 'Uma tag pode ficar dentro de outra.', como: 'A última que abre é a primeira que fecha.', ex: 'é como guardar uma caixa dentro de outra caixa.' },
      { tipo: 'escolha', lang, instr: 'Qual código fecha na ordem certa?', formato: 'codigo', ops: ['<p><strong>Oi</strong></p>', '<p><strong>Oi</p></strong>', '<p><strong>Oi</p>'], ok: 'Isso! Fechou primeiro o `strong`, depois o `p`.', erro: 'Quem abriu por último fecha primeiro.' },
      { tipo: 'linha', lang, onde: ['<p>Adoro bola!</p>', 'Este parágrafo aparece na página. O lugar dele é no `body`.'], instr: 'Tem uma coisa da página dentro do `head`. Toque nela.', codigo: '<html>\n  <head>\n    <title>Pipoca</title>\n    <p>Adoro bola!</p>\n  </head>\n  <body>\n    <h1>Pipoca</h1>\n  </body>\n</html>', certa: 3, depois: 6, conserto: '<html>\n  <head>\n    <title>Pipoca</title>\n  </head>\n  <body>\n    <h1>Pipoca</h1>\n    <p>Adoro bola!</p>\n  </body>\n</html>', ok: 'Isso! O parágrafo aparece na página, então fica no `body`.', erro: 'O `title` pode ficar no `head`. O que mais está lá?' },
      { tipo: 'conceito', nome: 'BOTÃO', sub: 'a tag button', anatomia: [['<button>', 'abre', AZ], ['Fazer carinho', 'texto do botão', TE], ['</button>', 'fecha', LA]], oque: 'Uma parte da página feita para tocar.', serve: 'Para o visitante mandar a página fazer algo.', ex: 'o botão de curtir de uma rede social.' },
    ] },
    { ganho: 'Você cria o documento sem ajuda', telas: [
      { tipo: 'montar', lang, instr: 'Monte o documento completo.', linhas: ['<html>', '  <head>', '    <title>Pipoca</title>', '  </head>', '  <body><h1>Oi!</h1></body>', '</html>'], extras: ['<p>'], ok: 'Estrutura completa, sem ajuda!', erro: 'Pense nas caixas: `html` por fora, `head` com o `title`, depois `body`.' },
      { tipo: 'digitar', lang, instr: 'Crie um botão com o texto `Fazer carinho`', inicial: '<h1>Pipoca</h1>\n‸', solucao: '<h1>Pipoca</h1>\n<button>Fazer carinho</button>', pede: [[/<button>/i, 'A tag do botão é `button`.'], [/<button>\s*fazer carinho\s*<\/button>/i, 'O texto entre as tags é: Fazer carinho.']], ok: 'Botão criado! Ele ainda não faz nada. O JavaScript vai dar vida a ele.' },
      { tipo: 'usar', lang, instr: 'Toque no botão. Acontece alguma coisa?', codigo: '<h1>Pipoca</h1>\n<img src="pipoca.png">\n<p>Me faz um carinho?</p>\n<a href="adotar.html">Quero adotar</a>\n<button>Fazer carinho</button>', vezes: 1, botao: true, ok: 'Nada mudou! O HTML só **monta**. Quem faz agir é o JavaScript, no Módulo 3.' },
    ] },
    { ganho: 'Medalha: página do Pipoca completa', telas: [
      { tipo: 'linha', lang, onde: ['</p>', 'Abriu com `li` e fechou com `p`.'], instr: 'Uma tag foi fechada com o nome errado. Toque na linha.', codigo: '<h1>Pipoca</h1>\n<ul>\n  <li>Bola</li>\n  <li>Carinho</p>\n</ul>', certa: 3, conserto: '<h1>Pipoca</h1>\n<ul>\n  <li>Bola</li>\n  <li>Carinho</li>\n</ul>', ok: 'Isso! Abriu com `li`, fecha com `li`.', erro: 'Compare a tag que abre com a que fecha.' },
      { tipo: 'digitar', lang, meta: true, instr: 'Faça a página da meta: título, foto, lista e botão.', inicial: '<h1>Pipoca</h1>\n<img src="pipoca.png">\n‸', solucao: '<h1>Pipoca</h1>\n<img src="pipoca.png">\n<ul>\n  <li>Bola</li>\n</ul>\n<button>Fazer carinho</button>', pede: [[/<h1>\s*pipoca\s*<\/h1>/i, 'Não apague o título.'], [/<img[^>]*src="pipoca\.png"/, 'Não apague a foto.'], [/<ul>\s*<li>\s*bola\s*<\/li>\s*<\/ul>/i, 'Falta a lista com um item: Bola.'], [/<button>\s*fazer carinho\s*<\/button>/i, 'Falta o botão Fazer carinho.']], ok: 'O esqueleto da página está pronto!' },
      { tipo: 'cena', passos: [
        { arte: 'paginas', leg: 'A página está completa, mas ainda sem roupa.' },
        { arte: 'paginas', css: 1, leg: 'No próximo módulo, o **CSS** vai vestir a página do Pipoca!' },
      ] },
    ] },
  ] },
];
