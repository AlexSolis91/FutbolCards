// Cuánto suma una bonificación: node herramientas/bonificaciones.mjs [partidos]
// Dos equipos iguales en media; uno lleva la bonificación. Imprime los puntos
// porcentuales que gana sobre el 50 % (mismas semillas para todas).
import { crearRng } from '../js/motor/rng.js';
import { simularPartido } from '../js/motor/partido.js';
import { equipoAleatorio } from '../js/datos/prueba.js';

const N = Number(process.argv[2] ?? 4000);
const ef = (objetivo, atributos) => ({ tipo: 'atributos', objetivo, atributos });
const propio = { tipo: 'propio' };
const del = { tipo: 'filtro', filtro: { linea: 'DEL' } };
const rivalDel = { tipo: 'rival', filtro: { linea: 'DEL' } };
const siempre = { tipo: 'siempre' };
const CASOS = {
  'sin nada (ruido)': null,
  'como hoy: él +3/+2': [siempre, ef(propio, { regate: 3, velocidad: 2 })],
  'como hoy: delanteros +2/+2': [siempre, ef(del, { regate: 2, definicion: 2 })],
  'como hoy: medios +2/+2': [siempre, ef({ tipo: 'filtro', filtro: { linea: 'MED' } }, { paseCorto: 2, vision: 2 })],
  'costo: él +5/−3': [siempre, ef(propio, { regate: 5, resistencia: -3 })],
  'rival: delanteros −2/−2': [siempre, ef(rivalDel, { regate: -2, definicion: -2 })],
  'minuto 75+: equipo +3/+3': [{ tipo: 'minuto', desde: 75 }, ef({ tipo: 'equipo' }, { resistencia: 3, compostura: 3 })],
  'minuto 75+: delanteros +5/+5': [{ tipo: 'minuto', desde: 75 }, ef(del, { definicion: 5, compostura: 5 })],
  'perdiendo: delanteros +4/+4': [{ tipo: 'marcador', estado: 'perdiendo' }, ef(del, { regate: 4, definicion: 4 })],
  'ganando: defensas +4/+4': [{ tipo: 'marcador', estado: 'ganando' }, ef({ tipo: 'filtro', filtro: { linea: 'DEF' } }, { marcaje: 4, entrada: 4 })],
};
for (const [nombre, caso] of Object.entries(CASOS)) {
  let p = 0;
  for (let i = 0; i < N; i++) {
    const rng = crearRng(i + 1);
    const a = equipoAleatorio(rng, { media: 85, formacion: '4-3-3' });
    const b = equipoAleatorio(rng, { media: 85, formacion: '4-3-3' });
    a.alineacion = a.alineacion.map((c, k) => ({ ...c, ficha: { ...c.ficha, bonificaciones: caso && k === 9 ? [{ nombre: 'x', condicion: caso[0], efecto: caso[1] }] : [] } }));
    const local = i % 2 === 0;
    const { ganador } = simularPartido({ local: local ? a : b, visitante: local ? b : a, semilla: i + 1 });
    p += ganador === null ? 0.5 : (ganador === 0) === local ? 1 : 0;
  }
  console.log(`${nombre.padEnd(32)} ${(100 * p / N - 50).toFixed(2)}`);
}
