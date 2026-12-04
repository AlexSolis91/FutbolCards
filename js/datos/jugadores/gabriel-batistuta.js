// Gabriel Batistuta. Categoría Figura: Raro y Épico. Atributos en Épico
// (Raro resta 6). Como delantero de área, justo debajo de Shevchenko (89.1)
// y por encima de Klose (88.7).
export default {
  id: 'gabriel-batistuta',
  nombre: 'Gabriel Batistuta',
  nacion: 'Argentina',
  escuela: 'Potencia',
  categoria: 'figura',
  roles: ['delanteroArea', 'interior'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 94, cabeza: 84, tiroLejano: 92,
    paseCorto: 74, paseLargo: 66, vision: 72, centros: 64,
    regate: 78, control: 82,
    entrada: 42, marcaje: 34, anticipacion: 78,
    velocidad: 84, resistencia: 84, fuerza: 88, salto: 82,
    posicionamiento: 88, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Batigol',
      descripcion: 'Siempre: los defensas rivales pierden 1 Fuerza y 1 Salto.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'DEF' } }, atributos: { fuerza: -1, salto: -1 } },
    },
    {
      nombre: 'Contragolpe viola',
      descripcion: 'Si el equipo defiende en Bloque bajo: él gana +3 Velocidad y +3 Tiro lejano.',
      condicion: { tipo: 'tactica', defensiva: ['bloqueBajo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { velocidad: 3, tiroLejano: 3 } },
    },
  ],
  capitan: {
    nombre: 'Rey de Florencia',
    descripcion: 'Con el brazalete, en el segundo tiempo (desde el minuto 46): todos los delanteros ganan +2 Fuerza y +2 Definición.',
    condicion: { tipo: 'minuto', desde: 46 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { fuerza: 2, definicion: 2 } },
  },
};
