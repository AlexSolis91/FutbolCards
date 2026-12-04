// Leon Goretzka. Categoría Figura con 3 rarezas: Común, Raro y Épico.
// Atributos en Épico (Raro resta 6, Común resta 12). Como box-to-box,
// claramente debajo de Ballack (88.4) y Davids (88.3).
export default {
  id: 'leon-goretzka',
  nombre: 'Leon Goretzka',
  nacion: 'Alemania',
  escuela: 'Gegenpressing',
  categoria: 'figura',
  rarezas: ['comun', 'raro', 'epico'],
  roles: ['boxToBox', 'ancla'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 78, cabeza: 82, tiroLejano: 86,
    paseCorto: 87, paseLargo: 80, vision: 82, centros: 70,
    regate: 80, control: 84,
    entrada: 86, marcaje: 80, anticipacion: 84,
    velocidad: 80, resistencia: 92, fuerza: 88, salto: 84,
    posicionamiento: 86, compostura: 84,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 22,
  },
  bonificaciones: [
    {
      nombre: 'Doble pivote alemán',
      descripcion: 'Si Toni Kroos está en el once: todos los mediocampistas ganan +2 Entrada y +2 Pase corto.',
      condicion: { tipo: 'pareja', jugadores: ['toni-kroos'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { entrada: 2, paseCorto: 2 } },
    },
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
