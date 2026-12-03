// Club inicial y rival de los amistosos, los dos con jugadores reales.

import { crearRng } from '../motor/rng.js';
import { ORDEN_FORMACIONES, ORDEN_OFENSIVAS, ORDEN_DEFENSIVAS, rarezasDe } from '../motor/reglas.js';
import { autoAlinear } from '../motor/alineacion.js';
import { APROBADOS } from './jugadores/index.js';

// Copias de jugadores reales para probar la Colección (6 de su rareza baja =
// se puede subir a la alta). Se quitará cuando existan los sobres.
export function copiasDemo(fichas = APROBADOS) {
  return fichas.flatMap((ficha) =>
    Array.from({ length: 6 }, (_, i) => ({ uid: `${ficha.id}-demo-${i + 1}`, ficha, rareza: rarezasDe(ficha)[0] })));
}

export function crearClubPrueba() {
  const cartas = copiasDemo();
  const formacion = '4-3-3';
  const alineacion = autoAlinear(cartas, formacion);
  return {
    version: 2,
    nombre: 'Mi Club',
    cartas,
    tactica: { formacion, ofensiva: 'posesion', defensiva: 'bloqueMedio', capitan: alineacion[5].uid, alineacion },
  };
}

const JUGADORES_RIVAL = 20; // de campo; de ellos salen los 10 titulares

// Rareza de una carta del rival: casi siempre la más baja de su jugador.
function rarezaRival(rng, ficha) {
  const propias = rarezasDe(ficha);
  const r = rng();
  return propias[Math.min(propias.length - 1, r < 0.7 ? 0 : r < 0.95 ? 1 : 2)];
}

// Rival al azar con jugadores reales. `excluidos`: ids de los titulares del
// usuario, para que el mismo jugador no salga en los dos equipos.
export function crearRivalPrueba(semilla, excluidos = []) {
  const rng = crearRng(semilla);
  const fuera = new Set(excluidos);
  const libres = APROBADOS.filter((j) => !fuera.has(j.id)).map((j) => ({ j, o: rng() })).sort((a, b) => a.o - b.o).map((x) => x.j);
  const esPortero = (j) => j.roles[0] === 'portero';
  const elegidos = [libres.find(esPortero), ...libres.filter((j) => !esPortero(j)).slice(0, JUGADORES_RIVAL)];
  const cartas = elegidos.map((ficha) => ({ uid: `rival-${ficha.id}`, ficha, rareza: rarezaRival(rng, ficha) }));
  const formacion = rng.elegir(ORDEN_FORMACIONES);
  const alineacion = autoAlinear(cartas, formacion);
  return {
    nombre: rng.elegir(['Atlético Norte', 'Real Costa', 'Deportivo Sur', 'Unión Central', 'Sporting Valle', 'Racing Puerto']),
    cartas,
    tactica: {
      formacion,
      ofensiva: rng.elegir(ORDEN_OFENSIVAS),
      defensiva: rng.elegir(ORDEN_DEFENSIVAS),
      capitan: alineacion[rng.entero(0, 10)].uid,
      alineacion,
    },
  };
}
