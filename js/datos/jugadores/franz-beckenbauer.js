// Franz Beckenbauer. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Mejor líbero del juego, un punto
// por encima de Baresi (94) y sin llegar al 96 de la cúspide.
export default {
  id: 'franz-beckenbauer',
  nombre: 'Franz Beckenbauer',
  nacion: 'Alemania',
  escuela: 'Fútbol total',
  categoria: 'estrella',
  roles: ['libero', 'ancla', 'central'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 77, cabeza: 83, tiroLejano: 87,
    paseCorto: 99, paseLargo: 98, vision: 89, centros: 79,
    regate: 89, control: 93,
    entrada: 95, marcaje: 95, anticipacion: 99,
    velocidad: 85, resistencia: 91, fuerza: 85, salto: 83,
    posicionamiento: 99, compostura: 99,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Der Kaiser',
      descripcion: 'Si juega de Líbero: él gana +3 Visión y +2 Regate.',
      condicion: { tipo: 'rol', roles: ['libero'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { vision: 3, regate: 2 } },
    },
    {
      nombre: 'Salida elegante',
      descripcion: 'Con al menos 1 compañero de Ancla: todos los defensas ganan +2 Pase corto y +2 Pase largo.',
      condicion: { tipo: 'companeros', filtro: { rol: 'ancla' }, minimo: 1 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { paseCorto: 2, paseLargo: 2 } },
    },
  ],
  capitan: {
    nombre: 'Campeón del 74',
    descripcion: 'Con el brazalete: todo el equipo gana +2 Anticipación y +1 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'equipo' }, atributos: { anticipacion: 2, compostura: 1 } },
  },
};
