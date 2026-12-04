// Miroslav Klose. Categoría Figura: Raro y Épico. Máximo goleador de la
// historia de los Mundiales. Atributos en Épico (Raro resta 6). Como
// delantero de área, entre Shevchenko (89.1) y Lautaro (88.5).
export default {
  id: 'miroslav-klose',
  nombre: 'Miroslav Klose',
  nacion: 'Alemania',
  escuela: 'Potencia',
  categoria: 'figura',
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 89, cabeza: 93, tiroLejano: 72,
    paseCorto: 80, paseLargo: 66, vision: 76, centros: 64,
    regate: 76, control: 82,
    entrada: 46, marcaje: 38, anticipacion: 82,
    velocidad: 80, resistencia: 84, fuerza: 78, salto: 92,
    posicionamiento: 91, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Cabezazo en plancha',
      descripcion: 'Si el equipo ataca por Bandas: él gana +4 Cabeza y +2 Salto.',
      condicion: { tipo: 'tactica', ofensiva: ['bandas'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 4, salto: 2 } },
    },
    {
      nombre: 'Gol de oficio',
      descripcion: 'Desde el minuto 60: él gana +3 Definición y +2 Posicionamiento.',
      condicion: { tipo: 'minuto', desde: 60 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 3, posicionamiento: 2 } },
    },
  ],
  capitan: {
    nombre: 'Récord de 16 goles',
    descripcion: 'Con el brazalete: el portero rival pierde 2 Juego aéreo.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'POR' } }, atributos: { juegoAereo: -2 } },
  },
};
