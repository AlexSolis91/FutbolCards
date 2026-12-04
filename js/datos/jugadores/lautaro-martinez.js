// Lautaro Martínez. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Un punto por debajo de Shevchenko y Raúl (89).
export default {
  id: 'lautaro-martinez',
  nombre: 'Lautaro Martínez',
  nacion: 'Argentina',
  escuela: 'Garra',
  categoria: 'figura',
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 91, cabeza: 87, tiroLejano: 80,
    paseCorto: 81, paseLargo: 70, vision: 79, centros: 68,
    regate: 83, control: 86,
    entrada: 50, marcaje: 40, anticipacion: 74,
    velocidad: 83, resistencia: 88, fuerza: 85, salto: 88,
    posicionamiento: 89, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Embestida del Toro',
      descripcion: 'Desde el minuto 70: él gana +5 Definición y +4 Cabeza.',
      condicion: { tipo: 'minuto', desde: 70 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 5, cabeza: 4 } },
    },
    {
      nombre: 'Acoso al central',
      descripcion: 'Si el equipo defiende con Presión alta: los defensas rivales pierden 2 Compostura y 1 Pase corto.',
      condicion: { tipo: 'tactica', defensiva: ['presionAlta'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'DEF' } }, atributos: { compostura: -2, paseCorto: -1 } },
    },
  ],
  capitan: {
    nombre: 'Rompe empates',
    descripcion: 'Con el brazalete, mientras el partido está empatado: todos los delanteros ganan +2 Posicionamiento y +2 Definición.',
    condicion: { tipo: 'marcador', estado: 'empatando' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { posicionamiento: 2, definicion: 2 } },
  },
};
