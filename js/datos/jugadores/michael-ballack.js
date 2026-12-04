// Michael Ballack. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Box-to-box a la par de Lampard y Vieira
// (88-89), por debajo de Gerrard (89).
export default {
  id: 'michael-ballack',
  nombre: 'Michael Ballack',
  nacion: 'Alemania',
  escuela: 'Potencia',
  categoria: 'figura',
  roles: ['boxToBox', 'mediapunta'],
  pie: 'derecho',
  pieMalo: 5,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 84, cabeza: 90, tiroLejano: 90,
    paseCorto: 88, paseLargo: 86, vision: 86, centros: 78,
    regate: 84, control: 87,
    entrada: 86, marcaje: 80, anticipacion: 88,
    velocidad: 78, resistencia: 92, fuerza: 88, salto: 88,
    posicionamiento: 89, compostura: 89,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Rey del juego aéreo',
      descripcion: 'Siempre: él gana +3 Cabeza y +3 Salto, pero pierde 2 Velocidad.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 3, salto: 3, velocidad: -2 } },
    },
    {
      nombre: 'Nunca se rinde',
      descripcion: 'Desde el minuto 75, mientras su equipo va perdiendo: él gana +5 Cabeza y +4 Definición.',
      condicion: { tipo: 'todas', condiciones: [{ tipo: 'minuto', desde: 75 }, { tipo: 'marcador', estado: 'perdiendo' }] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 5, definicion: 4 } },
    },
  ],
  capitan: {
    nombre: 'Kapitän',
    descripcion: 'Con el brazalete, mientras el partido está empatado: todos los mediocampistas ganan +2 Tiro lejano y +2 Compostura.',
    condicion: { tipo: 'marcador', estado: 'empatando' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { tiroLejano: 2, compostura: 2 } },
  },
};
