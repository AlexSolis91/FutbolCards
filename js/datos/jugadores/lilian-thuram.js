// Lilian Thuram. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Central a la par de Nesta y Cannavaro
// (89); además, buen lateral.
export default {
  id: 'lilian-thuram',
  nombre: 'Lilian Thuram',
  nacion: 'Francia',
  escuela: 'Fútbol total',
  categoria: 'figura',
  roles: ['central', 'lateral'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 60, cabeza: 80, tiroLejano: 66,
    paseCorto: 80, paseLargo: 74, vision: 70, centros: 78,
    regate: 74, control: 78,
    entrada: 90, marcaje: 90, anticipacion: 88,
    velocidad: 88, resistencia: 88, fuerza: 88, salto: 84,
    posicionamiento: 88, compostura: 86,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Doblete en la semifinal',
      descripcion: 'Mientras su equipo va perdiendo: él gana +5 Definición y +3 Tiro lejano.',
      condicion: { tipo: 'marcador', estado: 'perdiendo' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 5, tiroLejano: 3 } },
    },
    {
      nombre: 'Muro bianconero',
      descripcion: 'Si Fabio Cannavaro está en el once: él gana +3 Velocidad y +3 Marcaje.',
      condicion: { tipo: 'pareja', jugadores: ['fabio-cannavaro'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { velocidad: 3, marcaje: 3 } },
    },
  ],
  capitan: {
    nombre: 'Marcaje de campeón',
    descripcion: 'Con el brazalete, si el equipo defiende con Marcaje al hombre: todos los defensas ganan +2 Marcaje y +2 Velocidad.',
    condicion: { tipo: 'tactica', defensiva: ['marcajeHombre'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { marcaje: 2, velocidad: 2 } },
  },
};
