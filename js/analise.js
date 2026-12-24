/* analise.js — lê o código do aluno e explica o erro em palavras simples.
 * Sem DOM: roda também no Node (npm test). Devolve null quando está tudo certo. */
export const VAZIAS = ['img', 'br', 'hr', 'input', 'meta', 'link'];
const TAGS = ['html', 'head', 'body', 'title', 'h1', 'h2', 'h3', 'p', 'ul', 'ol', 'li', 'a', 'strong', 'em', 'button', 'div', 'span', 'style', 'script', ...VAZIAS];

function parecida(nome, lista) {
  const dist = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  };
  return lista.map((t) => [dist(nome, t), t]).sort((a, b) => a[0] - b[0]).find(([n]) => n <= 2)?.[1];
}

export function erroHTML(codigo) {
  const pilha = [];
  let s = codigo.replace(/<!--[\s\S]*?-->/g, '');
  while (true) {
    const i = s.indexOf('<');
    if (i < 0) break;
    s = s.slice(i);
    if (/^<!doctype html>/i.test(s)) { s = s.slice(15); continue; }
    const m = s.match(/^<(\/?)\s*([a-zA-Z][\w]*)((?:\s+[\w-]+(?:\s*=\s*"[^"<>]*")?)*)\s*\/?>/);
    if (!m) {
      const nome = s.match(/^<\/?\s*([a-zA-Z]\w*)/)?.[1];
      const pedaco = s.slice(1).split(/[<\n]/)[0];
      if (!nome) return 'Tem um sinal `<` sem o nome da tag logo depois.';
      if ((pedaco.match(/"/g) || []).length % 2) return `Falta uma aspa \`"\` na tag \`<${nome}\`. As aspas andam em dupla.`;
      if (!pedaco.includes('>')) return `Falta o sinal \`>\` para terminar a tag \`${s.startsWith('</') ? '</' : '<'}${nome}\`.`;
      return `A tag \`<${nome}\` está incompleta. Confira o sinal \`=\` e as aspas \`"\`.`;
    }
    const nome = m[2].toLowerCase();
    if (!TAGS.includes(nome)) {
      const quis = parecida(nome, TAGS);
      return `A tag \`<${m[2]}>\` não existe.` + (quis ? ` Você quis escrever \`<${quis}>\`?` : '');
    }
    s = s.slice(m[0].length);
    if (m[1]) {
      const aberta = pilha.pop();
      if (!aberta) return `Você fechou \`</${nome}>\`, mas ela não foi aberta antes.`;
      if (aberta !== nome) return `Você abriu \`<${aberta}>\` e fechou com \`</${nome}>\`. Feche primeiro a última que abriu.`;
    } else if (!VAZIAS.includes(nome)) pilha.push(nome);
  }
  if (pilha.length) return `A tag \`<${pilha.at(-1)}>\` abriu, mas não fechou. Falta \`</${pilha.at(-1)}>\`.`;
  return null;
}

const PROPS = ['color', 'background-color', 'font-size', 'font-family', 'font-weight', 'text-align', 'padding', 'margin', 'border', 'border-radius', 'width', 'height', 'display', 'gap', 'justify-content', 'list-style'];
/* Lê regras simples "seletor { propriedade: valor; }". Devolve { erro, regras }. */
export function lerCSS(codigo) {
  let s = codigo.replace(/\/\*[\s\S]*?\*\//g, ''); const regras = {};
  const falha = (erro) => ({ erro, regras });
  while (s.trim()) {
    const abre = s.indexOf('{'), fecha0 = s.indexOf('}');
    if (abre < 0 || (fecha0 >= 0 && fecha0 < abre)) return falha(abre < 0 && fecha0 < 0 ? 'Falta abrir a chave `{` depois do seletor.' : 'Falta uma chave `{` antes das regras.');
    const sel = s.slice(0, abre).trim();
    if (!sel) return falha('Falta dizer quem vai mudar: escreva o seletor antes da chave `{`.');
    if (!/^[.#]?[a-zA-Z][\w-]*$/.test(sel)) return falha(`O seletor \`${sel.split('\n')[0]}\` está estranho. Use só o nome, sem \`<\` e \`>\`.`);
    s = s.slice(abre + 1);
    const fecha = s.indexOf('}'), outra = s.indexOf('{');
    if (fecha < 0 || (outra >= 0 && outra < fecha)) return falha(`Falta fechar a chave \`}\` do \`${sel}\`.`);
    regras[sel] ||= {};
    for (const d of s.slice(0, fecha).split(';')) {
      if (!d.trim()) continue;
      const partes = d.split(':');
      if (partes.length < 2) return falha(`Faltam os dois-pontos \`:\` em \`${d.trim()}\`.`);
      if (partes.length > 2) return falha(`Falta o ponto e vírgula \`;\` no fim da linha do \`${partes[0].trim()}\`.`);
      const [p, v] = [partes[0].trim().toLowerCase(), partes[1].trim().toLowerCase()];
      if (!PROPS.includes(p)) { const quis = parecida(p, PROPS); return falha(`A propriedade \`${p}\` não existe.` + (quis ? ` Você quis escrever \`${quis}\`?` : '')); }
      if (!v) return falha(`Falta o valor do \`${p}\`, depois dos dois-pontos.`);
      if (/^\d+$/.test(v) && v !== '0') return falha(`Falta a unidade: escreva \`${v}px\`, tudo junto.`);
      if (/^\d+\s+px/.test(v)) return falha('Escreva o número e o `px` juntos, sem espaço.');
      regras[sel][p] = v;
    }
    s = s.slice(fecha + 1);
  }
  return { erro: null, regras };
}

export function erroJS(mensagem) {
  const m = String(mensagem);
  let r;
  if ((r = m.match(/(\S+) is not defined/))) return `O navegador não conhece \`${r[1]}\`. Confira se o nome está igual ao que foi criado, letra por letra.`;
  if (/Unexpected end of input/.test(m)) return 'Alguma chave `{` ficou sem fechar. Falta um `}`.';
  if (/missing \) after/.test(m)) return 'Falta fechar um parêntese `)` ou uma aspa.';
  if (/Invalid or unexpected token|unterminated/i.test(m)) return 'Uma aspa `"` ficou sem par. As aspas andam em dupla.';
  if ((r = m.match(/Unexpected token '(.+?)'/))) return `Tem um \`${r[1]}\` onde o navegador não esperava. Confira o que vem antes dele.`;
  if (/repeti/.test(m)) return 'A repetição não para nunca! Confira a condição e o `i++`.';
  if (/Assignment to constant|Invalid (left|destructuring)/.test(m)) return 'O lado esquerdo do `=` precisa ser um nome.';
  if (/already been declared/.test(m)) return 'Essa variável já foi criada. Use `let` só na primeira vez.';
  if (/of null/.test(m)) return 'O navegador não achou esse `id` na página. Confira o nome entre aspas.';
  return 'O navegador não entendeu esse código. Confira aspas, parênteses e chaves.';
}

/* Marca cada comando para mostrar a linha acendendo e trava repetições sem fim. */
export function instrumentar(js) {
  return js.split('\n').map((linha, n) => {
    const t = linha.trim();
    let l = linha;
    if (/^(for|while)\b.*\{\s*$/.test(t)) l = l.replace(/\{\s*$/, `{__v();__l(${n});`);
    else if (/\b(for|while)\s*\([^{]*\)\s*\{/.test(t)) l = l.replace(/(\b(?:for|while)\s*\([^{]*\)\s*\{)/, '$1__v();');
    if (t && !/^[}{]/.test(t) && !/^function\b/.test(t) && !/^\/\//.test(t) && /[;{]$/.test(t)) l = `__l(${n});` + l;
    return l;
  }).join('\n');
}
