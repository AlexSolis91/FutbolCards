// Carlos Salcido. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). Fútbol mexicano: claramente por debajo
// de Gignac, Cabinho y Cardozo (82).
export default {
  id: 'carlos-salcido',
  nombre: 'Carlos Salcido',
  nacion: 'México',
  escuela: 'Garra',
  categoria: 'base',
  roles: ['lateral', 'carrilero', 'ancla'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 60, cabeza: 66, tiroLejano: 80,
    paseCorto: 76, paseLargo: 72, vision: 70, centros: 76,
    regate: 72, control: 74,
    entrada: 82, marcaje: 78, anticipacion: 78,
    velocidad: 82, resistencia: 84, fuerza: 78, salto: 70,
    posicionamiento: 78, compostura: 74,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 22,
  },
  bonificaciones: [
    {
      nombre: 'Lateral de hierro',
      descripcion: 'Siempre: los Delanteros interiores rivales pierden 2 Velocidad.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'interior' } }, atributos: { velocidad: -2 } },
    },
  ],
  capitan: {
    nombre: 'Pulmón mundialista',
    descripcion: 'Con el brazalete, hasta el minuto 30: todos los defensas ganan +2 Velocidad y +1 Entrada.',
    condicion: { tipo: 'minuto', hasta: 30 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { velocidad: 2, entrada: 1 } },
  },
};
