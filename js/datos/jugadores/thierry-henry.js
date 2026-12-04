// Thierry Henry. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Ver la escala en docs/reglas.md.
export default {
  id: 'thierry-henry',
  nombre: 'Thierry Henry',
  nacion: 'Francia',
  escuela: 'Vértigo',
  categoria: 'estrella',
  roles: ['interior', 'delanteroArea', 'extremo'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-24)
  atributos: {
    definicion: 97, cabeza: 78, tiroLejano: 88,
    paseCorto: 88, paseLargo: 80, vision: 88, centros: 86,
    regate: 94, control: 95,
    entrada: 40, marcaje: 32, anticipacion: 68,
    velocidad: 99, resistencia: 88, fuerza: 84, salto: 82,
    posicionamiento: 94, compostura: 94,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Va-va-voom',
      descripcion: 'Si juega de Delantero interior o Extremo: él gana +3 Velocidad y +2 Definición.',
      condicion: { tipo: 'rol', roles: ['interior', 'extremo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { velocidad: 3, definicion: 2 } },
    },
    {
      nombre: 'Invencibles',
      descripcion: 'Con al menos 4 mediocampistas compañeros: todos los delanteros ganan +2 Velocidad y +2 Posicionamiento.',
      condicion: { tipo: 'companeros', filtro: { linea: 'MED' }, minimo: 4 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { velocidad: 2, posicionamiento: 2 } },
    },
  ],
  capitan: {
    nombre: 'Rey de Highbury',
    descripcion: 'Con el brazalete: todos los delanteros ganan +2 Definición y +2 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 2, compostura: 2 } },
  },
};
