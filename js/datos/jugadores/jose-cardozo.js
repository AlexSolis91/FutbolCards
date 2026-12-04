// José Cardozo. Categoría Base: solo Común y Raro (una sola bonificación).
// Atributos en Raro (Común resta 6). Cúspide del futbol mexicano junto a
// Gignac y Cabinho (82).
export default {
  id: 'jose-cardozo',
  nombre: 'José Cardozo',
  nacion: 'Paraguay',
  escuela: 'Potencia',
  categoria: 'base',
  roles: ['delanteroArea'],
  pie: 'derecho',
  pieMalo: 3,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 83, cabeza: 84, tiroLejano: 76,
    paseCorto: 74, paseLargo: 66, vision: 72, centros: 62,
    regate: 74, control: 77,
    entrada: 42, marcaje: 32, anticipacion: 68,
    velocidad: 72, resistencia: 76, fuerza: 79, salto: 82,
    posicionamiento: 82, compostura: 80,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Cabeza de oro',
      descripcion: 'Si el equipo juega Directo: él gana +4 Cabeza y +3 Salto, pero pierde 2 Velocidad.',
      condicion: { tipo: 'tactica', ofensiva: ['directo'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { cabeza: 4, salto: 3, velocidad: -2 } },
    },
  ],
  capitan: {
    nombre: 'Leyenda escarlata',
    descripcion: 'Con el brazalete: el portero rival pierde 2 Colocación.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'rival', filtro: { linea: 'POR' } }, atributos: { colocacion: -2 } },
  },
};
