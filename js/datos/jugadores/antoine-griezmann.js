// Antoine Griezmann. Categoría Figura: Raro y Épico. Atributos en Épico
// (Raro resta 6). Como segundo delantero, justo debajo de Raúl y Del Piero
// (88.7).
export default {
  id: 'antoine-griezmann',
  nombre: 'Antoine Griezmann',
  nacion: 'Francia',
  escuela: 'Garra',
  categoria: 'figura',
  roles: ['segundoDelantero', 'interior', 'mediapunta'],
  pie: 'izquierdo',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 90, cabeza: 78, tiroLejano: 84,
    paseCorto: 88, paseLargo: 80, vision: 88, centros: 82,
    regate: 88, control: 90,
    entrada: 56, marcaje: 46, anticipacion: 80,
    velocidad: 87, resistencia: 90, fuerza: 70, salto: 74,
    posicionamiento: 88, compostura: 88,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Cholismo',
      descripcion: 'Si el equipo defiende en Bloque medio: todos los delanteros ganan +2 Entrada y +2 Resistencia.',
      condicion: { tipo: 'tactica', defensiva: ['bloqueMedio'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { entrada: 2, resistencia: 2 } },
    },
    {
      nombre: 'Campeones en Moscú',
      descripcion: "Si N'Golo Kanté está en el once: él gana +3 Visión y +2 Pase corto.",
      condicion: { tipo: 'pareja', jugadores: ['ngolo-kante'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { vision: 3, paseCorto: 2 } },
    },
  ],
  capitan: {
    nombre: 'Principito',
    descripcion: 'Con el brazalete: todos los delanteros ganan +2 Compostura y +1 Definición.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { compostura: 2, definicion: 1 } },
  },
};
