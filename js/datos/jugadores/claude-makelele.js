// Claude Makélélé. Categoría Figura con 3 rarezas: Común, Raro y Épico.
// Atributos en Épico (Raro resta 6, Común resta 12). Ancla por debajo de
// Vieira, Rijkaard y Gattuso (88-89) y por encima de Márquez (87).
export default {
  id: 'claude-makelele',
  nombre: 'Claude Makélélé',
  nacion: 'Francia',
  escuela: 'Garra',
  categoria: 'figura',
  rarezas: ['comun', 'raro', 'epico'],
  roles: ['ancla'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 56, cabeza: 66, tiroLejano: 64,
    paseCorto: 86, paseLargo: 74, vision: 76, centros: 60,
    regate: 76, control: 82,
    entrada: 89, marcaje: 87, anticipacion: 90,
    velocidad: 80, resistencia: 90, fuerza: 80, salto: 66,
    posicionamiento: 88, compostura: 84,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Apaga al 10',
      descripcion: 'Siempre: los Mediapuntas rivales pierden 2 Regate y 2 Visión.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'mediapunta' } }, atributos: { regate: -2, vision: -2 } },
    },
    {
      nombre: 'Escudo de Zidane',
      descripcion: 'Si Zinedine Zidane está en el once: todos los Mediapuntas ganan +2 Regate y +2 Visión.',
      condicion: { tipo: 'pareja', jugadores: ['zinedine-zidane'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { rol: 'mediapunta' } }, atributos: { regate: 2, vision: 2 } },
    },
  ],
  capitan: {
    nombre: 'Cierre del partido',
    descripcion: 'Con el brazalete, desde el minuto 70: todos los defensas y mediocampistas ganan +2 Anticipación y +2 Posicionamiento.',
    condicion: { tipo: 'minuto', desde: 70 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['DEF', 'MED'] } }, atributos: { anticipacion: 2, posicionamiento: 2 } },
  },
};
