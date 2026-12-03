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
    definicion: 74, cabeza: 80, tiroLejano: 84,
    paseCorto: 94, paseLargo: 95, vision: 86, centros: 76,
    regate: 86, control: 90,
    entrada: 92, marcaje: 92, anticipacion: 97,
    velocidad: 82, resistencia: 88, fuerza: 82, salto: 80,
    posicionamiento: 96, compostura: 98,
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
