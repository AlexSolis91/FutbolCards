// Dani Alves. Categoría Estrella con 3 rarezas: Raro, Épico y Legendario.
// Atributos en Legendario (Épico resta 6, Raro resta 12).
export default {
  id: 'dani-alves',
  nombre: 'Dani Alves',
  nacion: 'Brasil',
  escuela: 'Tiki-taka',
  categoria: 'estrella',
  rarezas: ['raro', 'epico', 'legendario'],
  roles: ['carrilero', 'lateral'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-25)
  atributos: {
    definicion: 73, cabeza: 65, tiroLejano: 81,
    paseCorto: 95, paseLargo: 87, vision: 89, centros: 95,
    regate: 91, control: 91,
    entrada: 85, marcaje: 81, anticipacion: 87,
    velocidad: 95, resistencia: 98, fuerza: 75, salto: 73,
    posicionamiento: 85, compostura: 89,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Carril derecho',
      descripcion: 'Si juega de Carrilero o Lateral: él gana +3 Pase corto y +2 Centros.',
      condicion: { tipo: 'rol', roles: ['carrilero', 'lateral'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { paseCorto: 3, centros: 2 } },
    },
    {
      nombre: 'Salida por fuera',
      descripcion: 'Con al menos 3 mediocampistas compañeros: todos los defensas ganan +2 Pase corto y +2 Resistencia.',
      condicion: { tipo: 'companeros', filtro: { linea: 'MED' }, minimo: 3 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEF' } }, atributos: { paseCorto: 2, resistencia: 2 } },
    },
  ],
  capitan: {
    nombre: 'Coleccionista de títulos',
    descripcion: 'Con el brazalete: todo el equipo gana +2 Resistencia y +1 Pase corto.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'equipo' }, atributos: { resistencia: 2, paseCorto: 1 } },
  },
};
