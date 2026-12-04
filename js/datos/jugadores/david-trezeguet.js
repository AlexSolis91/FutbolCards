// David Trezeguet. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Delantero de área a la par de Lautaro y
// Raúl (88), por debajo de Shevchenko (89).
export default {
  id: 'david-trezeguet',
  nombre: 'David Trezeguet',
  nacion: 'Francia',
  escuela: 'Potencia',
  categoria: 'figura',
  roles: ['delanteroArea'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 92, cabeza: 88, tiroLejano: 76,
    paseCorto: 76, paseLargo: 66, vision: 74, centros: 64,
    regate: 78, control: 84,
    entrada: 36, marcaje: 28, anticipacion: 74,
    velocidad: 78, resistencia: 76, fuerza: 76, salto: 86,
    posicionamiento: 90, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Socio de Del Piero',
      descripcion: 'Si Alessandro Del Piero está en el once: él gana +3 Definición y +3 Posicionamiento.',
      condicion: { tipo: 'pareja', jugadores: ['alessandro-del-piero'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 3, posicionamiento: 3 } },
    },
    {
      nombre: 'A quemarropa',
      descripcion: 'Siempre: el portero rival pierde 2 Reflejos.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'POR' } }, atributos: { reflejos: -2 } },
    },
  ],
  capitan: {
    nombre: 'Gol de oro',
    descripcion: 'Con el brazalete, si el equipo juega Directo: todos los delanteros ganan +2 Cabeza y +2 Posicionamiento.',
    condicion: { tipo: 'tactica', ofensiva: ['directo'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { cabeza: 2, posicionamiento: 2 } },
  },
};
