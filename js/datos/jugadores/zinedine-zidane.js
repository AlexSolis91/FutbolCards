// Zinedine Zidane. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Ver la escala en docs/reglas.md.
export default {
  id: 'zinedine-zidane',
  nombre: 'Zinedine Zidane',
  nacion: 'Francia',
  escuela: 'Fútbol total',
  categoria: 'estrella',
  roles: ['mediapunta', 'regista'],
  pie: 'derecho',
  pieMalo: 5,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-24)
  atributos: {
    definicion: 88, cabeza: 87, tiroLejano: 90,
    paseCorto: 97, paseLargo: 94, vision: 99, centros: 86,
    regate: 96, control: 99,
    entrada: 62, marcaje: 54, anticipacion: 80,
    velocidad: 82, resistencia: 86, fuerza: 88, salto: 86,
    posicionamiento: 87, compostura: 99,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Ruleta marsellesa',
      descripcion: 'Si juega de Mediapunta: él gana +3 Regate y +2 Visión.',
      condicion: { tipo: 'rol', roles: ['mediapunta'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { regate: 3, vision: 2 } },
    },
    {
      nombre: 'Les Bleus',
      descripcion: 'Con al menos 2 compañeros franceses: todos los franceses ganan +2 Pase corto, +2 Fuerza y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { nacion: 'Francia' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { nacion: 'Francia' } }, atributos: { paseCorto: 2, fuerza: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Elegancia',
    descripcion: 'Con el brazalete: todos los mediocampistas ganan +2 Control y +2 Compostura.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: 'MED' } }, atributos: { control: 2, compostura: 2 } },
  },
};
