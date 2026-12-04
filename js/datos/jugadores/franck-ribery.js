// Franck Ribéry. Categoría Figura: Raro y Épico. Atributos en Épico (Raro
// resta 6). Como extremo, entre Di María (89.1) y Robinho (87.6).
export default {
  id: 'franck-ribery',
  nombre: 'Franck Ribéry',
  nacion: 'Francia',
  escuela: 'Vértigo',
  categoria: 'figura',
  roles: ['extremo', 'interior'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 82, cabeza: 62, tiroLejano: 80,
    paseCorto: 86, paseLargo: 78, vision: 86, centros: 87,
    regate: 93, control: 90,
    entrada: 46, marcaje: 34, anticipacion: 72,
    velocidad: 89, resistencia: 87, fuerza: 70, salto: 62,
    posicionamiento: 82, compostura: 84,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Centro para Lewy',
      descripcion: 'Si Robert Lewandowski está en el once: él gana +3 Centros y +2 Regate.',
      condicion: { tipo: 'pareja', jugadores: ['robert-lewandowski'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { centros: 3, regate: 2 } },
    },
    {
      nombre: 'Pesadilla de laterales',
      descripcion: 'Siempre: los Laterales rivales pierden 2 Velocidad.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'lateral' } }, atributos: { velocidad: -2 } },
    },
  ],
  capitan: {
    nombre: 'Bandas del triplete',
    descripcion: 'Con el brazalete, si el equipo ataca por Bandas: todos los delanteros ganan +2 Centros y +2 Velocidad.',
    condicion: { tipo: 'tactica', ofensiva: ['bandas'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { centros: 2, velocidad: 2 } },
  },
};
