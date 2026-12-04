// Juan Román Riquelme. Categoría Figura: Raro y Épico. Atributos en Épico
// (Raro resta 6). Como mediapunta, entre Totti (89.3) y Deco (88.7).
export default {
  id: 'juan-roman-riquelme',
  nombre: 'Juan Román Riquelme',
  nacion: 'Argentina',
  escuela: 'Tiki-taka',
  categoria: 'figura',
  roles: ['mediapunta', 'regista'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 80, cabeza: 64, tiroLejano: 84,
    paseCorto: 90, paseLargo: 88, vision: 93, centros: 84,
    regate: 84, control: 91,
    entrada: 40, marcaje: 32, anticipacion: 72,
    velocidad: 66, resistencia: 74, fuerza: 76, salto: 62,
    posicionamiento: 82, compostura: 89,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 22,
  },
  bonificaciones: [
    {
      nombre: 'Enganche clásico',
      descripcion: 'Siempre: él gana +4 Visión y +3 Pase corto, pero pierde 4 Velocidad.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { vision: 4, paseCorto: 3, velocidad: -4 } },
    },
    {
      nombre: 'Dueño del medio',
      descripcion: 'Siempre: los Regista rivales pierden 2 Visión.',
      condicion: { tipo: 'siempre' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'regista' } }, atributos: { vision: -2 } },
    },
  ],
  capitan: {
    nombre: 'Ídolo de la Bombonera',
    descripcion: 'Con el brazalete, si el equipo va ganando: todos los mediocampistas ganan +2 Control y +1 Pase corto.',
    condicion: { tipo: 'marcador', estado: 'ganando' },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { control: 2, paseCorto: 1 } },
  },
};
