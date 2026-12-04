// Rivaldo. Categoría Estrella: solo Épico y Legendario (Balón de Oro 1999).
// Atributos en Legendario (Épico resta 6). Como mediapunta, entre Iniesta
// (95.4) y Baggio (94.8).
export default {
  id: 'rivaldo',
  nombre: 'Rivaldo',
  nacion: 'Brasil',
  escuela: 'Jogo bonito',
  categoria: 'estrella',
  roles: ['mediapunta', 'interior', 'segundoDelantero'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 94, cabeza: 80, tiroLejano: 98,
    paseCorto: 93, paseLargo: 88, vision: 94, centros: 84,
    regate: 96, control: 96,
    entrada: 44, marcaje: 36, anticipacion: 76,
    velocidad: 88, resistencia: 84, fuerza: 80, salto: 80,
    posicionamiento: 90, compostura: 95,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Noche ante el Valencia',
      descripcion: 'Desde el minuto 85: él gana +4 Definición y +3 Tiro lejano.',
      condicion: { tipo: 'minuto', desde: 85 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 4, tiroLejano: 3 } },
    },
    {
      nombre: 'Las tres R',
      descripcion: 'Si Ronaldo Nazário y Ronaldinho están en el once: todos los mediocampistas y delanteros ganan +2 Regate y +2 Definición.',
      condicion: { tipo: 'pareja', jugadores: ['ronaldo-nazario', 'ronaldinho'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { regate: 2, definicion: 2 } },
    },
  ],
  capitan: {
    nombre: 'Zurda de oro',
    descripcion: 'Con el brazalete: todos los mediocampistas ganan +2 Tiro lejano y +1 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { tiroLejano: 2, compostura: 1 } },
  },
};
