// Toni Kroos. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Ver la escala en docs/reglas.md.
export default {
  id: 'toni-kroos',
  nombre: 'Toni Kroos',
  nacion: 'Alemania',
  escuela: 'Tiki-taka',
  categoria: 'estrella',
  roles: ['regista'],
  pie: 'derecho',
  pieMalo: 5,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-24)
  atributos: {
    definicion: 80, cabeza: 68, tiroLejano: 92,
    paseCorto: 98, paseLargo: 98, vision: 93, centros: 90,
    regate: 82, control: 95,
    entrada: 70, marcaje: 64, anticipacion: 88,
    velocidad: 68, resistencia: 88, fuerza: 78, salto: 68,
    posicionamiento: 90, compostura: 97,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Pase quirúrgico',
      descripcion: 'Si juega de Regista: él gana +3 Pase largo y +2 Compostura.',
      condicion: { tipo: 'rol', roles: ['regista'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { paseLargo: 3, compostura: 2 } },
    },
    {
      nombre: 'Control del ritmo',
      descripcion: 'Con al menos 3 mediocampistas compañeros: todos los mediocampistas ganan +2 Pase largo y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { linea: 'MED' }, minimo: 3 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { paseLargo: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Seis Champions',
    descripcion: 'Con el brazalete: todo el equipo gana +2 Compostura y +1 Pase largo.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'equipo' }, atributos: { compostura: 2, paseLargo: 1 } },
  },
};
