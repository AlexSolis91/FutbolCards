// Xavi Hernández. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Ver la escala en docs/reglas.md.
export default {
  id: 'xavi-hernandez',
  nombre: 'Xavi Hernández',
  nacion: 'España',
  escuela: 'Tiki-taka',
  categoria: 'estrella',
  roles: ['regista', 'mediapunta'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-24)
  atributos: {
    definicion: 76, cabeza: 62, tiroLejano: 82,
    paseCorto: 99, paseLargo: 92, vision: 99, centros: 84,
    regate: 88, control: 98,
    entrada: 64, marcaje: 60, anticipacion: 90,
    velocidad: 74, resistencia: 92, fuerza: 66, salto: 62,
    posicionamiento: 92, compostura: 97,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Metrónomo',
      descripcion: 'Si juega de Regista: él gana +3 Pase corto y +2 Visión.',
      condicion: { tipo: 'rol', roles: ['regista'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { paseCorto: 3, vision: 2 } },
    },
    {
      nombre: 'La Roja',
      descripcion: 'Con al menos 2 compañeros españoles: todos los españoles ganan +2 Pase corto, +2 Control y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { nacion: 'España' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { nacion: 'España' } }, atributos: { paseCorto: 2, control: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Tiki-taka',
    descripcion: 'Con el brazalete: todo el equipo gana +2 Pase corto y +1 Control.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'equipo' }, atributos: { paseCorto: 2, control: 1 } },
  },
};
