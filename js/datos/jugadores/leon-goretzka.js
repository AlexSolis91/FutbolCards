// Leon Goretzka. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). Como box-to-box, muy por debajo de las
// Figuras (Davids 88.3).
export default {
  id: 'leon-goretzka',
  nombre: 'Leon Goretzka',
  nacion: 'Alemania',
  escuela: 'Gegenpressing',
  categoria: 'base',
  roles: ['boxToBox', 'ancla'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente; Base desde 2026-12-04 por indicación del usuario
  atributos: {
    definicion: 72, cabeza: 76, tiroLejano: 80,
    paseCorto: 81, paseLargo: 74, vision: 76, centros: 64,
    regate: 74, control: 78,
    entrada: 80, marcaje: 74, anticipacion: 78,
    velocidad: 76, resistencia: 86, fuerza: 82, salto: 78,
    posicionamiento: 80, compostura: 78,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Duelo en la medular',
      descripcion: 'Siempre: los Box-to-box rivales pierden 2 Fuerza y 1 Resistencia.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'boxToBox' } }, atributos: { fuerza: -2, resistencia: -1 } },
    },
  ],
  capitan: {
    nombre: 'Sextete del Bayern',
    descripcion: 'Con el brazalete, si el equipo defiende con Presión alta: todos los mediocampistas ganan +2 Resistencia y +1 Anticipación.',
    condicion: { tipo: 'tactica', defensiva: ['presionAlta'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { resistencia: 2, anticipacion: 1 } },
  },
};
