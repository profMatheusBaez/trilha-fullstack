/* realce.js — cores do código no estilo VS Code (Dark+) */
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const REGRAS = {
  html: [
    ['com', /^<!--[\s\S]*?(?:-->|$)/], ['pal', /^<!doctype[^>]*>?/i],
    ['tag', /^<\/?[a-zA-Z][\w]*/, 'dentro'], ['tag', /^<\/?/], ['tag', /^>/, 'fora'],
    ['str', /^"[^"\n]*"?/, null, 'dentro'], ['atr', /^[\w-]+/, null, 'dentro'], ['', /^[^<>]+/, null, 'fora'],
  ],
  css: [
    ['com', /^\/\*[\s\S]*?(?:\*\/|$)/], ['pon', /^\{/, 'dentro'], ['pon', /^\}/, 'fora'],
    ['atr', /^[\w-]+(?=\s*:)/, null, 'dentro'], ['num', /^#?[\d][\w.%]*/, null, 'dentro'], ['str', /^[\w#%-]+/, null, 'dentro'], ['sel', /^[.#]?[\w-]+/, null, 'fora'],
  ],
  js: [
    ['com', /^\/\/[^\n]*/], ['str', /^"[^"\n]*"?/], ['str', /^'[^'\n]*'?/],
    ['pal', /^(?:let|const|function|if|else|for|while|return|true|false)\b/], ['num', /^\d+(?:\.\d+)?/],
    ['fun', /^[A-Za-z_À-ú]\w*(?=\s*\()/], ['var', /^[A-Za-z_À-ú][\wÀ-ú]*/],
  ],
};
/* Devolve HTML colorido. Tudo passa por esc(), então nada do código vira página. */
export function realcar(codigo, lang) {
  let s = codigo, estado = 'fora', sai = '';
  while (s) {
    let achou = null;
    for (const [cls, re, muda, exige] of REGRAS[lang]) {
      if (exige && exige !== estado) continue;
      const m = s.match(re);
      if (m && m[0]) { achou = [cls, m[0], muda]; break; }
    }
    if (!achou) { sai += esc(s[0]); s = s.slice(1); continue; }
    sai += achou[0] ? `<span class="c-${achou[0]}">${esc(achou[1])}</span>` : esc(achou[1]);
    if (achou[2]) estado = achou[2];
    s = s.slice(achou[1].length);
  }
  return sai;
}
