// Arjen Robben. Categoría Figura: Raro y Épico. Atributos en Épico (Raro
// resta 6). Como delantero interior, el mejor de las Figuras (88.9), justo
// por encima de Shevchenko y Del Piero (88.6).
export default {
  id: 'arjen-robben',
  nombre: 'Arjen Robben',
  nacion: 'Países Bajos',
  escuela: 'Vértigo',
  categoria: 'figura',
  roles: ['interior', 'extremo'],
  pie: 'izquierdo',
  pieMalo: 2,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 85, cabeza: 62, tiroLejano: 86,
    paseCorto: 82, paseLargo: 74, vision: 82, centros: 80,
    regate: 92, control: 88,
    entrada: 38, marcaje: 30, anticipacion: 70,
    velocidad: 93, resistencia: 80, fuerza: 70, salto: 64,
    posicionamiento: 84, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Recorte a la zurda',
      descripcion: 'Siempre: él gana +4 Tiro lejano y +2 Regate, pero pierde 3 Centros.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { tiroLejano: 4, regate: 2, centros: -3 } },
    },
    {
      nombre: 'Robbery',
      descripcion: 'Si Franck Ribéry está en el once: todos los delanteros ganan +2 Velocidad y +2 Regate.',
      condicion: { tipo: 'pareja', jugadores: ['franck-ribery'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { velocidad: 2, regate: 2 } },
    },
  ],
  capitan: {
    nombre: 'Noche de Wembley',
    descripcion: 'Con el brazalete, desde el minuto 80: todos los delanteros ganan +2 Definición y +2 Compostura.',
    condicion: { tipo: 'minuto', desde: 80 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 2, compostura: 2 } },
  },
};
