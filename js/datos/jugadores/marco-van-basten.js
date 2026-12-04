// Marco van Basten. Categoría Estrella: solo Épico y Legendario (tres Balones
// de Oro). Atributos en Legendario (Épico resta 6). Delantero de área entre
// Pelé (94,5) y Ronaldo Nazário (93,4).
export default {
  id: 'marco-van-basten',
  nombre: 'Marco van Basten',
  nacion: 'Países Bajos',
  escuela: 'Fútbol total',
  categoria: 'estrella',
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 99, cabeza: 94, tiroLejano: 90,
    paseCorto: 87, paseLargo: 78, vision: 87, centros: 78,
    regate: 92, control: 96,
    entrada: 40, marcaje: 32, anticipacion: 76,
    velocidad: 86, resistencia: 80, fuerza: 86, salto: 91,
    posicionamiento: 97, compostura: 97,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Tobillo de cristal',
      descripcion: 'Siempre: él gana +4 Definición y +3 Control, pero pierde 7 Resistencia.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 4, control: 3, resistencia: -7 } },
    },
    {
      nombre: 'Los tres tulipanes',
      descripcion: 'Si Ruud Gullit y Frank Rijkaard están en el once: todos los mediocampistas y delanteros ganan +2 Control y +2 Posicionamiento.',
      condicion: { tipo: 'pareja', jugadores: ['ruud-gullit', 'frank-rijkaard'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { control: 2, posicionamiento: 2 } },
    },
  ],
  capitan: {
    nombre: 'Volea de Múnich',
    descripcion: 'Con el brazalete, del minuto 46 al 65: todos los delanteros ganan +5 Definición y +4 Compostura.',
    condicion: { tipo: 'minuto', desde: 46, hasta: 65 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 5, compostura: 4 } },
  },
};
