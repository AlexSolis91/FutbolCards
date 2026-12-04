// David Villa. Categoría Figura: Raro y Épico. Máximo goleador de la
// historia de España. Atributos en Épico (Raro resta 6). Como delantero
// interior, debajo de Robben (89.0) y Salah (88.8).
export default {
  id: 'david-villa',
  nombre: 'David Villa',
  nacion: 'España',
  escuela: 'Tiki-taka',
  categoria: 'figura',
  roles: ['interior', 'segundoDelantero', 'delanteroArea'],
  pie: 'derecho',
  pieMalo: 5,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 92, cabeza: 72, tiroLejano: 86,
    paseCorto: 84, paseLargo: 72, vision: 82, centros: 76,
    regate: 87, control: 88,
    entrada: 42, marcaje: 34, anticipacion: 78,
    velocidad: 88, resistencia: 84, fuerza: 70, salto: 70,
    posicionamiento: 88, compostura: 88,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Tiki-taka de Sudáfrica',
      descripcion: 'Si Xavi e Iniesta están en el once: todos los delanteros ganan +2 Posicionamiento y +2 Definición.',
      condicion: { tipo: 'pareja', jugadores: ['xavi-hernandez', 'andres-iniesta'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { posicionamiento: 2, definicion: 2 } },
    },
    {
      nombre: 'Desmarque al espacio',
      descripcion: 'Siempre: los Líberos rivales pierden 2 Posicionamiento.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'libero' } }, atributos: { posicionamiento: -2 } },
    },
  ],
  capitan: {
    nombre: 'El Guaje',
    descripcion: 'Con el brazalete, del minuto 30 al 60: todos los delanteros ganan +2 Definición y +1 Control.',
    condicion: { tipo: 'minuto', desde: 30, hasta: 60 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 2, control: 1 } },
  },
};
