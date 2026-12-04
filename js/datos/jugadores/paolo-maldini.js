// Paolo Maldini. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Ver la escala en docs/reglas.md.
export default {
  id: 'paolo-maldini',
  nombre: 'Paolo Maldini',
  nacion: 'Italia',
  escuela: 'Catenaccio',
  categoria: 'estrella',
  roles: ['central', 'libero', 'lateral'],
  pie: 'derecho',
  pieMalo: 5,
  estado: 'aprobada', // publicada directamente (2026-11-24)
  atributos: {
    definicion: 53, cabeza: 88, tiroLejano: 58,
    paseCorto: 87, paseLargo: 85, vision: 81, centros: 83,
    regate: 79, control: 87,
    entrada: 99, marcaje: 99, anticipacion: 99,
    velocidad: 91, resistencia: 93, fuerza: 89, salto: 95,
    posicionamiento: 99, compostura: 98,
    reflejos: 12, colocacion: 12, juegoAereo: 15, juegoPie: 30,
  },
  bonificaciones: [
    {
      nombre: 'Muro rossonero',
      descripcion: 'Si juega de Central o Lateral: él gana +3 Marcaje y +3 Anticipación.',
      condicion: { tipo: 'rol', roles: ['central', 'lateral'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { marcaje: 3, anticipacion: 3 } },
    },
    {
      nombre: 'Azzurri',
      descripcion: 'Con al menos 2 compañeros italianos: todos los italianos ganan +2 Entrada, +2 Posicionamiento y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { nacion: 'Italia' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { nacion: 'Italia' } }, atributos: { entrada: 2, posicionamiento: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Il Capitano',
    descripcion: 'Con el brazalete: todos los defensas ganan +3 Marcaje y +2 Posicionamiento.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { marcaje: 3, posicionamiento: 2 } },
  },
};
