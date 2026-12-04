// Jesús «Cabrito» Arellano. Categoría Base: solo Común y Raro (una sola
// bonificación). Atributos en Raro (Común resta 6). Fútbol mexicano: claramente
// por debajo de Gignac, Cabinho y Cardozo (82).
export default {
  id: 'jesus-arellano',
  nombre: 'Jesús Arellano',
  nacion: 'México',
  escuela: 'Jogo bonito',
  categoria: 'base',
  roles: ['extremo', 'interior'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 72, cabeza: 58, tiroLejano: 72,
    paseCorto: 76, paseLargo: 70, vision: 75, centros: 77,
    regate: 83, control: 79,
    entrada: 44, marcaje: 36, anticipacion: 62,
    velocidad: 82, resistencia: 78, fuerza: 62, salto: 60,
    posicionamiento: 72, compostura: 72,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Lujos del Cabrito',
      descripcion: 'Siempre: él gana +4 Regate y +2 Control, pero pierde 2 Compostura.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { regate: 4, control: 2, compostura: -2 } },
    },
  ],
  capitan: {
    nombre: 'El Tri del 2002',
    descripcion: 'Con el brazalete, si Rafael Márquez está en el once: todos los mediocampistas y delanteros ganan +2 Resistencia y +1 Velocidad.',
    condicion: { tipo: 'pareja', jugadores: ['rafael-marquez'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { resistencia: 2, velocidad: 1 } },
  },
};
