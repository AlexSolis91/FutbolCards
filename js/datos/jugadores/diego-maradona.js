// Diego Maradona. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6).
export default {
  id: 'diego-maradona',
  nombre: 'Diego Maradona',
  nacion: 'Argentina',
  escuela: 'Jogo bonito',
  categoria: 'estrella',
  roles: ['mediapunta', 'segundoDelantero', 'falso9'],
  pie: 'izquierdo',
  pieMalo: 2,
  estado: 'aprobada', // aprobada por el usuario el 2026-11-24
  atributos: {
    definicion: 94, cabeza: 67, tiroLejano: 94,
    paseCorto: 97, paseLargo: 92, vision: 99, centros: 88,
    regate: 99, control: 99,
    entrada: 37, marcaje: 30, anticipacion: 67,
    velocidad: 90, resistencia: 87, fuerza: 80, salto: 72,
    posicionamiento: 92, compostura: 97,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 22,
  },
  bonificaciones: [
    {
      nombre: 'Barrilete cósmico',
      descripcion: 'Si juega de Mediapunta o Segundo delantero: él gana +3 Regate y +3 Tiro lejano.',
      condicion: { tipo: 'rol', roles: ['mediapunta', 'segundoDelantero'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { regate: 3, tiroLejano: 3 } },
    },
    {
      nombre: 'Pibe de Oro',
      descripcion: 'Con al menos 2 compañeros de escuela Jogo bonito: todos los de Jogo bonito ganan +2 Regate, +2 Visión y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { escuela: 'Jogo bonito' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { escuela: 'Jogo bonito' } }, atributos: { regate: 2, vision: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Capitán del 86',
    descripcion: 'Con el brazalete: todos los mediocampistas y delanteros ganan +2 Regate y +2 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { regate: 2, compostura: 2 } },
  },
};
