// Roberto Baggio. Categoría Estrella: solo Épico y Legendario (Balón de Oro
// 1993). Atributos en Legendario (Épico resta 6). Mediapunta a la par de
// Kaká, Modrić e Iniesta (93), por encima de Totti y Del Piero (Figuras, 89).
export default {
  id: 'roberto-baggio',
  nombre: 'Roberto Baggio',
  nacion: 'Italia',
  escuela: 'Jogo bonito',
  categoria: 'estrella',
  roles: ['mediapunta', 'segundoDelantero'],
  pie: 'derecho',
  pieMalo: 4,
  estado: 'aprobada', // publicada directamente por indicación del usuario (2026-12-04)
  atributos: {
    definicion: 94, cabeza: 72, tiroLejano: 92,
    paseCorto: 92, paseLargo: 86, vision: 96, centros: 86,
    regate: 96, control: 97,
    entrada: 42, marcaje: 34, anticipacion: 78,
    velocidad: 87, resistencia: 82, fuerza: 72, salto: 68,
    posicionamiento: 92, compostura: 94,
    reflejos: 10, colocacion: 10, juegoAereo: 10, juegoPie: 20,
  },
  bonificaciones: [
    {
      nombre: 'Momento decisivo',
      descripcion: 'Desde el minuto 80 y con el partido empatado: él gana +6 Compostura y +4 Definición.',
      condicion: { tipo: 'todas', condiciones: [{ tipo: 'minuto', desde: 80 }, { tipo: 'marcador', estado: 'empatando' }] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { compostura: 6, definicion: 4 } },
    },
    {
      nombre: 'Carrera solitaria',
      descripcion: 'Si el equipo ataca al Contraataque: él gana +3 Velocidad y +3 Regate.',
      condicion: { tipo: 'tactica', ofensiva: ['contraataque'] },
      efecto: { tipo: 'atributos', objetivo: { tipo: 'propio' }, atributos: { velocidad: 3, regate: 3 } },
    },
  ],
  capitan: {
    nombre: 'Il Divin Codino',
    descripcion: 'Con el brazalete, si el equipo ataca con Posesión: todos los mediocampistas y delanteros ganan +2 Visión y +1 Regate.',
    condicion: { tipo: 'tactica', ofensiva: ['posesion'] },
    efecto: { tipo: 'atributos', objetivo: { tipo: 'filtro', filtro: { linea: ['MED', 'DEL'] } }, atributos: { vision: 2, regate: 1 } },
  },
};
