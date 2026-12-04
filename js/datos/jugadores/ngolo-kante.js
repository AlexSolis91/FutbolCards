// N'Golo Kanté. Categoría Figura: Raro y Épico. Atributos en Épico (Raro
// resta 6). Como ancla, entre Vieira (88.9) y Rijkaard (88.4).
export default {
  id: 'ngolo-kante',
  nombre: "N'Golo Kanté",
  nacion: 'Francia',
  escuela: 'Gegenpressing',
  categoria: 'figura',
  roles: ['ancla', 'boxToBox'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 62, cabeza: 60, tiroLejano: 68,
    paseCorto: 85, paseLargo: 74, vision: 78, centros: 64,
    regate: 82, control: 84,
    entrada: 92, marcaje: 86, anticipacion: 93,
    velocidad: 84, resistencia: 98, fuerza: 74, salto: 66,
    posicionamiento: 87, compostura: 84,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 22,
  },
  bonificaciones: [
    {
      nombre: 'Está en todas partes',
      descripcion: 'Si el equipo defiende con Marcaje al hombre: él gana +4 Anticipación y +3 Resistencia.',
      condicion: { tipo: 'tactica', defensiva: ['marcajeHombre'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { anticipacion: 4, resistencia: 3 } },
    },
    {
      nombre: 'Milagro del Leicester',
      descripcion: 'Si el equipo ataca al Contraataque: todos los defensas y mediocampistas ganan +2 Resistencia y +1 Velocidad.',
      condicion: { tipo: 'tactica', ofensiva: ['contraataque'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['DEF', 'MED'] } }, atributos: { resistencia: 2, velocidad: 1 } },
    },
  ],
  capitan: {
    nombre: 'Pulmón infinito',
    descripcion: 'Con el brazalete, desde el minuto 70: todos los mediocampistas ganan +3 Resistencia y +1 Entrada.',
    condicion: { tipo: 'minuto', desde: 70 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { resistencia: 3, entrada: 1 } },
  },
};
