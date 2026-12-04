// Deco. Categoría Figura con 3 rarezas: Común, Raro y Épico.
// Atributos en Épico (Raro resta 6, Común resta 12). Como mediapunta, debajo
// de Totti (89.3) y por encima de Lampard (87.4).
export default {
  id: 'deco',
  nombre: 'Deco',
  nacion: 'Portugal',
  escuela: 'Tiki-taka',
  categoria: 'figura',
  rarezas: ['comun', 'raro', 'epico'],
  roles: ['mediapunta', 'regista'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 80, cabeza: 62, tiroLejano: 82,
    paseCorto: 91, paseLargo: 84, vision: 90, centros: 80,
    regate: 88, control: 89,
    entrada: 66, marcaje: 52, anticipacion: 78,
    velocidad: 78, resistencia: 86, fuerza: 70, salto: 62,
    posicionamiento: 82, compostura: 88,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 22,
  },
  bonificaciones: [
    {
      nombre: 'Porto de Mourinho',
      descripcion: 'Si el equipo defiende en Bloque medio: todos los mediocampistas ganan +2 Anticipación y +2 Pase corto.',
      condicion: { tipo: 'tactica', defensiva: ['bloqueMedio'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { anticipacion: 2, paseCorto: 2 } },
    },
    {
      nombre: 'Pausa y pase',
      descripcion: 'Siempre: las Anclas rivales pierden 2 Anticipación.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'ancla' } }, atributos: { anticipacion: -2 } },
    },
  ],
  capitan: {
    nombre: 'Socio de Ronaldinho',
    descripcion: 'Con el brazalete, si Ronaldinho está en el once: todos los delanteros ganan +2 Control y +2 Posicionamiento.',
    condicion: { tipo: 'pareja', jugadores: ['ronaldinho'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { control: 2, posicionamiento: 2 } },
  },
};
