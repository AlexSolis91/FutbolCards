// Fernando Gorriarán. Categoría Base: solo Común y Raro (una sola
// bonificación). Atributos en Raro (Común resta 6). Fútbol mexicano:
// claramente por debajo de Gignac, Cabinho y Cardozo (82).
export default {
  id: 'fernando-gorriaran',
  nombre: 'Fernando Gorriarán',
  nacion: 'Uruguay',
  escuela: 'Garra',
  categoria: 'base',
  roles: ['boxToBox', 'mediapunta'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 72, cabeza: 62, tiroLejano: 80,
    paseCorto: 82, paseLargo: 76, vision: 76, centros: 70,
    regate: 78, control: 80,
    entrada: 78, marcaje: 70, anticipacion: 76,
    velocidad: 74, resistencia: 84, fuerza: 70, salto: 64,
    posicionamiento: 78, compostura: 76,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Socio del Bombardero',
      descripcion: 'Si André-Pierre Gignac está en el once: él gana +3 Visión y +2 Pase corto.',
      condicion: { tipo: 'pareja', jugadores: ['andre-pierre-gignac'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { vision: 3, paseCorto: 2 } },
    },
  ],
  capitan: {
    nombre: 'Garra charrúa',
    descripcion: 'Con el brazalete, con al menos 2 compañeros de escuela Garra: todos los mediocampistas ganan +2 Entrada y +1 Resistencia.',
    condicion: { tipo: 'companeros', filtro: { escuela: 'Garra' }, minimo: 2 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { entrada: 2, resistencia: 1 } },
  },
};
