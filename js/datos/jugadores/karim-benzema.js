// Karim Benzema. Categoría Estrella: solo Épico y Legendario (Balón de Oro
// 2022). Atributos en Legendario (Épico resta 6). Como delantero de área,
// entre Luis Suárez (93.6) y Lewandowski (94.8).
export default {
  id: 'karim-benzema',
  nombre: 'Karim Benzema',
  nacion: 'Francia',
  escuela: 'Vértigo',
  categoria: 'estrella',
  roles: ['delanteroArea', 'falso9', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 97, cabeza: 90, tiroLejano: 86,
    paseCorto: 91, paseLargo: 80, vision: 90, centros: 80,
    regate: 89, control: 94,
    entrada: 42, marcaje: 34, anticipacion: 80,
    velocidad: 86, resistencia: 86, fuerza: 85, salto: 84,
    posicionamiento: 96, compostura: 97,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Socios de las Champions',
      descripcion: 'Si Luka Modrić está en el once: él gana +3 Control y +3 Definición.',
      condicion: { tipo: 'pareja', jugadores: ['luka-modric'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { control: 3, definicion: 3 } },
    },
    {
      nombre: 'El nueve que asiste',
      descripcion: 'Si el equipo ataca en Posesión: todos los mediocampistas ganan +2 Pase corto y +2 Visión.',
      condicion: { tipo: 'tactica', ofensiva: ['posesion'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { paseCorto: 2, vision: 2 } },
    },
  ],
  capitan: {
    nombre: 'Gato de área',
    descripcion: 'Con el brazalete: los Centrales rivales pierden 2 Anticipación y 1 Marcaje.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { rol: 'central' } }, atributos: { anticipacion: -2, marcaje: -1 } },
  },
};
