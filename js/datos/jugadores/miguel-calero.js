// Miguel Calero. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). Por debajo de la cúspide del futbol
// mexicano (82); apenas por encima de Guzmán.
export default {
  id: 'miguel-calero',
  nombre: 'Miguel Calero',
  nacion: 'Colombia',
  escuela: 'Garra',
  categoria: 'base',
  roles: ['portero'],
  pie: 'derecho',
  pieMalo: 2,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 14, cabeza: 30, tiroLejano: 25,
    paseCorto: 64, paseLargo: 70, vision: 58, centros: 25,
    regate: 32, control: 56,
    entrada: 24, marcaje: 20, anticipacion: 78,
    velocidad: 60, resistencia: 72, fuerza: 82, salto: 82,
    posicionamiento: 80, compostura: 82,
    reflejos: 82, colocacion: 81, juegoAereo: 80, juegoPie: 76,
  },
  bonificaciones: [
    {
      nombre: 'Atajada final',
      descripcion: 'Desde el minuto 85: él gana +5 Reflejos y +4 Colocación.',
      condicion: { tipo: 'minuto', desde: 85 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { reflejos: 5, colocacion: 4 } },
    },
  ],
  capitan: {
    nombre: 'El Cóndor',
    descripcion: 'Con el brazalete, mientras el equipo va ganando: todos los defensas ganan +3 Anticipación y +2 Compostura.',
    condicion: { tipo: 'marcador', estado: 'ganando' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { anticipacion: 3, compostura: 2 } },
  },
};
