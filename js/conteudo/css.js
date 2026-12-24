/* css.js — Módulo 2: CSS veste a página. 4 unidades x 5 fases. */
import { HTML, CSS } from './paginas.js';
const AZ = '#3b82f6', LA = '#e8590c', TE = '#0097a7', RO = '#8b5cf6';
const lang = 'css', P = { html: HTML.curta }, comCor = { html: HTML.curta, css: CSS.cor }, comTexto = { html: HTML.curta, css: CSS.texto };
const H = { html: HTML.texto };
const amigos = '<h2>Meus amigos</h2>\n<div>\n  <p>Bidu</p>\n  <p>Mel</p>\n  <p>Thor</p>\n</div>';
const fila = { html: amigos, css: 'p {\n  background-color: #ffd772;\n  padding: 14px;\n}' };
const time = { html: '<h1>Pipoca</h1>\n<p class="time">Bidu</p>\n<p>Gato Tom</p>\n<p class="time">Mel</p>' };

export const UNIDADES_CSS = [
  { id: 'css1', nome: 'Cores na página', sub: 'seletor, propriedade e valor', fases: [
    { ganho: 'Você entendeu uma regra de CSS', telas: [
      { tipo: 'cena', passos: [
        { arte: 'vestir', leg: 'Este é o Pipoca, do jeito que ele é.' },
        { arte: 'vestir', roupa: 1, leg: 'Com roupa, ele continua o mesmo. Só o **visual** muda.' },
        { arte: 'paginas', leg: 'A página feita só com HTML também está sem roupa.' },
        { arte: 'paginas', css: 1, leg: 'O **CSS** veste a página: cores, tamanhos, bordas. O conteúdo é o mesmo!' },
      ] },
      { tipo: 'conceito', nome: 'REGRA DE CSS', sub: 'um pedido de visual', anatomia: [['h1 {', 'quem muda', AZ], ['color:', 'o que muda', RO], ['tomato;', 'como fica', LA], ['}', '', AZ]], oque: 'Um pedido: quem muda, o que muda e como fica.', como: 'O pedido fica entre chaves `{ }` e termina com `;`', ex: 'todo `h1` fica da cor tomate.' },
      { tipo: 'mexer', lang, pagina: H, instr: 'Escolha uma cor para o nome.', codigo: 'h1 {\n  color: {{v}};\n}', controle: { tipo: 'cores', ops: ['black', 'tomato', 'teal', 'purple'], ini: 'black' }, alvo: (v) => v !== 'black', ok: 'Só o `h1` mudou. O texto ficou igual.' },
      { tipo: 'escolha', lang, instr: 'Nesta regra, **quem** muda?', codigo: 'p {\n  color: teal;\n}', ops: ['Os parágrafos (`p`)', 'O título (`h1`)', 'A página toda'], ok: 'Isso! Antes da chave vem quem muda. O nome disso é {seletor}.', erro: 'Olhe a palavra antes da chave `{`.' },
    ] },
    { ganho: 'Você montou uma regra', telas: [
      { tipo: 'montar', lang, pagina: H, mao: true, instr: 'Monte a regra que pinta o título.', linhas: ['h1 {', '  color: tomato;', '}'], ok: 'Título pintado!', erro: 'Primeiro quem muda, depois a cor, e a chave que fecha.' },
      { tipo: 'lacuna', lang, pagina: H, instr: 'Complete: o texto fica roxo.', codigo: '[[p|h1|color]] {\n  [[color|purple|p]]: [[purple|color|h1]];\n}', dicas: ['Quem muda? O texto é a tag `p`.', 'O que muda? A cor. Em inglês: `color`.', 'Como fica? Roxo em inglês é `purple`.'], ok: 'Seletor, propriedade e valor no lugar!' },
      { tipo: 'digitar', lang, pagina: H, instr: 'Escreva a cor `tomato`', inicial: 'h1 {\n  color: ‸;\n}', solucao: 'h1 {\n  color: tomato;\n}', pede: [[/h1 ?{[^}]*color ?: ?tomato/i, 'Depois de `color:` escreva tomato.']], ok: 'Seu primeiro CSS escrito à mão!' },
    ] },
    { ganho: 'Você muda a letra e o fundo', telas: [
      { tipo: 'conceito', nome: 'COR DE FUNDO', sub: 'background-color', anatomia: [['body {', 'a página toda', AZ], ['background-color:', 'cor do fundo', RO], ['gold;', 'dourado', LA], ['}', '', AZ]], oque: 'A cor que fica **atrás** do conteúdo.', serve: 'Para pintar a página toda ou só uma parte.', ex: '`color` pinta a letra. `background-color` pinta o fundo.' },
      { tipo: 'mexer', lang, pagina: P, instr: 'Pinte o fundo da página.', codigo: 'body {\n  background-color: {{v}};\n}', controle: { tipo: 'cores', ops: ['white', 'gold', 'lightblue', 'pink'], ini: 'white' }, alvo: (v) => v !== 'white', ok: '`body` é a página toda, então tudo ganhou fundo.' },
      { tipo: 'escolha', lang, instr: 'Qual página esta regra faz?', codigo: 'h1 {\n  background-color: gold;\n}', formato: 'pagina', ops: [{ html: HTML.texto, css: 'h1{background-color:gold}' }, { html: HTML.texto, css: 'h1{color:gold}' }, { html: HTML.texto, css: 'body{background-color:gold}' }], ok: 'Isso! Só o fundo do título mudou.', erro: 'É `background-color`, o fundo. E o seletor é só o `h1`.' },
      { tipo: 'linha', lang, pagina: H, onde: ['colr', 'Faltou uma letra: o certo é `color`.'], instr: 'O título não ficou roxo. Toque na linha com erro.', codigo: 'h1 {\n  colr: purple;\n}\np {\n  color: teal;\n}', certa: 1, conserto: 'h1 {\n  color: purple;\n}\np {\n  color: teal;\n}', ok: 'Isso! O navegador ignora o que não entende.', erro: 'Leia letra por letra. Alguma palavra está faltando uma letra.' },
    ] },
    { ganho: 'Você pinta sem ajuda', telas: [
      { tipo: 'montar', lang, pagina: H, instr: 'Monte: fundo dourado na página, letra azul-petróleo no título.', linhas: ['body {', '  background-color: gold;', '}', 'h1 { color: teal; }'], extras: ['  color: gold;'], ok: 'Duas regras, dois lugares diferentes!', erro: 'A página toda é `body`. Fundo é `background-color`.' },
      { tipo: 'digitar', lang, pagina: H, instr: 'Pinte o texto de `purple`', inicial: 'p {\n  ‸\n}', solucao: 'p {\n  color: purple;\n}', pede: [[/p ?{[^}]*color ?: ?purple/i, 'Escreva `color: purple;` dentro das chaves.'], [/^(?!.*background-color ?: ?purple)/i, 'Isso pinta o fundo. Para a letra, use só `color`.']], ok: 'Texto roxo, sem ajuda!' },
      { tipo: 'digitar', lang, pagina: P, instr: 'Pinte o fundo da página toda de `pink`', inicial: '‸', solucao: 'body {\n  background-color: pink;\n}', pede: [[/body ?{/i, 'A página toda é o `body`. Comece com `body {`'], [/body ?{[^}]*background-color ?: ?pink/i, 'O fundo é `background-color: pink;`']], ok: 'Regra inteira escrita por você!' },
    ] },
    { ganho: 'Medalha: página colorida', telas: [
      { tipo: 'linha', lang, pagina: H, onde: ['background-color', 'Faltaram os dois-pontos `:` depois de `background-color`.'], instr: 'O fundo não apareceu! Toque na linha com erro.', codigo: 'body {\n  background-color gold;\n}\nh1 {\n  color: tomato;\n}', certa: 1, conserto: 'body {\n  background-color: gold;\n}\nh1 {\n  color: tomato;\n}', ok: 'Isso! Faltavam os dois-pontos `:`', erro: 'Entre a propriedade e o valor vão dois-pontos.' },
      { tipo: 'digitar', lang, pagina: H, meta: true, instr: 'Igual à meta: fundo `lightblue` e título `purple`', inicial: 'body {\n  ‸\n}\nh1 {\n  ‸\n}', solucao: 'body {\n  background-color: lightblue;\n}\nh1 {\n  color: purple;\n}', pede: [[/body ?{[^}]*background-color ?: ?lightblue/i, 'No `body`, use `background-color: lightblue;`'], [/h1 ?{[^}]*[^-]color ?: ?purple/i, 'No `h1`, use `color: purple;`']], ok: 'A página do Pipoca ganhou cor!' },
      { tipo: 'escolha', lang, instr: 'O que o CSS muda?', ops: ['O visual da página', 'O texto escrito no HTML', 'A velocidade da internet'], ok: 'Isso! HTML monta, CSS veste.', erro: 'Lembre do Pipoca de roupa: ele continuou o mesmo.' },
    ] },
  ] },

  { id: 'css2', nome: 'Letras com estilo', sub: 'tamanho, fonte e alinhamento', fases: [
    { ganho: 'Você sabe o que é um pixel', telas: [
      { tipo: 'cena', passos: [
        { arte: 'pixels', leg: 'De longe, a letra parece inteira.' },
        { arte: 'pixels', perto: 1, leg: 'De perto, a tela é feita de quadradinhos de luz: os **pixels**.' },
        { arte: 'pixels', perto: 1, leg: 'Medimos o tamanho em pixels. Escrevemos `px`. Mais `px`, maior a letra.' },
      ] },
      { tipo: 'conceito', nome: 'TAMANHO DA LETRA', sub: 'font-size', anatomia: [['font-size:', 'tamanho da letra', RO], ['40px', '40 pontinhos', LA], [';', '', AZ]], oque: 'O tamanho da letra, medido em `px`.', como: 'O número e o `px` ficam juntos, sem espaço.', ex: '`font-size: 40px;` é um título grande.' },
      { tipo: 'mexer', lang, pagina: comCor, instr: 'Deixe o nome com **60px** ou mais.', codigo: 'h1 {\n  font-size: {{v}}px;\n}', controle: { tipo: 'slider', min: 16, max: 90, passo: 2, ini: 24, un: 'px', nome: 'Tamanho da letra' }, alvo: (v) => v >= 60, ok: 'Mais pixels, letra maior!' },
      { tipo: 'escolha', lang, instr: 'Qual deixa a letra **maior**?', formato: 'codigo', ops: ['font-size: 50px;', 'font-size: 30px;', 'font-size: 12px;'], ok: 'Isso! 50 pixels é mais que 30.', erro: 'Quanto mais pixels, maior a letra.' },
    ] },
    { ganho: 'Você muda tamanho e posição', telas: [
      { tipo: 'mexer', lang, pagina: comCor, instr: 'Leve tudo para o **centro**.', codigo: 'body {\n  text-align: {{v}};\n}', controle: { tipo: 'ops', ops: ['left', 'center', 'right'], ini: 'left' }, alvo: (v) => v === 'center', ok: '`text-align` alinha: esquerda, centro ou direita.' },
      { tipo: 'lacuna', lang, pagina: comCor, instr: 'Complete: título com 48px e no centro.', codigo: 'h1 {\n  [[font-size|color|text-align]]: 48[[px|cm|;]];\n  text-align: [[center|48px|tomato]];\n}', dicas: ['Tamanho da letra em inglês: `font-size`.', 'A medida é em pixels: `px`.', 'Centro em inglês é `center`.'], ok: 'Grande e no centro!' },
      { tipo: 'digitar', lang, pagina: comCor, instr: 'Escreva o tamanho `50px`', inicial: 'h1 {\n  font-size: ‸;\n}', solucao: 'h1 {\n  font-size: 50px;\n}', pede: [[/h1 ?{[^}]*font-size ?: ?50px/i, 'Escreva 50px, tudo junto.']], ok: 'Título com 50 pixels!' },
    ] },
    { ganho: 'Você troca a fonte', telas: [
      { tipo: 'conceito', nome: 'FONTE', sub: 'font-family', anatomia: [['font-family:', 'o desenho da letra', RO], ['Verdana', 'nome da fonte', LA], [';', '', AZ]], oque: 'O desenho das letras.', serve: 'Para deixar o texto divertido, sério ou fácil de ler.', ex: 'a fonte que você escolhe no trabalho da escola.' },
      { tipo: 'mexer', lang, pagina: comCor, instr: 'Experimente três fontes diferentes.', codigo: 'body {\n  font-family: {{v}};\n}', controle: { tipo: 'ops', ops: ['serif', 'Verdana', 'monospace', 'cursive'], ini: 'serif' }, ok: 'Mesmo texto, outro jeito!' },
      { tipo: 'escolha', lang, instr: 'Qual regra põe o título no centro?', formato: 'codigo', ops: ['h1 { text-align: center; }', 'h1 { font-size: center; }', 'h1 { color: center; }'], ok: 'Isso! `text-align` cuida da posição.', erro: '`font-size` é tamanho e `color` é cor. Qual cuida da posição?' },
      { tipo: 'linha', lang, pagina: comCor, onde: ['60 px', 'O número e o `px` ficam juntos: `60px`.'], instr: 'O tamanho não funcionou. Toque na linha com erro.', codigo: 'h1 {\n  color: teal;\n  font-size: 60 px;\n  text-align: center;\n}', certa: 2, conserto: 'h1 {\n  color: teal;\n  font-size: 60px;\n  text-align: center;\n}', ok: 'Isso! O número e o `px` ficam juntos.', erro: 'Essa linha funcionou. Procure a do tamanho.' },
    ] },
    { ganho: 'Você cuida das letras sem ajuda', telas: [
      { tipo: 'montar', lang, pagina: H, instr: 'Monte: título com 60px e texto roxo.', linhas: ['h1 {', '  font-size: 60px;', '}', 'p { color: purple; }'], extras: ['  color: 60px;'], ok: 'Cada regra no seu lugar!', erro: 'O tamanho usa `font-size` e fica dentro das chaves do `h1`.' },
      { tipo: 'digitar', lang, pagina: comCor, instr: 'Ponha o título no centro: `center`', inicial: 'h1 {\n  ‸\n}', solucao: 'h1 {\n  text-align: center;\n}', pede: [[/h1 ?{[^}]*text-align ?: ?center/i, 'A propriedade é `text-align` e o valor é `center`.']], ok: 'Centralizado!' },
      { tipo: 'digitar', lang, pagina: comCor, instr: 'Deixe o texto (`p`) com `24px`', inicial: 'p {\n  ‸\n}', solucao: 'p {\n  font-size: 24px;\n}', pede: [[/p ?{[^}]*font-size ?: ?24px/i, 'Use `font-size: 24px;`']], ok: 'Texto bom de ler!' },
    ] },
    { ganho: 'Medalha: letras com estilo', telas: [
      { tipo: 'linha', lang, pagina: H, onde: ['purple', 'Faltou o `;` no fim da linha.'], instr: 'Nada mudou no título! Falta um sinal no fim de qual linha?', codigo: 'h1 {\n  color: purple\n  font-size: 60px;\n}', certa: 1, conserto: 'h1 {\n  color: purple;\n  font-size: 60px;\n}', ok: 'Isso! O `;` separa um pedido do outro.', erro: 'Toda linha de pedido termina com `;`' },
      { tipo: 'digitar', lang, pagina: H, meta: true, instr: 'Igual à meta: tudo no centro e título com `60px`', inicial: 'body {\n  ‸\n}\n‸', solucao: 'body {\n  text-align: center;\n}\nh1 {\n  font-size: 60px;\n}', pede: [[/body ?{[^}]*text-align ?: ?center/i, 'No `body`, use `text-align: center;`'], [/h1 ?{[^}]*font-size ?: ?60px/i, 'Falta a regra do `h1` com `font-size: 60px;`']], ok: 'Ficou com cara de site de verdade!' },
      { tipo: 'escolha', lang, instr: 'Um texto está difícil de ler no celular. O que você muda?', ops: ['Aumento o `font-size`', 'Apago o texto', 'Troco o `title`'], ok: 'Isso! Letra maior ajuda todo mundo.', erro: 'Qual opção mexe no tamanho da letra?' },
    ] },
  ] },

  { id: 'css3', nome: 'Caixas e bordas', sub: 'padding, border e margin', fases: [
    { ganho: 'Você enxerga a caixa de cada elemento', telas: [
      { tipo: 'cena', passos: [
        { arte: 'quadro', luz: 'foto', leg: 'Pense em um quadro na parede. No meio está a foto.' },
        { arte: 'quadro', luz: 'folga', leg: 'Em volta da foto tem uma **folga** por dentro.' },
        { arte: 'quadro', luz: 'moldura', leg: 'Depois vem a **moldura**.' },
        { arte: 'quadro', luz: 'fora', leg: 'E a **distância** até o quadro do lado.' },
        { arte: 'quadro', luz: 'folga', leg: 'Todo elemento da página é uma caixa assim!' },
      ] },
      { tipo: 'conceito', nome: 'A CAIXA', sub: 'padding, border e margin', arte: 'quadro', op: { luz: 'moldura' }, oque: '`padding`: folga por dentro. `border`: moldura. `margin`: distância por fora.', serve: 'Para dar espaço e contorno às partes da página.', ex: 'um botão tem folga em volta do texto.' },
      { tipo: 'mexer', lang, pagina: { html: '<button>Quero adotar</button>' }, instr: 'Aumente a folga por dentro até **30px**.', codigo: 'button {\n  background-color: gold;\n  padding: {{v}}px;\n}', controle: { tipo: 'slider', min: 0, max: 40, passo: 2, ini: 0, un: 'px', nome: 'Folga' }, alvo: (v) => v >= 30, ok: 'O botão cresceu, mas o texto não mudou.' },
      { tipo: 'escolha', lang, instr: 'O texto está grudado na borda, por dentro. O que aumentar?', ops: ['`padding`', '`margin`', '`font-family`'], ok: 'Isso! `padding` é a folga por **dentro**.', erro: 'Dentro ou fora? A folga de dentro é o…' },
    ] },
    { ganho: 'Você fez uma moldura', telas: [
      { tipo: 'conceito', nome: 'BORDA', sub: 'três informações', anatomia: [['border:', 'moldura', RO], ['5px', 'grossura', LA], ['solid', 'linha cheia', TE], ['tomato', 'cor', '#e5484d'], [';', '', AZ]], oque: 'A linha em volta da caixa.', como: 'Diga a grossura, o tipo de linha e a cor.', ex: '`solid` é linha cheia. `dashed` é tracejada.' },
      { tipo: 'lacuna', lang, pagina: comTexto, mao: true, instr: 'Ponha uma moldura na foto.', codigo: 'img {\n  [[border|padding|color]]: [[6px|tomato|solid]] solid [[tomato|6px|border]];\n}', dicas: ['Moldura em inglês é `border`.', 'Primeiro a grossura, em `px`.', 'Por último, a cor.'], ok: 'Foto emoldurada!' },
      { tipo: 'mexer', lang, pagina: comTexto, instr: 'Arredonde os cantos até **40px**.', codigo: 'img {\n  border: 6px solid tomato;\n  border-radius: {{v}}px;\n}', controle: { tipo: 'slider', min: 0, max: 85, passo: 5, ini: 0, un: 'px', nome: 'Canto redondo' }, alvo: (v) => v >= 40, ok: '`border-radius` arredonda os cantos.' },
      { tipo: 'digitar', lang, pagina: comTexto, instr: 'Arredonde os cantos: `20px`', inicial: 'img {\n  border: 6px solid tomato;\n  border-radius: ‸;\n}', solucao: 'img {\n  border: 6px solid tomato;\n  border-radius: 20px;\n}', pede: [[/border-radius ?: ?20px/i, 'Depois de `border-radius:` escreva 20px.']], ok: 'Cantos macios!' },
    ] },
    { ganho: 'Você separa dentro e fora', telas: [
      { tipo: 'mexer', lang, pagina: { html: '<button>Fotos</button><button>Adotar</button>', css: 'button { background-color: gold; }' }, instr: 'Afaste os botões: distância de **20px**.', codigo: 'button {\n  margin: {{v}}px;\n}', controle: { tipo: 'slider', min: 0, max: 30, passo: 2, ini: 0, un: 'px', nome: 'Distância' }, alvo: (v) => v >= 20, ok: '`margin` afasta um do outro, por **fora**.' },
      { tipo: 'escolha', lang, instr: 'Qual botão tem `padding` grande?', formato: 'pagina', ops: [{ html: '<button>Oi</button>', css: 'button{font-size:26px;padding:26px;background:gold}' }, { html: '<button>Oi</button>', css: 'button{font-size:26px;border:8px solid tomato;background:gold}' }, { html: '<button>Oi</button>', css: 'button{font-size:26px;margin:26px;background:gold}' }], ok: 'Isso! A folga está entre o texto e a borda.', erro: '`padding` é por dentro: o botão fica gordinho.' },
      { tipo: 'linha', lang, pagina: comTexto, onde: ['6px tomato', 'Faltou o tipo da linha: `solid`.'], instr: 'A moldura sumiu! Toque na linha com erro.', codigo: 'img {\n  border: 6px tomato;\n  border-radius: 20px;\n}', certa: 1, conserto: 'img {\n  border: 6px solid tomato;\n  border-radius: 20px;\n}', ok: 'Isso! Faltava o tipo de linha: `solid`.', erro: 'Procure a linha da moldura.' },
      { tipo: 'lacuna', lang, pagina: { html: '<h1>Pipoca</h1>\n<p>Oi!</p>' }, instr: 'Folga por dentro, distância por fora.', codigo: 'h1 {\n  background-color: gold;\n  [[padding|margin|border]]: 20px;\n  [[margin|padding|color]]: 30px;\n}', dicas: ['Primeiro a folga de **dentro**.', 'Agora a distância por **fora**.'], ok: 'Dentro é `padding`, fora é `margin`!' },
    ] },
    { ganho: 'Você cria caixas sem ajuda', telas: [
      { tipo: 'montar', lang, pagina: comTexto, instr: 'Monte: foto com moldura e canto redondo.', linhas: ['img {', '  border: 6px solid teal;', '  border-radius: 30px; }'], extras: ['  color: teal;'], ok: 'Moldura completa!', erro: 'Abra a regra da `img`. A moldura vem antes do canto redondo.' },
      { tipo: 'digitar', lang, pagina: { html: '<button>Quero adotar</button>', css: 'button { background-color: gold; }' }, instr: 'Dê uma folga de `20px` por dentro do botão.', inicial: 'button {\n  ‸\n}', solucao: 'button {\n  padding: 20px;\n}', pede: [[/padding ?: ?20px/i, 'A folga por dentro é `padding: 20px;`']], ok: 'Botão gostoso de tocar!' },
      { tipo: 'digitar', lang, pagina: comTexto, instr: 'Faça a borda da foto: `5px solid teal`', inicial: 'img {\n  ‸\n}', solucao: 'img {\n  border: 5px solid teal;\n}', pede: [[/border ?: ?5px solid teal/i, 'Escreva `border: 5px solid teal;`']], ok: 'Moldura feita à mão!' },
    ] },
    { ganho: 'Medalha: botão e foto com estilo', telas: [
      { tipo: 'linha', lang, pagina: { html: '<button>Quero adotar</button>' }, onde: ['border-radios', 'O certo é `border-radius`, com **us** no fim.'], instr: 'A borda ficou reta. Qual linha tem a palavra errada?', codigo: 'button {\n  padding: 20px;\n  border-radios: 20px;\n  background-color: gold;\n}', certa: 2, conserto: 'button {\n  padding: 20px;\n  border-radius: 20px;\n  background-color: gold;\n}', ok: 'Isso! É `border-radius`, com **us** no fim.', erro: 'Essa funcionou. Qual cuida do canto redondo?' },
      { tipo: 'digitar', lang, pagina: { html: '<button>Quero adotar</button>' }, meta: true, instr: 'Igual à meta: fundo `gold`, folga `20px`, canto `20px`', inicial: 'button {\n  ‸\n}', solucao: 'button {\n  background-color: gold;\n  padding: 20px;\n  border-radius: 20px;\n}', pede: [[/background-color ?: ?gold/i, 'Falta o fundo: `background-color: gold;`'], [/padding ?: ?20px/i, 'Falta a folga: `padding: 20px;`'], [/border-radius ?: ?20px/i, 'Falta o canto redondo: `border-radius: 20px;`']], ok: 'Um botão profissional!' },
      { tipo: 'escolha', lang, instr: 'Dois botões estão colados um no outro. O que usar?', ops: ['`margin`', '`padding`', '`color`'], ok: 'Isso! `margin` afasta por fora.', erro: 'O espaço é **entre** os botões, por fora.' },
    ] },
  ] },

  { id: 'css4', nome: 'Grupos e fileiras', sub: 'classe e flex', fases: [
    { ganho: 'Você sabe o que é uma classe', telas: [
      { tipo: 'cena', passos: [
        { arte: 'time', leg: 'Três amigos no parque. Quem é do time?' },
        { arte: 'time', camisa: 1, so: 1, leg: 'Quem é do time veste a camisa. O outro não.' },
        { arte: 'time', camisa: 1, so: 1, leg: 'No CSS, o time se chama **classe**. Só quem tem a classe recebe o visual.' },
      ] },
      { tipo: 'conceito', nome: 'CLASSE', sub: 'o nome do grupo', anatomia: [['<p class="time">', 'no HTML: entra no grupo', AZ], ['.time {', 'no CSS: o grupo, com ponto', RO]], oque: 'Um nome para um grupo de elementos.', como: 'No HTML, `class`. No CSS, um **ponto** antes do nome.', ex: '`.time` muda só quem é do time.' },
      { tipo: 'mexer', lang, pagina: time, mostraHtml: true, instr: 'Troque o seletor para pintar só o **time**.', codigo: '{{v}} {\n  background-color: gold;\n}', controle: { tipo: 'ops', ops: ['p', '.time'], ini: 'p' }, alvo: (v) => v === '.time', ok: 'Com `p`, todos. Com `.time`, só Bidu e Mel, que têm a classe.' },
      { tipo: 'escolha', lang: 'css', instr: 'Qual seletor pega a classe `time`?', formato: 'codigo', ops: ['.time { }', 'time { }', '<time> { }'], ok: 'Isso! O ponto avisa: é uma classe.', erro: 'No CSS, a classe começa com um ponto.' },
    ] },
    { ganho: 'Você usou uma classe', telas: [
      { tipo: 'lacuna', lang: 'html', pagina: { css: '.time {\n  background-color: gold;\n  padding: 10px;\n}' }, mao: true, instr: 'No HTML: ponha Mel no time.', codigo: '<p class="time">Bidu</p>\n<p>Gato Tom</p>\n<p [[class|src|href]]="[[time|gold|p]]">Mel</p>', dicas: ['O atributo do grupo é `class`.', 'O nome do grupo é `time`, igual ao do Bidu.'], ok: 'Mel vestiu a camisa do time!' },
      { tipo: 'lacuna', lang, pagina: time, instr: 'No CSS: vista o time.', codigo: '[[.time|time|p]] {\n  [[color|time|class]]: white;\n  background-color: teal;\n}', dicas: ['Classe no CSS começa com ponto.', 'Falta a cor da letra: `color`.'], ok: 'Só o time mudou!' },
      { tipo: 'digitar', lang, pagina: time, instr: 'Escreva o seletor da classe `time`', inicial: '‸ {\n  background-color: gold;\n}', solucao: '.time {\n  background-color: gold;\n}', pede: [[/\.time ?{/, 'Ponto e nome juntos: `.time`']], ok: 'Classe escolhida!' },
    ] },
    { ganho: 'Você põe as caixas lado a lado', telas: [
      { tipo: 'cena', passos: [
        { arte: 'fila', leg: 'As caixas da página ficam uma embaixo da outra.' },
        { arte: 'fila', flex: 1, leg: 'Com `display: flex`, elas ficam **lado a lado**.' },
      ] },
      { tipo: 'conceito', nome: 'FLEX', sub: 'lado a lado', anatomia: [['div {', 'a caixa de fora', AZ], ['display: flex;', 'fila lado a lado', RO], ['gap: 10px;', 'espaço entre eles', LA], ['}', '', AZ]], oque: 'Um jeito de enfileirar as caixas.', como: 'Vai na caixa **de fora**. A tag `div` é uma caixa que guarda outras.', ex: 'as fotos lado a lado em uma galeria.' },
      { tipo: 'mexer', lang, pagina: fila, instr: 'Coloque os amigos lado a lado.', codigo: 'div {\n  display: {{v}};\n}', controle: { tipo: 'ops', ops: ['block', 'flex'], ini: 'block' }, alvo: (v) => v === 'flex', ok: 'Em fila! `block` empilha, `flex` põe lado a lado.' },
      { tipo: 'mexer', lang, pagina: fila, instr: 'Aumente o espaço entre eles até **30px**.', codigo: 'div {\n  display: flex;\n  gap: {{v}}px;\n}', controle: { tipo: 'slider', min: 0, max: 40, passo: 2, ini: 0, un: 'px', nome: 'Espaço' }, alvo: (v) => v >= 30, ok: '`gap` é o espaço entre as caixas da fila.' },
    ] },
    { ganho: 'Você organiza a página sem ajuda', telas: [
      { tipo: 'montar', lang, pagina: fila, instr: 'Monte a fileira, com espaço entre os amigos.', linhas: ['div {', '  display: flex;', '  gap: 20px; }'], extras: ['  color: flex;'], ok: 'Fileira montada!', erro: 'Primeiro ligue o `flex`, depois o espaço `gap`.' },
      { tipo: 'digitar', lang, pagina: fila, instr: 'Coloque lado a lado com `flex`', inicial: 'div {\n  ‸\n}', solucao: 'div {\n  display: flex;\n}', pede: [[/div ?{[^}]*display ?: ?flex/i, 'Escreva `display: flex;`']], ok: 'Lado a lado, sem ajuda!' },
      { tipo: 'digitar', lang, pagina: time, instr: 'Deixe a letra da classe `time` em `tomato`', inicial: '‸', solucao: '.time {\n  color: tomato;\n}', pede: [[/\.time ?{/, 'Comece com o ponto: `.time {`'], [/\.time ?{[^}]*color ?: ?tomato/i, 'Dentro das chaves: `color: tomato;`']], ok: 'Regra completa com classe!' },
    ] },
    { ganho: 'Medalha: página do Pipoca vestida', telas: [
      { tipo: 'linha', lang, pagina: time, onde: ['time', 'Faltou o ponto antes do nome da classe: `.time`'], instr: 'O time ficou sem cor. Toque na linha com erro.', codigo: 'time {\n  background-color: gold;\n}\nh1 {\n  color: teal;\n}', certa: 0, conserto: '.time {\n  background-color: gold;\n}\nh1 {\n  color: teal;\n}', ok: 'Isso! Faltava o ponto da classe.', erro: 'O que vem antes do nome de uma classe?' },
      { tipo: 'digitar', lang, pagina: fila, meta: true, instr: 'Igual à meta: lado a lado, espaço de `20px` e título `tomato`', inicial: 'div {\n  ‸\n}\n‸', solucao: 'div {\n  display: flex;\n  gap: 20px;\n}\nh2 {\n  color: tomato;\n}', pede: [[/div ?{[^}]*display ?: ?flex/i, 'No `div`, use `display: flex;`'], [/div ?{[^}]*gap ?: ?20px/i, 'No `div`, falta `gap: 20px;`'], [/h2 ?{[^}]*color ?: ?tomato/i, 'Falta a regra do `h2` com `color: tomato;`']], ok: 'Página organizada e bonita!' },
      { tipo: 'cena', passos: [
        { arte: 'paginas', css: 1, leg: 'A página do Pipoca está montada e vestida.' },
        { arte: 'campainha', leg: 'Mas ela ainda não reage. Você toca no botão… e nada.' },
        { arte: 'campainha', toca: 1, leg: 'No próximo módulo, o **JavaScript** faz a página responder!' },
      ] },
    ] },
  ] },
];
