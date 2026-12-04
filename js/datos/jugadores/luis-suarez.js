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
    definicion: 95, cabeza: 86, tiroLejano: 85,
    paseCorto: 85, paseLargo: 74, vision: 84, centros: 76,
    regate: 90, control: 90,
    entrada: 52, marcaje: 40, anticipacion: 78,
    velocidad: 84, resistencia: 86, fuerza: 86, salto: 82,
    posicionamiento: 94, compostura: 92,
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
