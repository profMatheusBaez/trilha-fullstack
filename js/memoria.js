/* memoria.js — guarda o progresso no navegador (e segue jogando se ele bloquear) */
const reserva = {};
export function ler(chave, padrao) {
  try { const v = localStorage.getItem('webedu-' + chave); return v === null ? (reserva[chave] ?? padrao) : JSON.parse(v); }
  catch { return reserva[chave] ?? padrao; }
}
export function gravar(chave, valor) {
  reserva[chave] = valor;
  try { localStorage.setItem('webedu-' + chave, JSON.stringify(valor)); } catch { /* sem armazenamento */ }
}
