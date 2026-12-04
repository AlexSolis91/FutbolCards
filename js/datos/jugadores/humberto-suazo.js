// Humberto Suazo. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). Entre Gignac (81,45) y Franco (80).
export default {
  id: 'humberto-suazo',
  nombre: 'Humberto Suazo',
  nacion: 'Chile',
  escuela: 'Garra',
  categoria: 'base',
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 84, cabeza: 78, tiroLejano: 78,
    paseCorto: 75, paseLargo: 66, vision: 74, centros: 62,
    regate: 78, control: 79,
    entrada: 40, marcaje: 30, anticipacion: 66,
    velocidad: 74, resistencia: 70, fuerza: 76, salto: 74,
    posicionamiento: 83, compostura: 81,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Chupete',
      descripcion: 'Mientras su equipo va perdiendo: él gana +5 Definición y +4 Compostura.',
      condicion: { tipo: 'marcador', estado: 'perdiendo' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 5, compostura: 4 } },
    },
  ],
  capitan: {
    nombre: 'Gol tempranero',
    descripcion: 'Con el brazalete, hasta el minuto 20: todos los delanteros ganan +4 Definición y +3 Posicionamiento.',
    condicion: { tipo: 'minuto', hasta: 20 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 4, posicionamiento: 3 } },
  },
};
