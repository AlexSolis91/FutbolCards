// Ramón Morales. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). Fútbol mexicano: claramente por debajo
// de Gignac, Cabinho y Cardozo (82); como extremo, justo debajo de Arellano (79.6).
export default {
  id: 'ramon-morales',
  nombre: 'Ramón Morales',
  nacion: 'México',
  escuela: 'Garra',
  categoria: 'base',
  roles: ['extremo', 'regista'],
  pie: 'izquierdo',
  pieMalo: 2,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 74, cabeza: 60, tiroLejano: 80,
    paseCorto: 80, paseLargo: 84, vision: 80, centros: 86,
    regate: 77, control: 79,
    entrada: 52, marcaje: 44, anticipacion: 66,
    velocidad: 77, resistencia: 82, fuerza: 64, salto: 60,
    posicionamiento: 74, compostura: 78,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Zurda rojiblanca',
      descripcion: 'Si el equipo ataca por Bandas: todos los delanteros ganan +2 Cabeza y +1 Posicionamiento.',
      condicion: { tipo: 'tactica', ofensiva: ['bandas'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { cabeza: 2, posicionamiento: 1 } },
    },
  ],
  capitan: {
    nombre: 'Ídolo del Rebaño',
    descripcion: 'Con el brazalete, si el equipo ataca con Posesión: todos los mediocampistas ganan +2 Pase largo y +1 Visión.',
    condicion: { tipo: 'tactica', ofensiva: ['posesion'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { paseLargo: 2, vision: 1 } },
  },
};
