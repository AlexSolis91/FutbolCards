// Andrea Pirlo. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Ver la escala en docs/reglas.md.
export default {
  id: 'andrea-pirlo',
  nombre: 'Andrea Pirlo',
  nacion: 'Italia',
  escuela: 'Catenaccio',
  categoria: 'estrella',
  roles: ['regista', 'mediapunta'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-25)
  atributos: {
    definicion: 76, cabeza: 60, tiroLejano: 92,
    paseCorto: 97, paseLargo: 98, vision: 97, centros: 90,
    regate: 84, control: 96,
    entrada: 64, marcaje: 58, anticipacion: 90,
    velocidad: 64, resistencia: 82, fuerza: 68, salto: 62,
    posicionamiento: 90, compostura: 95,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: "L'Architetto",
      descripcion: 'Si juega de Regista: él gana +3 Pase largo y +2 Visión.',
      condicion: { tipo: 'rol', roles: ['regista'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { paseLargo: 3, vision: 2 } },
    },
    {
      nombre: 'Pase al hueco',
      descripcion: 'Con al menos 2 delanteros compañeros: todos los delanteros ganan +2 Posicionamiento y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { linea: 'DEL' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { posicionamiento: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Il Professore',
    descripcion: 'Con el brazalete: todos los mediocampistas ganan +2 Pase largo y +2 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { paseLargo: 2, compostura: 2 } },
  },
};
