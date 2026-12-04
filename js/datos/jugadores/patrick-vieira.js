// Patrick Vieira. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). El mejor ancla de las Figuras, por
// encima de Rijkaard y Gattuso (88), y por debajo de Beckenbauer (92).
export default {
  id: 'patrick-vieira',
  nombre: 'Patrick Vieira',
  nacion: 'Francia',
  escuela: 'Potencia',
  categoria: 'figura',
  roles: ['ancla', 'boxToBox'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 70, cabeza: 80, tiroLejano: 80,
    paseCorto: 88, paseLargo: 80, vision: 80, centros: 66,
    regate: 84, control: 84,
    entrada: 91, marcaje: 86, anticipacion: 88,
    velocidad: 80, resistencia: 94, fuerza: 91, salto: 84,
    posicionamiento: 86, compostura: 85,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Arsenal de Wenger',
      descripcion: 'Si Thierry Henry está en el once: todos los delanteros ganan +2 Velocidad y +2 Definición.',
      condicion: { tipo: 'pareja', jugadores: ['thierry-henry'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { velocidad: 2, definicion: 2 } },
    },
    {
      nombre: 'Gigante en el medio',
      descripcion: 'Mientras su equipo va ganando: él gana +4 Entrada y +3 Fuerza.',
      condicion: { tipo: 'marcador', estado: 'ganando' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { entrada: 4, fuerza: 3 } },
    },
  ],
  capitan: {
    nombre: 'Capitán gunner',
    descripcion: 'Con el brazalete, si el equipo defiende en Bloque medio: todos los mediocampistas ganan +2 Entrada y +2 Anticipación.',
    condicion: { tipo: 'tactica', defensiva: ['bloqueMedio'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { entrada: 2, anticipacion: 2 } },
  },
};
