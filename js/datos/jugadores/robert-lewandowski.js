// Robert Lewandowski. Categoría Estrella con 3 rarezas: Raro, Épico y
// Legendario (rarezas indicadas por el usuario). Atributos en Legendario
// (Épico resta 6, Raro resta 12). Delantero de área detrás de Cristiano (95),
// Pelé (94,5) y Ronaldo Nazário (93,4).
export default {
  id: 'robert-lewandowski',
  nombre: 'Robert Lewandowski',
  nacion: 'Polonia',
  escuela: 'Gegenpressing',
  categoria: 'estrella',
  rarezas: ['raro', 'epico', 'legendario'],
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 95, cabeza: 92, tiroLejano: 86,
    paseCorto: 84, paseLargo: 74, vision: 82, centros: 74,
    regate: 84, control: 90,
    entrada: 44, marcaje: 34, anticipacion: 76,
    velocidad: 82, resistencia: 86, fuerza: 87, salto: 88,
    posicionamiento: 94, compostura: 91,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Cinco en nueve minutos',
      descripcion: 'Si juega de Delantero de área: él gana +3 Posicionamiento y +2 Fuerza.',
      condicion: { tipo: 'rol', roles: ['delanteroArea'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { posicionamiento: 3, fuerza: 2 } },
    },
    {
      nombre: 'Presión alta',
      descripcion: 'Con al menos 2 compañeros de escuela Gegenpressing: todos los de Gegenpressing ganan +2 Resistencia y +2 Anticipación.',
      condicion: { tipo: 'companeros', filtro: { escuela: 'Gegenpressing' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { escuela: 'Gegenpressing' } }, atributos: { resistencia: 2, anticipacion: 2 } },
    },
  ],
  capitan: {
    nombre: 'Goleador histórico',
    descripcion: 'Con el brazalete: todos los delanteros ganan +2 Cabeza y +1 Posicionamiento.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { cabeza: 2, posicionamiento: 1 } },
  },
};
