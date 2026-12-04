// Frank Lampard. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Box-to-box justo por debajo de Gerrard
// (89), a la par de Vieira y Davids (88-89).
export default {
  id: 'frank-lampard',
  nombre: 'Frank Lampard',
  nacion: 'Inglaterra',
  escuela: 'Vértigo',
  categoria: 'figura',
  roles: ['boxToBox', 'mediapunta'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 88, cabeza: 78, tiroLejano: 93,
    paseCorto: 89, paseLargo: 86, vision: 86, centros: 80,
    regate: 84, control: 87,
    entrada: 83, marcaje: 74, anticipacion: 88,
    velocidad: 78, resistencia: 94, fuerza: 84, salto: 76,
    posicionamiento: 90, compostura: 90,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Goleador desde el medio',
      descripcion: 'Siempre: él gana +4 Definición y +3 Posicionamiento, pero pierde 3 Entrada.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 4, posicionamiento: 3, entrada: -3 } },
    },
    {
      nombre: 'El eterno dilema',
      descripcion: 'Si Steven Gerrard también está en el once: él gana +3 Tiro lejano, pero pierde 2 Posicionamiento.',
      condicion: { tipo: 'pareja', jugadores: ['steven-gerrard'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { tiroLejano: 3, posicionamiento: -2 } },
    },
  ],
  capitan: {
    nombre: 'Capitán blue',
    descripcion: 'Con el brazalete, si el equipo ataca al Contraataque: todos los mediocampistas ganan +2 Definición y +2 Velocidad.',
    condicion: { tipo: 'tactica', ofensiva: ['contraataque'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { definicion: 2, velocidad: 2 } },
  },
};
