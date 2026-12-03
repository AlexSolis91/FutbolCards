// Raúl González. Categoría Figura: solo Raro y Épico.
// Atributos en Épico (Raro resta 6). A la par de Shevchenko (89).
export default {
  id: 'raul-gonzalez',
  nombre: 'Raúl González',
  nacion: 'España',
  escuela: 'Garra',
  categoria: 'figura',
  roles: ['segundoDelantero', 'delanteroArea'],
  pie: 'izquierdo',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-03)
  atributos: {
    definicion: 92, cabeza: 84, tiroLejano: 82,
    paseCorto: 87, paseLargo: 76, vision: 88, centros: 76,
    regate: 88, control: 91,
    entrada: 48, marcaje: 38, anticipacion: 78,
    velocidad: 85, resistencia: 88, fuerza: 72, salto: 80,
    posicionamiento: 93, compostura: 91,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Aguanís',
      descripcion: 'Si juega de Segundo delantero o Delantero de área: él gana +3 Compostura y +2 Regate.',
      condicion: { tipo: 'rol', roles: ['segundoDelantero', 'delanteroArea'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { compostura: 3, regate: 2 } },
    },
    {
      nombre: 'Sociedad en ataque',
      descripcion: 'Con al menos 1 compañero de Delantero interior: todos los delanteros ganan +2 Pase corto y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { rol: 'interior' }, minimo: 1 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { paseCorto: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Eterno 7',
    descripcion: 'Con el brazalete: todos los delanteros ganan +2 Compostura y +1 Posicionamiento.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'DEL' } }, atributos: { compostura: 2, posicionamiento: 1 } },
  },
};
