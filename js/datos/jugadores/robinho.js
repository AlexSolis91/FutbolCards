// Robinho. Categoría Figura con 3 rarezas: Común, Raro y Épico.
// Atributos en Épico (Raro resta 6, Común resta 12). Extremo por debajo de
// Di María (89), el mejor extremo de las Figuras.
export default {
  id: 'robinho',
  nombre: 'Robinho',
  nacion: 'Brasil',
  escuela: 'Jogo bonito',
  categoria: 'figura',
  rarezas: ['comun', 'raro', 'epico'],
  roles: ['extremo', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 86, cabeza: 60, tiroLejano: 80,
    paseCorto: 84, paseLargo: 72, vision: 82, centros: 82,
    regate: 93, control: 88,
    entrada: 36, marcaje: 28, anticipacion: 66,
    velocidad: 90, resistencia: 80, fuerza: 62, salto: 64,
    posicionamiento: 82, compostura: 82,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Pedaladas',
      descripcion: 'Mientras su equipo va ganando: él gana +4 Regate y +3 Control.',
      condicion: { tipo: 'marcador', estado: 'ganando' },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { regate: 4, control: 3 } },
    },
    {
      nombre: 'Meninos da Vila',
      descripcion: 'Si Neymar Jr está en el once: todos los Extremos ganan +2 Regate y +2 Velocidad.',
      condicion: { tipo: 'pareja', jugadores: ['neymar-jr'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { rol: 'extremo' } }, atributos: { regate: 2, velocidad: 2 } },
    },
  ],
  capitan: {
    nombre: 'Ginga',
    descripcion: 'Con el brazalete, si el equipo ataca por Bandas: todos los delanteros ganan +2 Regate y +2 Centros.',
    condicion: { tipo: 'tactica', ofensiva: ['bandas'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { regate: 2, centros: 2 } },
  },
};
