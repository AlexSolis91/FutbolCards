// Cristiano Ronaldo. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6).
// Medias resultantes: Delantero interior 96 · Delantero de área 95 · Extremo 92.
export default {
  id: 'cristiano-ronaldo',
  nombre: 'Cristiano Ronaldo',
  nacion: 'Portugal',
  escuela: 'Vértigo',
  categoria: 'estrella',
  roles: ['interior', 'delanteroArea', 'extremo'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // aprobada por el usuario el 2026-11-23
  atributos: {
    definicion: 99, cabeza: 98, tiroLejano: 99,
    paseCorto: 85, paseLargo: 77, vision: 83, centros: 85,
    regate: 99, control: 97,
    entrada: 38, marcaje: 33, anticipacion: 48,
    velocidad: 99, resistencia: 91, fuerza: 91, salto: 99,
    posicionamiento: 98, compostura: 95,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Cazador del área',
      descripcion: 'Si juega de Delantero interior o Delantero de área: él gana +3 Definición y +3 Remate de cabeza.',
      condicion: { tipo: 'rol', roles: ['interior', 'delanteroArea'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { definicion: 3, cabeza: 3 } },
    },
    {
      nombre: 'Orgullo luso',
      descripcion: 'Con al menos 2 compañeros portugueses: todos los portugueses ganan +2 Velocidad, +2 Resistencia y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { nacion: 'Portugal' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { nacion: 'Portugal' } }, atributos: { velocidad: 2, resistencia: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Ambición de campeón',
    descripcion: 'Con el brazalete: todos los delanteros ganan +3 Definición y +2 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 3, compostura: 2 } },
  },
};
