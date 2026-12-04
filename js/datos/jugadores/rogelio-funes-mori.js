// Rogelio Funes Mori. Categoría Base: solo Común y Raro (una sola
// bonificación). Atributos en Raro (Común resta 6). Fútbol mexicano: por
// debajo de Gignac, Cabinho y Cardozo (82), a la altura de Suazo (80.4).
export default {
  id: 'rogelio-funes-mori',
  nombre: 'Rogelio Funes Mori',
  nacion: 'México',
  escuela: 'Garra',
  categoria: 'base',
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 83, cabeza: 76, tiroLejano: 74,
    paseCorto: 72, paseLargo: 62, vision: 68, centros: 62,
    regate: 72, control: 76,
    entrada: 44, marcaje: 34, anticipacion: 72,
    velocidad: 74, resistencia: 78, fuerza: 76, salto: 76,
    posicionamiento: 82, compostura: 78,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Pelotazo al Mellizo',
      descripcion: 'Si el equipo ataca en Directo: él gana +3 Cabeza y +2 Fuerza.',
      condicion: { tipo: 'tactica', ofensiva: ['directo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 3, fuerza: 2 } },
    },
  ],
  capitan: {
    nombre: 'Herencia rayada',
    descripcion: 'Con el brazalete, si Jesús Arellano está en el once: todos los delanteros ganan +2 Definición y +1 Cabeza.',
    condicion: { tipo: 'pareja', jugadores: ['jesus-arellano'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 2, cabeza: 1 } },
  },
};
