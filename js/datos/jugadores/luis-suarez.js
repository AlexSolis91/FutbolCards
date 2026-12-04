// Luis Suárez. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Delantero de área justo por
// debajo de Lewandowski (93) y por encima de las Figuras (89).
export default {
  id: 'luis-suarez',
  nombre: 'Luis Suárez',
  nacion: 'Uruguay',
  escuela: 'Garra',
  categoria: 'estrella',
  roles: ['delanteroArea', 'interior'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 97, cabeza: 88, tiroLejano: 87,
    paseCorto: 87, paseLargo: 76, vision: 86, centros: 78,
    regate: 92, control: 92,
    entrada: 54, marcaje: 42, anticipacion: 80,
    velocidad: 86, resistencia: 88, fuerza: 88, salto: 84,
    posicionamiento: 96, compostura: 94,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Tridente MSN',
      descripcion: 'Si Messi y Neymar Jr están en el once: todos los delanteros ganan +2 Definición y +2 Regate.',
      condicion: { tipo: 'pareja', jugadores: ['lionel-messi', 'neymar-jr'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { definicion: 2, regate: 2 } },
    },
    {
      nombre: 'Garra charrúa',
      descripcion: 'Desde el minuto 60: él gana +4 Posicionamiento y +3 Fuerza.',
      condicion: { tipo: 'minuto', desde: 60 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { posicionamiento: 4, fuerza: 3 } },
    },
  ],
  capitan: {
    nombre: 'Contragolpe celeste',
    descripcion: 'Con el brazalete, si el equipo ataca al Contraataque: todos los delanteros ganan +3 Velocidad y +2 Definición.',
    condicion: { tipo: 'tactica', ofensiva: ['contraataque'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { velocidad: 3, definicion: 2 } },
  },
};
