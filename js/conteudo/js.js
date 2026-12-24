/* js.js — Módulo 3: JavaScript faz a página agir. 4 unidades x 5 fases.
 * `teste`: [cliques até aqui, seletor, o que o texto deve ter, mensagem se não tiver]. */
import { HTML, CSS } from './paginas.js';
const AZ = '#3b82f6', LA = '#e8590c', TE = '#0097a7', RO = '#8b5cf6';
const lang = 'js', V = { html: HTML.viva, css: CSS.caixa }, B = { html: HTML.bola, css: CSS.caixa };
/* da unidade 2 em diante, a linha do `fala` já vem pronta no topo do código */
const FALA = 'let fala = document.getElementById("fala");';
const VF = { ...V, js: FALA }, BF = { ...B, js: FALA };
const POE = 'document.getElementById("fala").textContent';
const au = `function fazerCarinho() {\n  ${POE} = "Au au!";\n}`;
const conta = `let carinhos = 0;\nfunction fazerCarinho() {\n  carinhos = carinhos + 1;\n  fala.textContent = carinhos;\n}`;
const humor = (n, a = 'Estou feliz!', b = 'Quero mais!') => `let carinhos = 0;\nfunction fazerCarinho() {\n  carinhos = carinhos + 1;\n  if (carinhos > ${n}) {\n    fala.textContent = "${a}";\n  } else {\n    fala.textContent = "${b}";\n  }\n}`;
const lanca = (n, x = '⚽') => `function jogarBola() {\n  for (let i = 0; i < ${n}; i++) {\n    fala.textContent += "${x}";\n  }\n}`;

