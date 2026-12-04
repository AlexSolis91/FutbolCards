// Robin van Persie. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Delantero de área a la par de Raúl,
// Lautaro y Trezeguet (88), por debajo de Shevchenko (89).
export default {
  id: 'robin-van-persie',
  nombre: 'Robin van Persie',
  nacion: 'Países Bajos',
  escuela: 'Fútbol total',
  categoria: 'figura',
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'izquierdo',
  pieMalo: 2,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 93, cabeza: 84, tiroLejano: 88,
    paseCorto: 85, paseLargo: 78, vision: 84, centros: 78,
    regate: 86, control: 90,
    entrada: 38, marcaje: 30, anticipacion: 72,
    velocidad: 80, resistencia: 78, fuerza: 78, salto: 80,
    posicionamiento: 90, compostura: 88,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Holandés volador',
      descripcion: 'Mientras el partido está empatado: él gana +5 Cabeza y +3 Salto.',
      condicion: { tipo: 'marcador', estado: 'empatando' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 5, salto: 3 } },
    },
    {
      nombre: 'Zurda de seda',
      descripcion: 'Si el equipo ataca con Posesión: él gana +3 Control y +3 Tiro lejano.',
      condicion: { tipo: 'tactica', ofensiva: ['posesion'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { control: 3, tiroLejano: 3 } },
    },
  ],
  capitan: {
    nombre: 'Brazalete naranja',
    descripcion: 'Con el brazalete, mientras el equipo va ganando: todos los delanteros ganan +2 Control y +2 Compostura.',
    condicion: { tipo: 'marcador', estado: 'ganando' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { control: 2, compostura: 2 } },
  },
};
