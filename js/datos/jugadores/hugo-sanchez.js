// Hugo Sánchez. Categoría Figura: Raro y Épico (cinco veces Pichichi y Bota
// de Oro 1990). Atributos en Épico (Raro resta 6). Como delantero de área,
// entre Klose (88.7) y Lautaro (88.5). Su nivel es el del Real Madrid, no el
// de la liga mexicana, así que la regla de Gignac no lo limita (igual que a
// Rafael Márquez).
export default {
  id: 'hugo-sanchez',
  nombre: 'Hugo Sánchez',
  nacion: 'México',
  escuela: 'Vértigo',
  categoria: 'figura',
  roles: ['delanteroArea', 'segundoDelantero'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 93, cabeza: 85, tiroLejano: 80,
    paseCorto: 78, paseLargo: 66, vision: 76, centros: 66,
    regate: 80, control: 84,
    entrada: 40, marcaje: 32, anticipacion: 80,
    velocidad: 80, resistencia: 80, fuerza: 74, salto: 88,
    posicionamiento: 92, compostura: 88,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Chilena',
      descripcion: 'Siempre: él gana +4 Salto y +3 Definición, pero pierde 3 Resistencia.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { salto: 4, definicion: 3, resistencia: -3 } },
    },
    {
      nombre: 'Cinco Pichichis',
      descripcion: 'Con al menos un Regista compañero: él gana +3 Posicionamiento y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { rol: 'regista' }, minimo: 1 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { posicionamiento: 3, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Hugol',
    descripcion: 'Con el brazalete, desde el minuto 75: todos los delanteros ganan +3 Definición y +1 Compostura.',
    condicion: { tipo: 'minuto', desde: 75 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 3, compostura: 1 } },
  },
};
