/* som.js — efeitos sonoros sintetizados (sem arquivos de áudio) */
import { ler, gravar } from './memoria.js';
let ctx = null;
let ligado = ler('som', 'on') !== 'off';
export const somLigado = () => ligado;
export function alternarSom() { ligado = !ligado; gravar('som', ligado ? 'on' : 'off'); if (ligado) som('clique'); return ligado; }

function nota(freq, ini, dur, tipo = 'sine', vol = 0.16) {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + ini;
  o.type = tipo; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + dur + 0.05);
}
const SONS = {
  clique: () => nota(660, 0, 0.06, 'triangle', 0.08),
  encaixe: () => { nota(520, 0, 0.05, 'square', 0.05); nota(880, 0.05, 0.08, 'triangle', 0.1); },
  tique: () => nota(760, 0, 0.05, 'triangle', 0.05),
  acerto: () => { nota(660, 0, 0.12); nota(990, 0.1, 0.22); },
  erro: () => { nota(220, 0, 0.18, 'sawtooth', 0.06); nota(180, 0.12, 0.22, 'sawtooth', 0.05); },
  fim: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.11, 0.25)),
};
export function som(nome) {
  if (!ligado) return;
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    SONS[nome]?.();
  } catch { /* navegador sem áudio: segue em silêncio */ }
}
