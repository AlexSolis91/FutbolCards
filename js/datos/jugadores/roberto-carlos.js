// Roberto Carlos. Categoría Estrella con 3 rarezas: Raro, Épico y Legendario.
// Atributos en Legendario (Épico resta 6, Raro resta 12).
export default {
  id: 'roberto-carlos',
  nombre: 'Roberto Carlos',
  nacion: 'Brasil',
  escuela: 'Jogo bonito',
  categoria: 'estrella',
  rarezas: ['raro', 'epico', 'legendario'],
  roles: ['carrilero', 'lateral'],
  pie: 'izquierdo',
  pieMalo: 2,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-25)
  atributos: {
    definicion: 75, cabeza: 69, tiroLejano: 98,
    paseCorto: 89, paseLargo: 87, vision: 83, centros: 95,
    regate: 89, control: 89,
    entrada: 89, marcaje: 85, anticipacion: 87,
    velocidad: 99, resistencia: 99, fuerza: 89, salto: 75,
    posicionamiento: 83, compostura: 89,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Cohete por la banda',
      descripcion: 'Si juega de Carrilero o Lateral: él gana +3 Centros y +2 Velocidad.',
      condicion: { tipo: 'rol', roles: ['carrilero', 'lateral'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { centros: 3, velocidad: 2 } },
    },
    {
      nombre: 'Servicio al área',
      descripcion: 'Con al menos 2 delanteros compañeros: todos los delanteros ganan +2 Cabeza y +2 Posicionamiento.',
      condicion: { tipo: 'companeros', filtro: { linea: 'DEL' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { cabeza: 2, posicionamiento: 2 } },
    },
  ],
  capitan: {
    nombre: 'Galáctico',
    descripcion: 'Con el brazalete: todos los defensas ganan +2 Velocidad y +1 Centros.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { velocidad: 2, centros: 1 } },
  },
};
