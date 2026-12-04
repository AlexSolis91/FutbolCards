// Adolfo «Bofo» Bautista. Categoría Base: solo Común y Raro (una sola
// bonificación). Atributos en Raro (Común resta 6). Fútbol mexicano:
// claramente por debajo de Gignac, Cabinho y Cardozo (82); como segundo
// delantero, a la altura de Lucas Lobos (79.4).
export default {
  id: 'adolfo-bautista',
  nombre: 'Adolfo Bautista',
  nacion: 'México',
  escuela: 'Jogo bonito',
  categoria: 'base',
  roles: ['segundoDelantero', 'mediapunta'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 76, cabeza: 62, tiroLejano: 76,
    paseCorto: 77, paseLargo: 70, vision: 78, centros: 72,
    regate: 85, control: 81,
    entrada: 40, marcaje: 32, anticipacion: 64,
    velocidad: 76, resistencia: 74, fuerza: 66, salto: 62,
    posicionamiento: 74, compostura: 70,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Provocador',
      descripcion: 'Siempre: los defensas rivales pierden 2 Compostura.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'DEF' } }, atributos: { compostura: -2 } },
    },
  ],
  capitan: {
    nombre: 'Rebaño Sagrado',
    descripcion: 'Con el brazalete, si Ramón Morales está en el once: todos los delanteros ganan +2 Regate y +1 Control.',
    condicion: { tipo: 'pareja', jugadores: ['ramon-morales'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { regate: 2, control: 1 } },
  },
};
