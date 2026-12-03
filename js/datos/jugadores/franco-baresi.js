// Franco Baresi. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Líbero detrás de Beckenbauer (95); como
// central, por debajo de Maldini (94) y Ramos (92).
export default {
  id: 'franco-baresi',
  nombre: 'Franco Baresi',
  nacion: 'Italia',
  escuela: 'Catenaccio',
  categoria: 'estrella',
  roles: ['libero', 'central'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 56, cabeza: 78, tiroLejano: 70,
    paseCorto: 90, paseLargo: 90, vision: 85, centros: 66,
    regate: 78, control: 85,
    entrada: 95, marcaje: 94, anticipacion: 97,
    velocidad: 82, resistencia: 88, fuerza: 80, salto: 78,
    posicionamiento: 96, compostura: 95,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Piscinin',
      descripcion: 'Si juega de Líbero o Central: él gana +3 Anticipación y +2 Entrada.',
      condicion: { tipo: 'rol', roles: ['libero', 'central'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { anticipacion: 3, entrada: 2 } },
    },
    {
      nombre: 'Trampa del fuera de juego',
      descripcion: 'Con al menos 2 compañeros de Lateral o Carrilero: todos los defensas ganan +2 Anticipación y +2 Posicionamiento.',
      condicion: { tipo: 'companeros', filtro: { rol: ['lateral', 'carrilero'] }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { anticipacion: 2, posicionamiento: 2 } },
    },
  ],
  capitan: {
    nombre: 'Capitán rossonero',
    descripcion: 'Con el brazalete: todos los defensas ganan +2 Posicionamiento y +1 Anticipación.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { posicionamiento: 2, anticipacion: 1 } },
  },
};
