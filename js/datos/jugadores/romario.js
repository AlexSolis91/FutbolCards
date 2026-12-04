// Romário. Categoría Estrella: solo Épico y Legendario (Mejor Jugador FIFA
// 1994). Atributos en Legendario (Épico resta 6). Como delantero interior,
// entre Henry (95.0) y Rummenigge (94.3).
export default {
  id: 'romario',
  nombre: 'Romário',
  nacion: 'Brasil',
  escuela: 'Jogo bonito',
  categoria: 'estrella',
  roles: ['interior', 'delanteroArea', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 99, cabeza: 76, tiroLejano: 85,
    paseCorto: 86, paseLargo: 70, vision: 86, centros: 74,
    regate: 95, control: 96,
    entrada: 30, marcaje: 26, anticipacion: 84,
    velocidad: 94, resistencia: 74, fuerza: 72, salto: 70,
    posicionamiento: 98, compostura: 98,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Cola de vaca',
      descripcion: 'Siempre: los Centrales rivales pierden 2 Entrada.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'central' } }, atributos: { entrada: -2 } },
    },
    {
      nombre: 'Ro-Ro',
      descripcion: 'Si Ronaldo Nazário está en el once: todos los delanteros ganan +2 Regate y +2 Definición.',
      condicion: { tipo: 'pareja', jugadores: ['ronaldo-nazario'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { regate: 2, definicion: 2 } },
    },
  ],
  capitan: {
    nombre: 'Baixinho',
    descripcion: 'Con el brazalete: todos los delanteros ganan +3 Definición, pero pierden 2 Resistencia.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 3, resistencia: -2 } },
  },
};
