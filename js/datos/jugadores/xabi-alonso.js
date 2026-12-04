// Xabi Alonso. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). El mejor regista de las Figuras (89),
// por encima de Beckham (88) y por debajo de los registas Estrella (94-96).
export default {
  id: 'xabi-alonso',
  nombre: 'Xabi Alonso',
  nacion: 'España',
  escuela: 'Tiki-taka',
  categoria: 'figura',
  roles: ['regista', 'ancla'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 70, cabeza: 76, tiroLejano: 88,
    paseCorto: 90, paseLargo: 92, vision: 86, centros: 82,
    regate: 76, control: 88,
    entrada: 84, marcaje: 80, anticipacion: 88,
    velocidad: 70, resistencia: 88, fuerza: 82, salto: 76,
    posicionamiento: 88, compostura: 90,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Barrida perfecta',
      descripcion: 'Siempre: él gana +3 Entrada y +2 Anticipación, pero pierde 2 Velocidad.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { entrada: 3, anticipacion: 2, velocidad: -2 } },
    },
    {
      nombre: 'Medio del Liverpool',
      descripcion: 'Si Steven Gerrard está en el once: todos los Box-to-box ganan +2 Pase corto y +2 Visión.',
      condicion: { tipo: 'pareja', jugadores: ['steven-gerrard'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { rol: 'boxToBox' } }, atributos: { paseCorto: 2, vision: 2 } },
    },
  ],
  capitan: {
    nombre: 'Pase al espacio largo',
    descripcion: 'Con el brazalete, si el equipo defiende en Bloque bajo: todos los mediocampistas ganan +2 Pase largo y +2 Compostura.',
    condicion: { tipo: 'tactica', defensiva: ['bloqueBajo'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { paseLargo: 2, compostura: 2 } },
  },
};
