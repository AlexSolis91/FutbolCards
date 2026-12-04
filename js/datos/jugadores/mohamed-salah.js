// Mohamed Salah. Categoría Figura: Raro y Épico. Atributos en Épico (Raro
// resta 6). Como delantero interior, justo debajo de Robben (89.0) y por
// encima de Shevchenko y Del Piero (88.6).
export default {
  id: 'mohamed-salah',
  nombre: 'Mohamed Salah',
  nacion: 'Egipto',
  escuela: 'Gegenpressing',
  categoria: 'figura',
  roles: ['interior', 'extremo'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 90, cabeza: 70, tiroLejano: 82,
    paseCorto: 84, paseLargo: 74, vision: 84, centros: 80,
    regate: 89, control: 88,
    entrada: 44, marcaje: 36, anticipacion: 76,
    velocidad: 93, resistencia: 88, fuerza: 76, salto: 70,
    posicionamiento: 89, compostura: 88,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 18,
  },
  bonificaciones: [
    {
      nombre: 'Laterales de Klopp',
      descripcion: 'Con al menos un Carrilero compañero: él gana +3 Definición y +2 Velocidad.',
      condicion: { tipo: 'companeros', filtro: { rol: 'carrilero' }, minimo: 1 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 3, velocidad: 2 } },
    },
    {
      nombre: 'Nunca caminarás solo',
      descripcion: 'Si el partido va empatado o perdiendo: todos los mediocampistas y delanteros ganan +2 Resistencia y +1 Velocidad.',
      condicion: { tipo: 'alguna', condiciones: [{ tipo: 'marcador', estado: 'empatando' }, { tipo: 'marcador', estado: 'perdiendo' }] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { resistencia: 2, velocidad: 1 } },
    },
  ],
  capitan: {
    nombre: 'Faraón',
    descripcion: 'Con el brazalete: todos los delanteros ganan +2 Definición y +1 Regate.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 2, regate: 1 } },
  },
};
