// Lucas Lobos. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). A la par de los otros Base (81).
export default {
  id: 'lucas-lobos',
  nombre: 'Lucas Lobos',
  nacion: 'Argentina',
  escuela: 'Jogo bonito',
  categoria: 'base',
  roles: ['mediapunta', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 78, cabeza: 60, tiroLejano: 78,
    paseCorto: 81, paseLargo: 77, vision: 82, centros: 77,
    regate: 82, control: 81,
    entrada: 46, marcaje: 38, anticipacion: 64,
    velocidad: 76, resistencia: 76, fuerza: 64, salto: 62,
    posicionamiento: 76, compostura: 77,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Pase de gol',
      descripcion: 'Si el equipo ataca con Posesión: todos los delanteros ganan +2 Posicionamiento y +1 Definición.',
      condicion: { tipo: 'tactica', ofensiva: ['posesion'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { posicionamiento: 2, definicion: 1 } },
    },
  ],
  capitan: {
    nombre: 'El 16 de Tigres',
    descripcion: 'Con el brazalete, desde el minuto 60: todos los mediocampistas ganan +3 Visión y +2 Regate.',
    condicion: { tipo: 'minuto', desde: 60 },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { vision: 3, regate: 2 } },
  },
};
