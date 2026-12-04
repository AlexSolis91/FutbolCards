// Daniel Passarella. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Central entre Maldini/Baresi (97)
// y Ramos (95).
export default {
  id: 'daniel-passarella',
  nombre: 'Daniel Passarella',
  nacion: 'Argentina',
  escuela: 'Garra',
  categoria: 'estrella',
  roles: ['central', 'libero'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 78, cabeza: 94, tiroLejano: 84,
    paseCorto: 86, paseLargo: 88, vision: 82, centros: 70,
    regate: 76, control: 84,
    entrada: 97, marcaje: 97, anticipacion: 97,
    velocidad: 84, resistencia: 90, fuerza: 95, salto: 94,
    posicionamiento: 96, compostura: 94,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Sube al área',
      descripcion: 'Si el equipo juega Directo: él gana +5 Cabeza y +4 Definición, pero pierde 2 Posicionamiento.',
      condicion: { tipo: 'tactica', ofensiva: ['directo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 5, definicion: 4, posicionamiento: -2 } },
    },
    {
      nombre: 'Escudo del Diez',
      descripcion: 'Si Diego Maradona está en el once: todos los defensas ganan +2 Fuerza y +2 Marcaje.',
      condicion: { tipo: 'pareja', jugadores: ['diego-maradona'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { fuerza: 2, marcaje: 2 } },
    },
  ],
  capitan: {
    nombre: 'El Gran Capitán',
    descripcion: 'Con el brazalete, mientras el equipo va ganando: todos los defensas ganan +3 Marcaje y +2 Fuerza.',
    condicion: { tipo: 'marcador', estado: 'ganando' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { marcaje: 3, fuerza: 2 } },
  },
};
