# FullStack EDU

Trilha gamificada para quem nunca programou (5º ao 9º ano). O aluno cria a página do Pipoca, o cachorro caramelo da escola: o **HTML monta**, o **CSS veste** e o **JavaScript faz agir**.

**Jogar:** https://profmatheusbaez.github.io/trilha-fullstack/

## Mapa das aulas

Cada módulo tem 4 unidades de 5 fases (20 aulas curtas): Conheça, Faça igual, Varie, Sem ajuda e Desafio.

| Módulo | Unidade 1 | Unidade 2 | Unidade 3 | Unidade 4 |
|---|---|---|---|---|
| **HTML** | Minha primeira página: tag, `h1`, `p` | Textos e listas: `h2`, `strong`, `ul`, `ol`, `li` | Fotos e links: `img`, `src`, `alt`, `a`, `href` | Página completa: `html`, `head`, `title`, `body`, `button` |
| **CSS** | Cores: seletor, propriedade, valor, `color`, `background-color` | Letras: `px`, `font-size`, `text-align`, `font-family` | Caixas: `padding`, `border`, `border-radius`, `margin` | Grupos: `class`, `div`, `display: flex`, `gap` |
| **JavaScript** | A página responde: clique, função, `id`, `textContent` | Guardar e contar: `let`, soma, juntar texto | Decidir: `if`, `else`, `>`, `<`, `===` | Repetir: `for`, `i++`, `+=` |

## Para o professor

- Na home, marque **Modo professor: liberar todas as fases** para abrir qualquer aula.
- O botão **Assistência** (lâmpada), no alto de cada trilha, vem ligado. Ele mostra onde está o erro, acende a resposta certa depois de uma tentativa errada e oferece um exemplo nas telas de escrever. Cada trilha guarda a sua escolha.
- O progresso fica salvo no navegador de cada computador. Não há cadastro nem envio de dados.
- Depois da primeira visita, o jogo abre sem internet e pode ser instalado na tela inicial.

## Como está organizado

Site estático, sem build. Para rodar no PC: `python -m http.server` na pasta e abrir `http://localhost:8000` (módulos ES não abrem com dois cliques no arquivo).

| Parte | Onde |
|---|---|
| Conteúdo das aulas (só dados) | `js/conteudo/html.js`, `css.js`, `js.js` |
| Mapa dos módulos, página que cresce, glossário | `js/conteudo/modulos.js`, `paginas.js`, `glossario.js` |
| Mecânicas de tela | `js/telas.js` |
| Página do aluno (iframe isolado) | `js/pagina.js` |
| Explicação dos erros em português | `js/analise.js` |
| Desenhos e cenas animadas | `js/arte.js` |
| Home, trilha e jogador de fases | `js/app.js` |

Para criar uma aula, acrescente um objeto em `js/conteudo/`. As mecânicas são `cena`, `conceito`, `apontar`, `escolha`, `montar`, `lacuna`, `digitar`, `mexer`, `linha` e `usar`. Arquivo novo em `js/` ou `css/` também entra na lista do `sw.js` (o teste avisa).

## Testes

```bash
npm test                                          # respostas, textos e mensagens de erro
node tests/jogador.mjs http://localhost:8000/ prints pc html1   # joga uma unidade e tira prints
```

O jogador automático aceita `pc` (1920x1080), `cel` (390x844), `cel2` (414x896) e `iphone` (390x664, com as barras do Safari), e precisa do Playwright (`PW=/caminho/do/playwright`).

`tests/safari.mjs` joga as mesmas telas no motor do Safari (iPhone e iPad): `xvfb-run -a node tests/safari.mjs http://localhost:8000/ html1` (precisa de `apt install webkit2gtk-driver xvfb`). O GitHub roda esse teste antes de cada publicação: se uma tela falhar, o site não é atualizado.

## Créditos

Desenhos próprios, em SVG. Fontes Nunito e JetBrains Mono (licença OFL, em `assets/fontes/`).
