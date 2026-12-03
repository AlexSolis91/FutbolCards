// Bonificaciones de jugador y habilidades de Capitán.
// Una función universal por tipo de condición y por tipo de efecto; las fichas
// de los jugadores solo combinan estas piezas (nunca código propio).
//
// Forma de una bonificación en la ficha:
// { nombre, descripcion?, condicion: {...}, efecto: { tipo: 'atributos', objetivo: {...}, atributos: { pase: 3 } } }

// ---------------------------------------------------------------- Filtros
// Filtro de compañeros: { linea?, nacion?, escuela?, puesto?, rol?, excluirPropio? }
export function cumpleFiltro(j, filtro = {}) {
  if (filtro.linea && ![].concat(filtro.linea).includes(j.linea)) return false;
  if (filtro.nacion && ![].concat(filtro.nacion).includes(j.nacion)) return false;
  if (filtro.escuela && ![].concat(filtro.escuela).includes(j.escuela)) return false;
  if (filtro.puesto && ![].concat(filtro.puesto).includes(j.puesto)) return false;
  if (filtro.rol && ![].concat(filtro.rol).includes(j.rol)) return false;
  return true;
}

// ---------------------------------------------------------------- Condiciones
export const CONDICIONES = {
  siempre: () => true,
  // El propio jugador juega en alguno de estos roles.
  rol: (c, propio) => [].concat(c.roles).includes(propio.rol),
  // El propio jugador juega en alguna de estas líneas.
  linea: (c, propio) => [].concat(c.lineas).includes(propio.linea),
  // Hay al menos `minimo` compañeros (sin contarse a sí mismo) que cumplen el filtro.
  companeros: (c, propio, equipo) =>
    equipo.filter((j) => j !== propio && cumpleFiltro(j, c.filtro)).length >= (c.minimo ?? 1),
  // Pareja con nombre: todos esos jugadores (ids de ficha) están en el once.
  // Puede nombrar a jugadores que aún no existen: se activará cuando lleguen.
  pareja: (c, propio, equipo) => c.jugadores.every((id) => equipo.some((j) => j !== propio && j.id === id)),
  // La táctica del equipo: { ofensiva: [...], defensiva: [...] } (las que se indiquen).
  tactica: (c, propio, equipo, ctx) =>
    (!c.ofensiva || [].concat(c.ofensiva).includes(ctx.ofensiva)) && (!c.defensiva || [].concat(c.defensiva).includes(ctx.defensiva)),
  // VIVA. Marcador: estado 'ganando' | 'empatando' | 'perdiendo'.
  marcador: (c, propio, equipo, ctx) =>
    ctx.diferencia !== undefined && [].concat(c.estado).includes(ctx.diferencia > 0 ? 'ganando' : ctx.diferencia < 0 ? 'perdiendo' : 'empatando'),
  // VIVA. Minuto del partido entre `desde` y `hasta` (incluidos).
  minuto: (c, propio, equipo, ctx) => ctx.minuto !== undefined && ctx.minuto >= (c.desde ?? 1) && ctx.minuto <= (c.hasta ?? 90),
  // Todas las condiciones a la vez.
  todas: (c, propio, equipo, ctx) => c.condiciones.every((x) => evaluarCondicion(x, propio, equipo, ctx)),
  // Al menos una.
  alguna: (c, propio, equipo, ctx) => c.condiciones.some((x) => evaluarCondicion(x, propio, equipo, ctx)),
};

// Condiciones que cambian durante el partido.
function cambiaEnPartido(condicion) {
  return ['marcador', 'minuto'].includes(condicion?.tipo) || (condicion?.condiciones ?? []).some(cambiaEnPartido);
}

// Una bonificación es "viva" si depende del marcador, del minuto o del rival:
// no cuenta al preparar el equipo, la aplica el motor durante el partido.
export function esViva(b) {
  return b.efecto.objetivo?.tipo === 'rival' || cambiaEnPartido(b.condicion);
}

export function evaluarCondicion(condicion, propio, equipo, contexto = {}) {
  const fn = CONDICIONES[condicion?.tipo ?? 'siempre'];
  if (!fn) throw new Error(`Condición desconocida: ${condicion.tipo}`);
  return fn(condicion ?? {}, propio, equipo, contexto);
}

// ---------------------------------------------------------------- Objetivos
// { tipo: 'propio' } | { tipo: 'equipo' } | { tipo: 'filtro', filtro: {...} } | { tipo: 'rival', filtro: {...} }
export function resolverObjetivo(objetivo = { tipo: 'propio' }, propio, equipo, rival = []) {
  switch (objetivo.tipo) {
    case 'propio': return [propio];
    case 'equipo': return equipo;
    case 'filtro': return equipo.filter((j) => cumpleFiltro(j, objetivo.filtro));
    case 'rival': return rival.filter((j) => cumpleFiltro(j, objetivo.filtro));
    default: throw new Error(`Objetivo desconocido: ${objetivo.tipo}`);
  }
}

// ---------------------------------------------------------------- Efectos
export const EFECTOS = {
  // Suma puntos a atributos concretos de los objetivos. Con números negativos
  // resta (bonificaciones con costo o que frenan al rival).
  atributos: (e, objetivos, campo) => {
    for (const j of objetivos) {
      for (const [attr, valor] of Object.entries(e.atributos)) {
        j[campo][attr] = (j[campo][attr] ?? 0) + valor;
      }
    }
  },
};

export function aplicarEfecto(efecto, propio, equipo, rival, campo = 'bonos') {
  const fn = EFECTOS[efecto.tipo];
  if (!fn) throw new Error(`Efecto desconocido: ${efecto.tipo}`);
  fn(efecto, resolverObjetivo(efecto.objetivo, propio, equipo, rival), campo);
}

// Bonificaciones de un jugador (con la de capitán si lleva el brazalete).
function bonificacionesDe(j) {
  const lista = [...(j.ficha.bonificaciones ?? [])];
  if (j.esCapitan && j.ficha.capitan) lista.push({ ...j.ficha.capitan, esCapitan: true });
  return lista;
}

// Aplica las bonificaciones fijas (las que no son vivas). Cada jugador debe
// tener `bonos = {}` antes. contexto: { ofensiva, defensiva }. Devuelve la
// lista de bonificaciones que se activaron.
export function aplicarBonificaciones(equipo, contexto = {}) {
  return aplicar(equipo, contexto, (b) => !esViva(b), [], 'bonos');
}

// ¿Algún jugador del equipo tiene bonificaciones vivas?
export function tieneVivas(equipo) {
  return equipo.some((j) => bonificacionesDe(j).some(esViva));
}

// Aplica las bonificaciones vivas de un equipo sobre `vivos`. Cada jugador de
// los dos equipos debe tener `vivos = {}` antes. contexto: { ofensiva,
// defensiva, diferencia (goles propios − rivales), minuto }.
export function aplicarVivas(equipo, rival, contexto) {
  return aplicar(equipo, contexto, esViva, rival, 'vivos');
}

function aplicar(equipo, contexto, cuales, rival, campo) {
  const activas = [];
  for (const j of equipo) {
    for (const b of bonificacionesDe(j)) {
      if (!cuales(b) || !evaluarCondicion(b.condicion, j, equipo, contexto)) continue;
      aplicarEfecto(b.efecto, j, equipo, rival, campo);
      activas.push({ jugador: j.id, nombre: b.nombre, capitan: !!b.esCapitan, cambia: cambiaEnPartido(b.condicion) });
    }
  }
  return activas;
}
