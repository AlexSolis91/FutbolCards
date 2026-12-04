// Alessandro Del Piero. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). A la par de Totti (89).
export default {
  id: 'alessandro-del-piero',
  nombre: 'Alessandro Del Piero',
  nacion: 'Italia',
  escuela: 'Jogo bonito',
  categoria: 'figura',
  roles: ['segundoDelantero', 'mediapunta', 'interior'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 90, cabeza: 70, tiroLejano: 86,
    paseCorto: 87, paseLargo: 80, vision: 88, centros: 82,
    regate: 91, control: 91,
    entrada: 40, marcaje: 32, anticipacion: 72,
    velocidad: 84, resistencia: 82, fuerza: 70, salto: 66,
    posicionamiento: 87, compostura: 87,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Zona Del Piero',
      descripcion: 'Mientras el partido está empatado: él gana +4 Tiro lejano y +3 Compostura.',
      condicion: { tipo: 'marcador', estado: 'empatando' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { tiroLejano: 4, compostura: 3 } },
    },
    {
      nombre: 'Juventus eterna',
      descripcion: 'Si Gianluigi Buffon está en el once: el portero y todos los defensas ganan +2 Posicionamiento y +1 Compostura.',
      condicion: { tipo: 'pareja', jugadores: ['gianluigi-buffon'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['POR', 'DEF'] } }, atributos: { posicionamiento: 2, compostura: 1 } },
    },
  ],
  capitan: {
    nombre: 'Pinturicchio',
    descripcion: 'Con el brazalete, mientras el equipo va perdiendo: todos los mediocampistas y delanteros ganan +2 Control y +2 Compostura.',
    condicion: { tipo: 'marcador', estado: 'perdiendo' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { control: 2, compostura: 2 } },
  },
};
