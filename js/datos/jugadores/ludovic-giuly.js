// Ludovic Giuly. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). Como extremo, muy por debajo de las
// Figuras (Robinho 87.6) y por encima de Arellano (79.6).
export default {
  id: 'ludovic-giuly',
  nombre: 'Ludovic Giuly',
  nacion: 'Francia',
  escuela: 'Vértigo',
  categoria: 'base',
  roles: ['extremo', 'interior'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 76, cabeza: 58, tiroLejano: 76,
    paseCorto: 80, paseLargo: 70, vision: 78, centros: 76,
    regate: 83, control: 82,
    entrada: 46, marcaje: 36, anticipacion: 68,
    velocidad: 86, resistencia: 82, fuerza: 60, salto: 62,
    posicionamiento: 78, compostura: 78,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Arranque eléctrico',
      descripcion: 'Hasta el minuto 15: él gana +4 Velocidad y +2 Definición.',
      condicion: { tipo: 'minuto', hasta: 15 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { velocidad: 4, definicion: 2 } },
    },
  ],
  capitan: {
    nombre: 'Capitán del Mónaco',
    descripcion: 'Con el brazalete, si el equipo ataca al Contraataque: todos los delanteros ganan +2 Velocidad y +1 Definición.',
    condicion: { tipo: 'tactica', ofensiva: ['contraataque'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { velocidad: 2, definicion: 1 } },
  },
};
