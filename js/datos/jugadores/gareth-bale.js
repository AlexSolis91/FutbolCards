// Gareth Bale. Categoría Figura: Raro y Épico. Atributos en Épico (Raro
// resta 6). Como extremo, entre Di María (89.1) y Robinho (87.6), a la par
// de Ribéry (88.8).
export default {
  id: 'gareth-bale',
  nombre: 'Gareth Bale',
  nacion: 'Gales',
  escuela: 'Vértigo',
  categoria: 'figura',
  roles: ['extremo', 'interior'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 85, cabeza: 80, tiroLejano: 90,
    paseCorto: 82, paseLargo: 80, vision: 80, centros: 85,
    regate: 87, control: 85,
    entrada: 50, marcaje: 40, anticipacion: 72,
    velocidad: 97, resistencia: 88, fuerza: 80, salto: 82,
    posicionamiento: 84, compostura: 84,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Carrera de Mestalla',
      descripcion: 'Siempre: los Centrales rivales pierden 2 Velocidad.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'central' } }, atributos: { velocidad: -2 } },
    },
    {
      nombre: 'Chilena de Kiev',
      descripcion: 'Desde el minuto 60, si el partido va empatado: él gana +4 Salto y +3 Definición.',
      condicion: { tipo: 'todas', condiciones: [{ tipo: 'minuto', desde: 60 }, { tipo: 'marcador', estado: 'empatando' }] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { salto: 4, definicion: 3 } },
    },
  ],
  capitan: {
    nombre: 'Dragón galés',
    descripcion: 'Con el brazalete: todos los delanteros ganan +2 Tiro lejano y +1 Velocidad.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { tiroLejano: 2, velocidad: 1 } },
  },
};
