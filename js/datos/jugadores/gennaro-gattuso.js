// Gennaro Gattuso. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Ancla a la par de Davids y Rijkaard (88).
export default {
  id: 'gennaro-gattuso',
  nombre: 'Gennaro Gattuso',
  nacion: 'Italia',
  escuela: 'Garra',
  categoria: 'figura',
  roles: ['ancla', 'boxToBox'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 60, cabeza: 66, tiroLejano: 72,
    paseCorto: 81, paseLargo: 72, vision: 70, centros: 62,
    regate: 72, control: 76,
    entrada: 92, marcaje: 88, anticipacion: 88,
    velocidad: 78, resistencia: 95, fuerza: 85, salto: 70,
    posicionamiento: 86, compostura: 80,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Ringhio',
      descripcion: 'Siempre: los mediocampistas rivales pierden 2 Control y 1 Pase corto.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'MED' } }, atributos: { control: -2, paseCorto: -1 } },
    },
    {
      nombre: 'Guardaespaldas de Pirlo',
      descripcion: 'Si Andrea Pirlo está en el once: todos los Regista ganan +3 Compostura y +2 Visión.',
      condicion: { tipo: 'pareja', jugadores: ['andrea-pirlo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { rol: 'regista' } }, atributos: { compostura: 3, vision: 2 } },
    },
  ],
  capitan: {
    nombre: 'Corazón rossonero',
    descripcion: 'Con el brazalete, mientras el equipo va perdiendo: todos los mediocampistas ganan +3 Entrada y +2 Fuerza.',
    condicion: { tipo: 'marcador', estado: 'perdiendo' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { entrada: 3, fuerza: 2 } },
  },
};