export const UNIDADES_JS = [
  { id: 'js1', nome: 'A página responde', sub: 'clique, função e id', fases: [
    { ganho: 'Você sabe o que acontece no clique', telas: [
      { tipo: 'cena', passos: [
        { arte: 'campainha', leg: 'Uma campainha parada. Nada acontece.' },
        { arte: 'campainha', toca: 1, leg: 'Você toca, e o Pipoca vem correndo e late!' },
        { arte: 'campainha', toca: 1, leg: 'O toque é o **evento**. O latido é a **ação**.' },
        { arte: 'celular', mao: 1, leg: 'Na página é igual: tocar no botão é um evento. O **JavaScript** faz a ação.' },
      ] },
      { tipo: 'usar', lang, pagina: V, instr: 'Toque no botão e veja a fala mudar.', codigo: au, vezes: 1, ok: 'Agora o botão funciona! Viu a linha acender?' },
      { tipo: 'conceito', nome: 'FUNÇÃO', sub: 'um grupo de comandos com nome', anatomia: [['function', 'crie uma função', RO], ['fazerCarinho()', 'o nome dela', AZ], ['{ … }', 'os comandos', LA]], oque: 'Comandos guardados com um nome.', como: 'Ela fica esperando. Só roda quando alguém **chama** o nome.', ex: 'o botão chama `fazerCarinho()` quando é tocado.' },
      { tipo: 'escolha', lang, instr: 'O que faz a função começar?', codigo: '// no HTML:\n// <button onclick="fazerCarinho()">\n' + au, ops: ['O clique no botão', 'A cor do botão', 'O título da página'], ok: 'Isso! `onclick` quer dizer “ao clicar”.', erro: 'Leia `onclick`: on = ao, click = clicar.' },
    ] },
    { ganho: 'Você mudou um texto com JavaScript', telas: [
      { tipo: 'conceito', nome: 'MUDAR UM TEXTO', sub: 'id e textContent', anatomia: [['getElementById("fala")', 'ache o elemento "fala"', AZ], ['.textContent', 'o texto dele', RO], ['= "Au au!"', 'passa a ser', LA]], oque: 'Um comando que troca o texto da página.', como: '`id` é o nome único do elemento. `document` é a página.', ex: 'no HTML, `<p id="fala">` é o balão de fala do Pipoca.' },
      { tipo: 'montar', lang, pagina: V, mao: true, clicar: 1, instr: 'Monte a função que faz o Pipoca latir.', linhas: ['function fazerCarinho() {', `  ${POE} = "Au au!";`, '}'], ok: 'O botão chamou a função, e ele latiu!', erro: 'Primeiro o nome da função, depois o comando, e a chave que fecha.' },
      { tipo: 'lacuna', lang, pagina: V, clicar: 1, instr: 'Complete para ele falar `Oba!`', codigo: 'function [[fazerCarinho|fala|Oba]]() {\n  document.getElementById("[[fala|Oba!|button]]").textContent = [["Oba!"|Oba!|fala]];\n}', dicas: ['É o mesmo nome que está no botão.', 'O `id` do parágrafo é `fala`.', 'Texto no JavaScript fica entre aspas.'], ok: 'Oba! Texto sempre entre aspas.' },
      { tipo: 'digitar', lang, pagina: V, instr: 'Faça o Pipoca falar `Au au!`', inicial: `function fazerCarinho() {\n  ${POE} = "‸";\n}`, solucao: au, pede: [[/= ?"\s*au au\W*"/i, 'Escreva Au au! entre as aspas.']], teste: [[1, '#fala', /au au/i, 'A fala não mudou. Confira o texto entre as aspas.']], ok: 'Você programou o Pipoca!' },
    ] },
    { ganho: 'Você faz ações diferentes', telas: [
      { tipo: 'mexer', lang, pagina: V, instr: 'Troque a cor. Depois toque no botão da página.', codigo: 'function fazerCarinho() {\n  document.body.style.backgroundColor = "{{v}}";\n}', controle: { tipo: 'cores', ops: ['white', 'gold', 'lightblue', 'pink'], ini: 'white' }, alvo: (v) => v !== 'white', ok: 'O JavaScript também muda o visual!' },
      { tipo: 'escolha', lang, instr: 'O que aparece depois do clique?', codigo: `function fazerCarinho() {\n  ${POE} = "Oi!";\n  ${POE} = "Tchau!";\n}`, ops: ['Tchau!', 'Oi!', 'Oi! Tchau!'], ok: 'Isso! Os comandos rodam em ordem. O último troca o texto de novo.', erro: 'Siga linha por linha. Qual comando roda por último?' },
      { tipo: 'linha', lang, pagina: V, clicar: 1, onde: ['"Au au!;', 'Faltou fechar as aspas depois de `Au au!`'], instr: 'O botão não faz nada. Falta uma aspa em qual linha?', codigo: `function fazerCarinho() {\n  ${POE} = "Au au!;\n}`, certa: 1, conserto: au, ok: 'Isso! As aspas andam em dupla.', erro: 'Procure a linha que tem texto.' },
      { tipo: 'digitar', lang, pagina: V, instr: 'Invente uma fala para o Pipoca.', inicial: `function fazerCarinho() {\n  ${POE} = ‸;\n}`, solucao: `function fazerCarinho() {\n  ${POE} = "Quero biscoito";\n}`, pede: [[/= ?("[^"]+"|'[^']+')/, 'A fala precisa ficar entre aspas: `"assim"`.']], teste: [[1, '#fala', /[^.\s]/, 'A fala ficou vazia. Escreva algo entre as aspas.']], ok: 'Ele falou o que você mandou!' },
    ] },
    { ganho: 'Você cria uma função sem ajuda', telas: [
      { tipo: 'montar', lang, pagina: V, clicar: 1, instr: 'Monte: primeiro ele late, depois o fundo fica dourado.', linhas: ['function fazerCarinho() {', `  ${POE} = "Au au!";`, '  document.body.style.backgroundColor = "gold";', '}'], extras: ['  Au au!'], ok: 'Um clique, duas ações!', erro: 'Os dois comandos ficam dentro da função, na ordem do pedido.' },
      { tipo: 'digitar', lang, pagina: V, instr: 'Dê o nome certo para a função. Ele está no botão: `fazerCarinho`', inicial: `function ‸() {\n  ${POE} = "Au au!";\n}`, solucao: au, pede: [[/function fazerCarinho ?\(\)/, 'O nome é fazerCarinho, com C maiúsculo e sem espaço.']], teste: [[1, '#fala', /au au/i, 'O botão não achou a função. Confira o nome.']], ok: 'O botão encontrou a função!' },
      { tipo: 'digitar', lang, pagina: V, instr: 'Complete o comando para ele falar `Oi!`', inicial: 'function fazerCarinho() {\n  document.getElementById("fala")‸\n}', solucao: `function fazerCarinho() {\n  ${POE} = "Oi!";\n}`, pede: [[/\.textContent/, 'Falta `.textContent`, que é o texto do elemento.'], [/\.textContent ?= ?["']\s*oi\W*["']/i, 'Depois: `= "Oi!";`']], teste: [[1, '#fala', /oi/i, 'A fala não mudou para Oi!']], ok: 'Comando inteiro, sem ajuda!' },
    ] },
    { ganho: 'Medalha: página que responde', telas: [
      { tipo: 'linha', lang, pagina: V, clicar: 1, onde: ['fazercarinho', 'O botão chama `fazerCarinho`, com **C** maiúsculo.'], instr: 'O botão chama `fazerCarinho`, mas nada acontece. Qual linha está errada?', codigo: `function fazercarinho() {\n  ${POE} = "Au au!";\n}`, certa: 0, conserto: au, ok: 'Isso! Letra maiúscula e minúscula fazem diferença.', erro: 'Compare o nome da função com o nome no botão.' },
      { tipo: 'digitar', lang, pagina: V, instr: 'Escreva a função inteira: ela faz a fala virar `Oba!`', inicial: '// o botão chama fazerCarinho()\n// o parágrafo tem id "fala"\n‸', solucao: `// o botão chama fazerCarinho()\n// o parágrafo tem id "fala"\nfunction fazerCarinho() {\n  ${POE} = "Oba!";\n}`, pede: [[/function fazerCarinho ?\( ?\) ?{/, 'Comece com `function fazerCarinho() {`'], [/getElementById\(["']fala["']\)/, 'Ache a fala: `document.getElementById("fala")`'], [/textContent ?= ?["'][^"']+["']/, 'Troque o texto: `.textContent = "Oba!";`']], teste: [[1, '#fala', /oba/i, 'A fala precisa virar Oba!']], ok: 'Função completa, do zero!' },
      { tipo: 'escolha', lang, instr: 'Quem faz o quê na página?', ops: ['HTML monta, CSS veste, JavaScript faz agir', 'CSS monta, HTML faz agir, JavaScript veste', 'JavaScript monta, HTML veste, CSS faz agir'], ok: 'Isso! Os três trabalham juntos.', erro: 'Lembre dos módulos: o HTML veio primeiro e montou tudo.' },
    ] },
  ] },

  { id: 'js2', nome: 'Guardar e contar', sub: 'variáveis e contas', fases: [
    { ganho: 'Você sabe o que é uma variável', telas: [
      { tipo: 'cena', passos: [
        { arte: 'pote', n: 2, leg: 'Um pote com uma etiqueta: **biscoitos**. Dentro, 2.' },
        { arte: 'pote', n: 3, leg: 'Coloquei mais um. A etiqueta é a mesma, o valor mudou: 3.' },
        { arte: 'pote', n: 4, leg: 'Mais um: 4. O nome fica, o **valor** muda.' },
        { arte: 'pote', n: 4, leg: 'No código, esse pote com nome se chama **variável**.' },
      ] },
      { tipo: 'conceito', nome: 'VARIÁVEL', sub: 'uma caixa com nome', anatomia: [['let', 'crie', RO], ['carinhos', 'nome da caixa', AZ], ['= 0;', 'valor guardado', LA]], oque: 'Uma caixa com nome que guarda um valor.', como: '`let` cria a caixa. O `=` coloca o valor dentro.', ex: 'os pontos de um jogo ficam em uma variável.' },
      { tipo: 'conceito', nome: 'UM ATALHO', sub: 'a caixa também guarda um elemento', anatomia: [['let fala', 'a caixa', AZ], ['=', 'guarda', RO], ['document.getElementById("fala")', 'o parágrafo da página', LA]], oque: 'Uma variável também guarda um elemento da página.', como: 'Depois basta escrever `fala.textContent`. Bem mais curto!', ex: 'essa linha já vem pronta no topo do código.' },
      { tipo: 'usar', lang, pagina: VF, vars: ['carinhos'], instr: 'Faça 3 carinhos e olhe a caixa da variável.', codigo: conta, vezes: 3, ok: 'A cada clique, o valor da caixa aumentou 1!' },
      { tipo: 'escolha', lang, instr: 'Que valor está guardado em `biscoitos`?', codigo: 'let biscoitos = 5;', ops: ['5', 'biscoitos', 'let'], ok: 'Isso! O valor vem depois do `=`.', erro: 'Olhe o que está depois do `=`.' },
    ] },
    { ganho: 'Você montou um contador', telas: [
      { tipo: 'conceito', nome: 'SOMAR 1', sub: 'mudar o valor da caixa', anatomia: [['carinhos', 'a caixa recebe', AZ], ['=', '', RO], ['carinhos + 1', 'o valor que tinha, mais 1', LA]], oque: 'Um comando que aumenta o valor em 1.', como: 'Primeiro faz a conta da direita. Depois guarda na caixa.', ex: 'tinha 2, faz 2 + 1, guarda 3.' },
      { tipo: 'lacuna', lang, pagina: VF, vars: ['carinhos'], clicar: 2, mao: true, instr: 'Complete o contador de carinhos.', codigo: `[[let|function|if]] carinhos = [[0|"zero"|let]];\nfunction fazerCarinho() {\n  carinhos = carinhos [[+|=|:]] 1;\n  fala.textContent = [[carinhos|"carinhos"|let]];\n}`, dicas: ['Para criar a variável, use `let`.', 'No começo, nenhum carinho: 0.', 'Vamos somar 1.', 'Sem aspas é a variável. Com aspas é só a palavra.'], ok: 'Cada clique soma 1!' },
      { tipo: 'digitar', lang, pagina: VF, vars: ['carinhos'], instr: 'Escreva o que falta para somar 1.', inicial: `let carinhos = 0;\nfunction fazerCarinho() {\n  carinhos = carinhos ‸;\n  fala.textContent = carinhos;\n}`, solucao: conta, pede: [[/carinhos = carinhos ?\+ ?1/, 'Escreva + 1']], teste: [[2, '#fala', /^2$/, 'Depois de 2 carinhos, o valor precisa ser 2.']], ok: 'Contador funcionando!' },
    ] },
    { ganho: 'Você junta texto com variável', telas: [
      { tipo: 'mexer', lang, pagina: VF, vars: ['carinhos'], instr: 'Some de **5 em 5**. Depois toque no botão da página.', codigo: conta.replace('+ 1', '+ {{v}}'), controle: { tipo: 'ops', ops: ['1', '2', '5'], ini: '1' }, alvo: (v) => v === '5', ok: 'Agora cada carinho vale 5!' },
      { tipo: 'conceito', nome: 'JUNTAR TEXTO', sub: 'o + também cola', anatomia: [['"Carinhos: "', 'texto, com aspas', LA], ['+', 'cola', RO], ['carinhos', 'variável, sem aspas', AZ]], oque: 'O `+` cola um texto em um valor.', serve: 'Para mostrar uma frase com o número junto.', ex: 'se `carinhos` vale 3, aparece: Carinhos: 3' },
      { tipo: 'escolha', lang, instr: 'O que aparece na página?', codigo: `let pontos = 7;\nfala.textContent = "Pontos: " + pontos;`, ops: ['Pontos: 7', 'Pontos: pontos', '7 Pontos'], ok: 'Isso! Texto entre aspas, e depois o valor da caixa.', erro: '`pontos` está sem aspas, então mostra o **valor** da caixa.' },
      { tipo: 'digitar', lang, pagina: VF, vars: ['carinhos'], instr: 'Mostre a frase `Carinhos: ` com o número.', inicial: `let carinhos = 0;\nfunction fazerCarinho() {\n  carinhos = carinhos + 1;\n  fala.textContent = "‸" + carinhos;\n}`, solucao: conta.replace('= carinhos;\n}', '= "Carinhos: " + carinhos;\n}'), pede: [[/["']\s*carinhos ?:? ?["'] ?\+ ?carinhos/i, 'Escreva Carinhos: entre as aspas.']], teste: [[3, '#fala', /carinhos ?:? ?3/i, 'Depois de 3 toques deve aparecer Carinhos: 3']], ok: 'Texto e número juntos!' },
    ] },
    { ganho: 'Você usa variáveis sem ajuda', telas: [
      { tipo: 'montar', lang, pagina: VF, vars: ['carinhos'], clicar: 2, instr: 'Monte o contador completo.', linhas: ['let carinhos = 0;', 'function fazerCarinho() {', '  carinhos = carinhos + 1;', `  fala.textContent = carinhos;`, '}'], ok: 'Contador montado sem ajuda!', erro: 'Crie a caixa primeiro. Dentro da função: some e depois mostre.' },
      { tipo: 'digitar', lang, pagina: VF, vars: ['carinhos'], instr: 'Crie a variável `carinhos` com valor `10`', inicial: `‸\nfunction fazerCarinho() {\n  carinhos = carinhos + 1;\n  fala.textContent = carinhos;\n}`, solucao: conta.replace('= 0', '= 10'), pede: [[/let carinhos ?= ?10/, 'Use `let carinhos = 10;`']], teste: [[1, '#fala', /^11$/, 'Começando em 10, o primeiro carinho leva para 11.']], ok: 'Começou em 10 e foi para 11!' },
      { tipo: 'escolha', lang, instr: 'Quanto vale `x` no fim?', codigo: 'let x = 2;\nx = x + 1;\nx = x + 1;', ops: ['4', '3', '2'], ok: 'Isso! 2, depois 3, depois 4.', erro: 'Siga linha por linha e anote o valor da caixa.' },
    ] },
    { ganho: 'Medalha: contador de carinhos', telas: [
      { tipo: 'linha', lang, pagina: VF, vars: ['carinhos'], clicar: 2, onde: ['0 + 1', 'Aqui a conta é sempre 0 + 1. O certo é `carinhos + 1`.'], instr: 'O contador fica sempre em 1! Qual linha está errada?', codigo: `let carinhos = 0;\nfunction fazerCarinho() {\n  carinhos = 0 + 1;\n  fala.textContent = carinhos;\n}`, certa: 2, conserto: conta, ok: 'Isso! Precisa somar ao valor que a caixa **já tem**.', erro: 'Qual linha faz a conta?' },
      { tipo: 'digitar', lang, pagina: BF, vars: ['pontos'], instr: 'Crie um placar: `pontos` começa em `0` e cada toque soma `10`', inicial: `‸\nfunction jogarBola() {\n  ‸\n  fala.textContent = pontos;\n}`, solucao: `let pontos = 0;\nfunction jogarBola() {\n  pontos = pontos + 10;\n  fala.textContent = pontos;\n}`, pede: [[/let pontos ?= ?0/, 'Crie a variável no começo: `let pontos = 0;`'], [/pontos ?(= ?pontos ?\+|\+=) ?10/, 'Dentro da função: `pontos = pontos + 10;`']], teste: [[2, '#fala', /^20$/, 'Depois de 2 toques, o placar deve mostrar 20.']], ok: 'Um placar de jogo feito por você!' },
      { tipo: 'escolha', lang, instr: 'Qual destas coisas de um jogo é uma **variável**?', ops: ['A pontuação, que muda durante o jogo', 'O nome na capa do jogo', 'A caixa de papelão do jogo'], ok: 'Isso! Ela tem um nome e o valor muda.', erro: 'Variável é o que **varia**, o que muda.' },
    ] },
  ] },

  { id: 'js3', nome: 'Tomar decisões', sub: 'if e else', fases: [
    { ganho: 'Você entendeu o “se… senão…”', telas: [
      { tipo: 'cena', passos: [
        { arte: 'chuva', chove: 1, leg: '**Se** está chovendo, o Pipoca abre o guarda-chuva.' },
        { arte: 'chuva', leg: '**Senão**, ele só passeia.' },
        { arte: 'chuva', chove: 1, leg: 'Uma pergunta, dois caminhos. Só **um** deles acontece.' },
        { arte: 'chuva', leg: 'No código, “se” é `if` e “senão” é `else`.' },
      ] },
      { tipo: 'conceito', nome: 'SE… SENÃO…', sub: 'if e else', anatomia: [['if', 'se', RO], ['(carinhos > 3)', 'a pergunta', AZ], ['{ feliz }', 'se for verdade', TE], ['else { triste }', 'senão', LA]], oque: 'Um comando com dois caminhos.', como: 'O computador testa a pergunta e segue só um caminho.', ex: '`>` quer dizer **maior que**. `<` quer dizer **menor que**.' },
      { tipo: 'usar', lang, pagina: VF, vars: ['carinhos'], instr: 'Toque até o Pipoca ficar feliz. Veja qual linha acende.', codigo: humor(3), vezes: 4, ok: 'Com 4 carinhos, `4 > 3` é verdade. Ele mudou de caminho!' },
      { tipo: 'escolha', lang, instr: '`carinhos` vale 2. Qual fala aparece?', codigo: `if (carinhos > 3) {\n  fala.textContent = "Estou feliz!";\n} else {\n  fala.textContent = "Quero mais!";\n}`, ops: ['Quero mais!', 'Estou feliz!', 'As duas'], ok: 'Isso! 2 não é maior que 3, então vai para o `else`.', erro: '2 é maior que 3?' },
    ] },
    { ganho: 'Você montou uma decisão', telas: [
      { tipo: 'lacuna', lang, pagina: VF, vars: ['carinhos'], clicar: 3, mao: true, instr: 'Complete: com mais de 2 carinhos, ele fica feliz.', codigo: humor(2).replace('if (carinhos > 2)', '[[if|let|else]] (carinhos [[>|<|=]] 2)').replace('} else {', '} [[else|if|function]] {'), dicas: ['“Se” em inglês é `if`.', '“Mais de” é maior que: `>`', '“Senão” em inglês é `else`.'], ok: 'No terceiro carinho, ele ficou feliz!' },
      { tipo: 'montar', lang, pagina: { ...V, js: FALA + '\nlet carinhos = 5;' }, clicar: 1, instr: 'Monte a decisão.', linhas: ['function fazerCarinho() {', '  if (carinhos > 3) {', `    fala.textContent = "Feliz!";`, '  } else {', `    fala.textContent = "Triste";`, '  }', '}'], ok: '`carinhos` vale 5, e 5 é maior que 3: feliz!', erro: 'Dentro da função: se, feliz, senão, triste, fecha.' },
      { tipo: 'digitar', lang, pagina: VF, vars: ['carinhos'], instr: 'Escreva a pergunta: `carinhos` é maior que `2`?', inicial: humor(2).replace('carinhos > 2', '‸'), solucao: humor(2), pede: [[/if ?\( ?carinhos ?> ?2 ?\)/, 'Dentro dos parênteses: `carinhos > 2`']], teste: [[2, '#fala', /mais/i, 'Com 2 carinhos ainda é “Quero mais!”.'], [3, '#fala', /feliz/i, 'Com 3 carinhos deveria ficar feliz.']], ok: 'A decisão funcionou!' },
    ] },
    { ganho: 'Você muda a pergunta', telas: [
      { tipo: 'mexer', lang, pagina: VF, vars: ['carinhos'], instr: 'Deixe o Pipoca **difícil** de agradar: mais de 5 carinhos.', codigo: humor('{{v}}'), controle: { tipo: 'slider', min: 0, max: 8, passo: 1, ini: 1, nome: 'Número da pergunta' }, alvo: (v) => v > 4, ok: 'Mudou o número, mudou a regra!' },
      { tipo: 'conceito', nome: 'É IGUAL?', sub: 'comparar com ===', anatomia: [['carinhos', 'o valor da caixa', AZ], ['===', 'é igual a?', RO], ['10', 'número', LA]], oque: 'Uma pergunta: os dois valores são iguais?', como: '`===` **pergunta**. Um `=` sozinho **guarda**.', ex: '`if (carinhos === 10)` só vale no décimo carinho.' },
      { tipo: 'escolha', lang, instr: 'Qual **pergunta** se `pontos` é igual a 10?', formato: 'codigo', ops: ['if (pontos === 10)', 'if (pontos = 10)', 'let pontos = 10;'], ok: 'Isso! Três sinais para perguntar.', erro: 'Um `=` só coloca o valor na caixa.' },
      { tipo: 'linha', lang, pagina: VF, vars: ['carinhos'], clicar: 3, onde: ['<', 'O sinal está ao contrário. O certo é `>` (maior que).'], instr: 'Ele começa feliz e depois fica pedindo mais. Qual linha está trocada?', codigo: humor(2).replace('> 2', '< 2'), certa: 3, conserto: humor(2), ok: 'Isso! O sinal estava ao contrário.', erro: 'Procure a linha da pergunta.' },
    ] },
    { ganho: 'Você programa decisões sem ajuda', telas: [
      { tipo: 'digitar', lang, pagina: VF, vars: ['carinhos'], instr: 'Escreva a palavra que falta: “senão”.', inicial: humor(1).replace('else', '‸'), solucao: humor(1), pede: [[/} ?else ?{/, '“Senão” em inglês é `else`.']], teste: [[2, '#fala', /feliz/i, 'Com 2 carinhos deveria ficar feliz.']], ok: 'Os dois caminhos estão prontos!' },
      { tipo: 'digitar', lang, pagina: BF, vars: ['pontos'], instr: 'Escreva a pergunta: `pontos` é igual a `3`?', inicial: `let pontos = 0;\nfunction jogarBola() {\n  pontos = pontos + 1;\n  if (‸) {\n    fala.textContent = "Venceu!";\n  } else {\n    fala.textContent = "Continue!";\n  }\n}`, solucao: `let pontos = 0;\nfunction jogarBola() {\n  pontos = pontos + 1;\n  if (pontos === 3) {\n    fala.textContent = "Venceu!";\n  } else {\n    fala.textContent = "Continue!";\n  }\n}`, pede: [[/if ?\( ?pontos ?={2,3} ?3 ?\)/, 'Para perguntar se é igual: `pontos === 3`']], teste: [[2, '#fala', /continue/i, 'Com 2 pontos ainda é “Continue!”.'], [3, '#fala', /venceu/i, 'Com 3 pontos deveria aparecer “Venceu!”.']], ok: 'Seu jogo já sabe quem venceu!' },
      { tipo: 'escolha', lang, instr: '`idade` vale 12. Qual pergunta é **verdadeira**?', formato: 'codigo', ops: ['idade > 10', 'idade < 10', 'idade === 10'], ok: 'Isso! 12 é maior que 10.', erro: 'Troque `idade` por 12 e leia cada uma.' },
    ] },
    { ganho: 'Medalha: página que decide', telas: [
      { tipo: 'linha', lang, pagina: VF, vars: ['carinhos'], clicar: 1, onde: ['se', 'O JavaScript não entende `se`. O comando é `if`.'], instr: 'A página parou: uma linha usa a palavra errada. Qual?', codigo: humor(2).replace('if (', 'se ('), certa: 3, conserto: humor(2), ok: 'Isso! O JavaScript só entende `if`.', erro: 'Procure uma palavra em português no lugar do comando.' },
      { tipo: 'digitar', lang, pagina: BF, vars: ['pontos'], instr: 'Com mais de `2` pontos aparece `Campeão`. Senão, `Tente mais`', inicial: `let pontos = 0;\nfunction jogarBola() {\n  pontos = pontos + 1;\n  ‸\n    fala.textContent = "Campeão";\n  ‸\n    fala.textContent = "Tente mais";\n  ‸\n}`, solucao: `let pontos = 0;\nfunction jogarBola() {\n  pontos = pontos + 1;\n  if (pontos > 2) {\n    fala.textContent = "Campeão";\n  } else {\n    fala.textContent = "Tente mais";\n  }\n}`, pede: [[/if ?\( ?pontos ?> ?2 ?\) ?{/, 'Comece com `if (pontos > 2) {`'], [/} ?else ?{/, 'Entre as duas falas: `} else {`']], teste: [[2, '#fala', /tente/i, 'Com 2 pontos ainda é “Tente mais”.'], [3, '#fala', /campe/i, 'Com 3 pontos deveria aparecer “Campeão”.']], ok: 'Decisão completa, escrita por você!' },
      { tipo: 'escolha', lang, instr: 'Um jogo mostra “Fim” quando as vidas acabam. Qual pergunta ele faz?', formato: 'codigo', ops: ['if (vidas === 0)', 'if (vidas > 0)', 'let vidas = 0;'], ok: 'Isso! Vidas igual a zero: fim de jogo.', erro: 'Acabou quer dizer que vidas é igual a…' },
    ] },
  ] },

  { id: 'js4', nome: 'Repetir sem cansar', sub: 'o comando for', fases: [
    { ganho: 'Você entendeu a repetição', telas: [
      { tipo: 'cena', passos: [
        { arte: 'bola', n: 1, leg: 'Jogar a bola uma vez: um comando.' },
        { arte: 'bola', n: 3, leg: 'Jogar três vezes: escrever o comando três vezes? Cansa!' },
        { arte: 'bola', n: 3, leg: 'Melhor dizer: **repita 3 vezes**. Isso é uma **repetição**.' },
      ] },
      { tipo: 'usar', lang, pagina: BF, instr: 'Toque no botão e conte quantas vezes a linha acende.', codigo: lanca(3), vezes: 1, ok: 'Um comando escrito, três bolas na tela! (`+=` acrescenta no fim do texto.)' },
      { tipo: 'conceito', nome: 'REPETIÇÃO', sub: 'o comando for', anatomia: [['for (', 'repita', RO], ['let i = 0;', 'comece em 0', AZ], ['i < 3;', 'enquanto for menor que 3', TE], ['i++)', 'some 1', LA]], oque: 'Um comando que repete outros comandos.', como: 'Ele conta: 0, 1, 2. São 3 voltas. No 3, para.', ex: '`i` é o contador de voltas.' },
      { tipo: 'escolha', lang, instr: 'Quantas estrelas aparecem?', codigo: `for (let i = 0; i < 5; i++) {\n  fala.textContent += "★";\n}`, ops: ['5', '4', '6'], ok: 'Isso! 0, 1, 2, 3, 4: cinco voltas.', erro: 'Conte as voltas: 0, 1, 2, 3, 4.' },
    ] },
    { ganho: 'Você montou uma repetição', telas: [
      { tipo: 'mexer', lang, pagina: BF, instr: 'Faça a repetição dar **8 voltas**. Depois toque no botão.', codigo: lanca('{{v}}'), controle: { tipo: 'slider', min: 1, max: 12, passo: 1, ini: 2, nome: 'Voltas' }, alvo: (v) => v === 8, ok: 'Um número mudou. O computador faz o resto!' },
      { tipo: 'lacuna', lang, pagina: BF, clicar: 1, mao: true, instr: 'Complete para jogar 4 bolas.', codigo: lanca(4).replace('for (let i = 0; i < 4; i++)', '[[for|if|let]] (let i = [[0|4|i]]; i < [[4|0|i]]; [[i++|i|4]])'), dicas: ['O comando de repetir é `for`.', 'A contagem começa em 0.', 'Queremos 4 voltas.', 'A cada volta, some 1: `i++`'], ok: 'Quatro bolas com um comando!' },
      { tipo: 'digitar', lang, pagina: BF, instr: 'Escreva o número para dar `6` voltas.', inicial: lanca('‸'), solucao: lanca(6), pede: [[/i ?< ?6/, 'Depois do `<` escreva 6']], teste: [[1, '#fala', /^(⚽){6}$/u, 'Deveriam aparecer 6 bolas.']], ok: 'Seis voltas certinhas!' },
    ] },
    { ganho: 'Você usa o contador', telas: [
      { tipo: 'usar', lang, pagina: BF, instr: 'Agora mostramos o próprio `i`. Toque e veja a contagem.', codigo: `function jogarBola() {\n  for (let i = 0; i < 4; i++) {\n    fala.textContent += i;\n  }\n}`, vezes: 1, ok: 'Apareceu 0123: o valor de `i` em cada volta.' },
      { tipo: 'escolha', lang, instr: 'O que aparece na página?', codigo: `for (let i = 1; i < 4; i++) {\n  fala.textContent += i;\n}`, ops: ['123', '1234', '0123'], ok: 'Isso! Começou em 1 e parou antes do 4.', erro: 'Começa em quanto? E `i < 4` inclui o 4?' },
      { tipo: 'linha', lang, pagina: BF, clicar: 1, onde: ['>', '`i > 3` já começa falso. O certo é `i < 3`.'], instr: 'Nenhuma bola aparece. Qual linha está errada?', codigo: lanca(3).replace('i < 3', 'i > 3'), certa: 1, conserto: lanca(3), ok: 'Isso! 0 não é maior que 3, então nem começava.', erro: 'Procure a linha que conta as voltas.' },
      { tipo: 'digitar', lang, pagina: BF, instr: 'Troque a bola por um texto seu, repetido 3 vezes.', inicial: lanca(3, '‸'), solucao: lanca(3, 'Au '), pede: [[/\+= ?["'][^"']+["']/, 'Escreva um texto entre as aspas.'], [/for ?\(.*i ?< ?3/, 'Mantenha as 3 voltas: `i < 3`']], teste: [[1, '#fala', /^([\s\S]+)\1\1$/, 'O texto precisa aparecer 3 vezes.']], ok: 'Escreveu uma vez, apareceu três!' },
    ] },
    { ganho: 'Você repete sem ajuda', telas: [
      { tipo: 'montar', lang, pagina: BF, clicar: 1, instr: 'Monte a função que joga 5 bolas.', linhas: ['function jogarBola() {', '  for (let i = 0; i < 5; i++) {', `    fala.textContent += "⚽";`, '  } }'], extras: ['  if (i > 5) {'], ok: 'Cinco bolas, sem ajuda!', erro: 'A função por fora, o `for` dentro, e a bola dentro do `for`.' },
      { tipo: 'digitar', lang, pagina: BF, instr: 'Complete o `for` para dar 3 voltas.', inicial: lanca(3).replace('let i = 0; i < 3; i++', '‸'), solucao: lanca(3), pede: [[/for ?\( ?let i ?= ?0 ?;/, 'Comece com `let i = 0;`'], [/; ?i ?< ?3 ?;/, 'Depois a pergunta: `i < 3;`'], [/i ?\+\+|i ?\+= ?1|i ?= ?i ?\+ ?1/, 'Por fim, some 1: `i++`']], teste: [[1, '#fala', /^(⚽){3}$/u, 'Deveriam aparecer 3 bolas.']], ok: 'Um `for` completo escrito por você!' },
      { tipo: 'escolha', lang, instr: 'Qual destas tarefas pede uma **repetição**?', ops: ['Mostrar 100 estrelas na tela', 'Mudar a cor do título', 'Escrever o nome uma vez'], ok: 'Isso! Muitas vezes a mesma coisa: use `for`.', erro: 'Qual delas faz a mesma coisa muitas vezes?' },
    ] },
    { ganho: 'Medalha: página do Pipoca viva', telas: [
      { tipo: 'escolha', lang, instr: 'Cada comando tem um trabalho. Qual **guarda** um valor?', formato: 'codigo', ops: ['let pontos = 0;', 'if (pontos > 3)', 'for (let i = 0; i < 3; i++)'], ok: 'Isso! `let` guarda, `if` decide, `for` repete.', erro: 'Lembre do pote com etiqueta.' },
      { tipo: 'digitar', lang, pagina: BF, vars: ['pontos'], instr: 'Cada toque soma 1 ponto. Mostre uma bola para cada ponto.', inicial: `let pontos = 0;\nfunction jogarBola() {\n  ‸\n  fala.textContent = "";\n  for (let i = 0; i < ‸; i++) {\n    fala.textContent += "⚽";\n  }\n}`, solucao: `let pontos = 0;\nfunction jogarBola() {\n  pontos = pontos + 1;\n  fala.textContent = "";\n  for (let i = 0; i < pontos; i++) {\n    fala.textContent += "⚽";\n  }\n}`, pede: [[/pontos ?(= ?pontos ?\+ ?1|\+= ?1|\+\+)/, 'Some 1 ponto: `pontos = pontos + 1;`'], [/i ?< ?pontos/, 'O número de voltas é o valor da caixa: `i < pontos`']], teste: [[2, '#fala', /^(⚽){2}$/u, 'Com 2 pontos deveriam aparecer 2 bolas.'], [4, '#fala', /^(⚽){4}$/u, 'Com 4 pontos deveriam aparecer 4 bolas.']], ok: 'Variável e repetição trabalhando juntas!' },
      { tipo: 'cena', passos: [
        { arte: 'celular', mao: 1, leg: 'A página do Pipoca está montada, vestida e viva.' },
        { arte: 'porta', foi: 1, leg: 'Muita gente visitou o site. E o Pipoca…' },
        { arte: 'vestir', roupa: 1, leg: '…ganhou uma família! Você criou uma página de verdade.' },
      ] },
    ] },
  ] },
];
