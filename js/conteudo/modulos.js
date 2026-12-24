/* modulos.js — o mapa da trilha */
import { UNIDADES_HTML } from './html.js';
import { UNIDADES_CSS } from './css.js';
import { UNIDADES_JS } from './js.js';
export const NOMES_FASES = ['Conheça', 'Faça igual', 'Varie', 'Sem ajuda', 'Desafio'];
export const MODULOS = [
  { id: 'html', nome: 'HTML', verbo: 'monta a página', texto: 'Título, texto, foto, lista, link e botão.', cor: '#c2410c', claro: '#ffe8d9', unidades: UNIDADES_HTML },
  { id: 'css', nome: 'CSS', verbo: 'veste a página', texto: 'Cores, letras, bordas e organização.', cor: '#2563eb', claro: '#e2ecff', unidades: UNIDADES_CSS },
  { id: 'js', nome: 'JavaScript', verbo: 'faz a página agir', texto: 'Cliques, contas, decisões e repetições.', cor: '#7c3aed', claro: '#eee6ff', unidades: UNIDADES_JS },
];
export const EM_BREVE = [
  { nome: 'Rede e HTTP', texto: 'Como uma página chega até você.' },
  { nome: 'Servidor com Flask', texto: 'Python respondendo pedidos.' },
  { nome: 'Banco de dados SQL', texto: 'Guardar e buscar informações.' },
];
export const UNIDADES = MODULOS.flatMap((m) => m.unidades.map((u) => ({ ...u, modulo: m.id })));
