// Adriano. Categoría Figura: Raro y Épico. Atributos en Épico (Raro resta 6).
// Como delantero de área, entre Lautaro (88.5) y Trezeguet / Van Persie (88.3).
export default {
  id: 'adriano',
  nombre: 'Adriano',
  nacion: 'Brasil',
  escuela: 'Potencia',
  categoria: 'figura',
  roles: ['delanteroArea', 'interior'],
  pie: 'izquierdo',
  pieMalo: 2,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 91, cabeza: 84, tiroLejano: 94,
    paseCorto: 78, paseLargo: 70, vision: 76, centros: 70,
    regate: 84, control: 85,
    entrada: 40, marcaje: 32, anticipacion: 74,
    velocidad: 84, resistencia: 80, fuerza: 95, salto: 82,
    posicionamiento: 87, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Zurdazo de cañón',
      descripcion: 'Si el equipo ataca en Directo: él gana +4 Tiro lejano y +2 Fuerza.',
      condicion: { tipo: 'tactica', ofensiva: ['directo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { tiroLejano: 4, fuerza: 2 } },
    },
    {
      nombre: 'Lima 2004',
      descripcion: 'Desde el minuto 88: él gana +5 Definición y +2 Compostura.',
      condicion: { tipo: 'minuto', desde: 88 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 5, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'El Emperador',
    descripcion: 'Con el brazalete: todos los delanteros ganan +2 Fuerza y +1 Tiro lejano.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { fuerza: 2, tiroLejano: 1 } },
  },
};
