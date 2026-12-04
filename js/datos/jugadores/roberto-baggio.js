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
    definicion: 92, cabeza: 70, tiroLejano: 90,
    paseCorto: 90, paseLargo: 84, vision: 94, centros: 84,
    regate: 94, control: 95,
    entrada: 40, marcaje: 32, anticipacion: 76,
    velocidad: 85, resistencia: 80, fuerza: 70, salto: 66,
    posicionamiento: 90, compostura: 92,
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
