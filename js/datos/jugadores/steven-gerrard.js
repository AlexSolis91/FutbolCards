// Steven Gerrard. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). El mejor box-to-box de las Figuras (89),
// por encima de Vieira y Davids (88) y por debajo de Matthäus (Estrella, 95).
export default {
  id: 'steven-gerrard',
  nombre: 'Steven Gerrard',
  nacion: 'Inglaterra',
  escuela: 'Potencia',
  categoria: 'figura',
  roles: ['boxToBox', 'mediapunta'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 84, cabeza: 78, tiroLejano: 94,
    paseCorto: 90, paseLargo: 92, vision: 88, centros: 86,
    regate: 86, control: 88,
    entrada: 86, marcaje: 78, anticipacion: 87,
    velocidad: 82, resistencia: 92, fuerza: 86, salto: 78,
    posicionamiento: 89, compostura: 90,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Noche de Estambul',
      descripcion: 'En el segundo tiempo, mientras su equipo va perdiendo: él gana +5 Tiro lejano y +4 Resistencia.',
      condicion: { tipo: 'todas', condiciones: [{ tipo: 'minuto', desde: 46 }, { tipo: 'marcador', estado: 'perdiendo' }] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { tiroLejano: 5, resistencia: 4 } },
    },
    {
      nombre: 'Pase de cuarenta metros',
      descripcion: 'Si el equipo juega Directo: él gana +4 Pase largo y +2 Visión.',
      condicion: { tipo: 'tactica', ofensiva: ['directo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { paseLargo: 4, vision: 2 } },
    },
  ],
  capitan: {
    nombre: 'Capitán de Anfield',
    descripcion: 'Con el brazalete, si el equipo defiende con Presión alta: todos los mediocampistas ganan +2 Resistencia y +2 Entrada.',
    condicion: { tipo: 'tactica', defensiva: ['presionAlta'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { resistencia: 2, entrada: 2 } },
  },
};
