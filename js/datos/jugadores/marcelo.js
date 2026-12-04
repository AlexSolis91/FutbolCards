// Marcelo. Categoría Estrella con 3 rarezas: Raro, Épico y Legendario.
// Atributos en Legendario (Épico resta 6, Raro resta 12). Como carrilero, a la
// par de Roberto Carlos, Cafu y Alves (91); defiende menos que ellos.
export default {
  id: 'marcelo',
  nombre: 'Marcelo',
  nacion: 'Brasil',
  escuela: 'Jogo bonito',
  categoria: 'estrella',
  rarezas: ['raro', 'epico', 'legendario'],
  roles: ['carrilero', 'lateral'],
  pie: 'izquierdo',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 77, cabeza: 69, tiroLejano: 85,
    paseCorto: 96, paseLargo: 90, vision: 91, centros: 96,
    regate: 98, control: 97,
    entrada: 85, marcaje: 79, anticipacion: 85,
    velocidad: 94, resistencia: 93, fuerza: 81, salto: 71,
    posicionamiento: 79, compostura: 92,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Baile con Cristiano',
      descripcion: 'Si Cristiano Ronaldo está en el once: él gana +3 Centros y +3 Pase corto.',
      condicion: { tipo: 'pareja', jugadores: ['cristiano-ronaldo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { centros: 3, paseCorto: 3 } },
    },
    {
      nombre: 'Lateral o extremo',
      descripcion: 'Si el equipo ataca por Bandas: él gana +5 Regate y +3 Velocidad, pero pierde 4 Marcaje.',
      condicion: { tipo: 'tactica', ofensiva: ['bandas'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { regate: 5, velocidad: 3, marcaje: -4 } },
    },
  ],
  capitan: {
    nombre: 'Remontada',
    descripcion: 'Con el brazalete, mientras el equipo va perdiendo: todos los defensas y mediocampistas ganan +3 Velocidad y +2 Centros.',
    condicion: { tipo: 'marcador', estado: 'perdiendo' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['DEF', 'MED'] } }, atributos: { velocidad: 3, centros: 2 } },
  },
};
