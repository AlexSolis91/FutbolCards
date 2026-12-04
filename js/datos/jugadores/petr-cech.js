// Petr Čech. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). Por debajo de Buffon y Neuer (94).
export default {
  id: 'petr-cech',
  nombre: 'Petr Čech',
  nacion: 'República Checa',
  escuela: 'Catenaccio',
  categoria: 'figura',
  roles: ['portero'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 12, cabeza: 30, tiroLejano: 20,
    paseCorto: 66, paseLargo: 72, vision: 62, centros: 25,
    regate: 32, control: 58,
    entrada: 24, marcaje: 20, anticipacion: 82,
    velocidad: 58, resistencia: 74, fuerza: 84, salto: 86,
    posicionamiento: 90, compostura: 90,
    reflejos: 92, colocacion: 92, juegoAereo: 91, juegoPie: 74,
  },
  bonificaciones: [
    {
      nombre: 'Cerrojo',
      descripcion: 'Mientras su equipo va ganando: él gana +4 Reflejos y +4 Colocación.',
      condicion: { tipo: 'marcador', estado: 'ganando' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { reflejos: 4, colocacion: 4 } },
    },
    {
      nombre: 'Muralla azul',
      descripcion: 'Si el equipo defiende en Bloque bajo: todos los defensas ganan +2 Marcaje y +2 Posicionamiento.',
      condicion: { tipo: 'tactica', defensiva: ['bloqueBajo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { marcaje: 2, posicionamiento: 2 } },
    },
  ],
  capitan: {
    nombre: 'El hombre del casco',
    descripcion: 'Con el brazalete: los delanteros rivales pierden 1 Compostura y 1 Definición.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'DEL' } }, atributos: { compostura: -1, definicion: -1 } },
  },
};
