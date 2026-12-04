// Karl-Heinz Rummenigge. Categoría Estrella: solo Épico y Legendario (dos
// Balones de Oro). Atributos en Legendario (Épico resta 6). Como delantero
// interior, entre Neymar (91) y Henry (93).
export default {
  id: 'karl-heinz-rummenigge',
  nombre: 'Karl-Heinz Rummenigge',
  nacion: 'Alemania',
  escuela: 'Vértigo',
  categoria: 'estrella',
  roles: ['interior', 'extremo', 'delanteroArea'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 94, cabeza: 84, tiroLejano: 90,
    paseCorto: 84, paseLargo: 76, vision: 84, centros: 86,
    regate: 92, control: 90,
    entrada: 46, marcaje: 36, anticipacion: 76,
    velocidad: 94, resistencia: 85, fuerza: 82, salto: 80,
    posicionamiento: 90, compostura: 89,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Kalle al contragolpe',
      descripcion: 'Si el equipo ataca al Contraataque: él gana +4 Velocidad y +3 Definición.',
      condicion: { tipo: 'tactica', ofensiva: ['contraataque'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { velocidad: 4, definicion: 3 } },
    },
    {
      nombre: 'Bayern de los 70',
      descripcion: 'Si Franz Beckenbauer está en el once: todos los delanteros ganan +2 Posicionamiento y +2 Compostura.',
      condicion: { tipo: 'pareja', jugadores: ['franz-beckenbauer'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { posicionamiento: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Primer tiempo de vértigo',
    descripcion: 'Con el brazalete, hasta el minuto 45: todos los mediocampistas y delanteros ganan +2 Velocidad y +2 Definición.',
    condicion: { tipo: 'minuto', hasta: 45 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { velocidad: 2, definicion: 2 } },
  },
};
