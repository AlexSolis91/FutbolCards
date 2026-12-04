// Lothar Matthäus. Categoría Estrella: solo Épico y Legendario.
// Atributos en Legendario (Épico resta 6). Ver la escala en docs/reglas.md.
export default {
  id: 'lothar-matthaus',
  nombre: 'Lothar Matthäus',
  nacion: 'Alemania',
  escuela: 'Gegenpressing',
  categoria: 'estrella',
  roles: ['boxToBox', 'libero', 'regista'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-11-24)
  atributos: {
    definicion: 86, cabeza: 82, tiroLejano: 96,
    paseCorto: 94, paseLargo: 94, vision: 93, centros: 82,
    regate: 88, control: 92,
    entrada: 94, marcaje: 90, anticipacion: 96,
    velocidad: 86, resistencia: 99, fuerza: 92, salto: 82,
    posicionamiento: 95, compostura: 95,
    reflejos: 10, colocacion: 10, juegoAereo: 12, juegoPie: 25,
  },
  bonificaciones: [
    {
      nombre: 'Motor alemán',
      descripcion: 'Si juega de Box-to-box: él gana +3 Resistencia y +2 Tiro lejano.',
      condicion: { tipo: 'rol', roles: ['boxToBox'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { resistencia: 3, tiroLejano: 2 } },
    },
    {
      nombre: 'Die Mannschaft',
      descripcion: 'Con al menos 2 compañeros alemanes: todos los alemanes ganan +2 Entrada, +2 Fuerza y +2 Compostura.',
      condicion: { tipo: 'companeros', filtro: { nacion: 'Alemania' }, minimo: 2 },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { nacion: 'Alemania' } }, atributos: { entrada: 2, fuerza: 2, compostura: 2 } },
    },
  ],
  capitan: {
    nombre: 'Capitán de Italia 90',
    descripcion: 'Con el brazalete: todo el equipo gana +2 Resistencia y +1 Anticipación.',
    efecto: { tipo: 'atributos', objetivo: { tipo: 'equipo' }, atributos: { resistencia: 2, anticipacion: 1 } },
  },
};
