// Johan Cruyff. Categoría Estrella: solo Épico y Legendario (tres Balones de
// Oro). Atributos en Legendario (Épico resta 6). A la par de Zidane y
// Ronaldinho (95), sin llegar al 96 de la cúspide.
export default {
  id: 'johan-cruyff',
  nombre: 'Johan Cruyff',
  nacion: 'Países Bajos',
  escuela: 'Fútbol total',
  categoria: 'estrella',
  roles: ['falso9', 'mediapunta', 'segundoDelantero', 'interior'],
  pie: 'derecho',
  pieMalo: 5,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 91, cabeza: 78, tiroLejano: 87,
    paseCorto: 95, paseLargo: 90, vision: 96, centros: 88,
    regate: 96, control: 96,
    entrada: 46, marcaje: 40, anticipacion: 80,
    velocidad: 93, resistencia: 88, fuerza: 70, salto: 74,
    posicionamiento: 92, compostura: 95,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 22,
  },
  bonificaciones: [
    {
      nombre: 'Giro de Cruyff',
      descripcion: 'Siempre: los defensas rivales pierden 2 Entrada y 1 Marcaje.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'DEF' } }, atributos: { entrada: -2, marcaje: -1 } },
    },
    {
      nombre: 'La Naranja Mecánica',
      descripcion: 'Si el equipo ataca con Posesión y defiende con Presión alta: todo el equipo gana +2 Pase corto y +2 Resistencia.',
      condicion: { tipo: 'tactica', ofensiva: ['posesion'], defensiva: ['presionAlta'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'equipo' }, atributos: { paseCorto: 2, resistencia: 2 } },
    },
  ],
  capitan: {
    nombre: 'Que corra el balón',
    descripcion: 'Con el brazalete, mientras el equipo va ganando: todos los mediocampistas y delanteros ganan +3 Control y +2 Visión.',
    condicion: { tipo: 'marcador', estado: 'ganando' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { control: 3, vision: 2 } },
  },
};
