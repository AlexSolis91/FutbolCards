// Joshua Kimmich. Categoría Figura: Raro y Épico. Atributos en Épico (Raro
// resta 6). Como regista, entre Xabi Alonso (89.0) y Beckham (88.2).
export default {
  id: 'joshua-kimmich',
  nombre: 'Joshua Kimmich',
  nacion: 'Alemania',
  escuela: 'Gegenpressing',
  categoria: 'figura',
  roles: ['regista', 'lateral', 'boxToBox'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 70, cabeza: 66, tiroLejano: 82,
    paseCorto: 90, paseLargo: 90, vision: 89, centros: 90,
    regate: 80, control: 86,
    entrada: 84, marcaje: 80, anticipacion: 86,
    velocidad: 80, resistencia: 94, fuerza: 72, salto: 66,
    posicionamiento: 82, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 24,
  },
  bonificaciones: [
    {
      nombre: 'Motor del Bayern',
      descripcion: 'Si Leon Goretzka está en el once: todos los mediocampistas ganan +2 Resistencia y +2 Pase corto.',
      condicion: { tipo: 'pareja', jugadores: ['leon-goretzka'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { resistencia: 2, paseCorto: 2 } },
    },
    {
      nombre: 'Achique por banda',
      descripcion: 'Siempre: los Extremos rivales pierden 2 Regate.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'extremo' } }, atributos: { regate: -2 } },
    },
  ],
  capitan: {
    nombre: 'Disciplina alemana',
    descripcion: 'Con el brazalete: todo el equipo gana +1 Anticipación y +1 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'equipo' }, atributos: { anticipacion: 1, compostura: 1 } },
  },
};
