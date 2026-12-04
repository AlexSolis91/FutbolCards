// Matthijs de Ligt. Categoría Figura con 3 rarezas: Común, Raro y Épico.
// Atributos en Épico (Raro resta 6, Común resta 12). Como central, a la par de
// Rijkaard (87) y por debajo de Nesta y Cannavaro (89).
export default {
  id: 'matthijs-de-ligt',
  nombre: 'Matthijs de Ligt',
  nacion: 'Países Bajos',
  escuela: 'Fútbol total',
  categoria: 'figura',
  rarezas: ['comun', 'raro', 'epico'],
  roles: ['central', 'libero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 58, cabeza: 88, tiroLejano: 64,
    paseCorto: 80, paseLargo: 79, vision: 72, centros: 56,
    regate: 68, control: 76,
    entrada: 87, marcaje: 87, anticipacion: 87,
    velocidad: 76, resistencia: 82, fuerza: 89, salto: 89,
    posicionamiento: 85, compostura: 84,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Gol agónico',
      descripcion: 'Desde el minuto 80: él gana +6 Cabeza y +5 Salto, pero pierde 3 Velocidad.',
      condicion: { tipo: 'minuto', desde: 80 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 6, salto: 5, velocidad: -3 } },
    },
    {
      nombre: 'Herencia del Ajax',
      descripcion: 'Si Frank Rijkaard está en el once: todos los defensas ganan +2 Entrada y +2 Anticipación.',
      condicion: { tipo: 'pareja', jugadores: ['frank-rijkaard'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { entrada: 2, anticipacion: 2 } },
    },
  ],
  capitan: {
    nombre: 'Capitán a los 19',
    descripcion: 'Con el brazalete, hasta el minuto 30: todos los defensas ganan +4 Compostura y +3 Pase corto.',
    condicion: { tipo: 'minuto', hasta: 30 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { compostura: 4, paseCorto: 3 } },
  },
};
