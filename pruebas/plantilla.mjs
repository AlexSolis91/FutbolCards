// Plantilla ficticia solo para las pruebas automáticas (no se usa en el juego).

import { crearRng } from '../js/motor/rng.js';
import { generarFicha } from '../js/datos/prueba.js';

const NOMBRES = ['Mateo', 'Iker', 'Bruno', 'Thiago', 'Luca', 'Darío', 'Hugo', 'Enzo', 'Joaquín', 'Rafael', 'Tomás', 'Andrés',
  'Nicolás', 'Marco', 'Pablo', 'Diego', 'Samuel', 'Gael', 'León', 'Iván', 'Óscar', 'Félix', 'Emilio', 'Simón'];
const APELLIDOS = ['Valdés', 'Moreira', 'Castell', 'Ferraro', 'Duarte', 'Lemaire', 'Okafor', 'Brandt', 'Rossetti', 'Sandoval',
  'Albino', 'Quiroga', 'Varela', 'Noguera', 'Bellini', 'Fontaine', 'Kruger', 'Salas', 'Medina', 'Ibarra', 'Peralta', 'Rivas',
  'Cortés', 'Lindqvist'];

// 24 cartas: 2 porteros y el resto repartido por roles.
const ROLES_PLANTILLA = ['portero', 'portero', 'central', 'central', 'central', 'libero', 'lateral', 'lateral', 'carrilero',
  'ancla', 'ancla', 'regista', 'regista', 'boxToBox', 'boxToBox', 'mediapunta', 'mediapunta', 'extremo', 'extremo',
  'extremo', 'interior', 'falso9', 'delanteroArea', 'delanteroArea'];

function rarezaAleatoria(rng) {
  const r = rng();
  if (r < 0.04) return 'legendario';
  if (r < 0.12) return 'epico';
  if (r < 0.35) return 'raro';
  return 'comun';
}

// Apellidos distintos para el rival, para que la crónica no confunda jugadores.
const APELLIDOS_RIVAL = ['Acosta', 'Bianchi', 'Carvalho', 'Dumont', 'Esposito', 'Fischer', 'Gallardo', 'Haas', 'Iriarte',
  'Jansen', 'Kovač', 'Lombardi', 'Mendes', 'Navarro', 'Olsen', 'Pires', 'Quintero', 'Russo', 'Soler', 'Toledo', 'Urrutia',
  'Vidal', 'Weber', 'Zamora'];

export function crearPlantillaPrueba(semilla, prefijo = 'p') {
  const rng = crearRng(semilla);
  const nombres = [...NOMBRES].sort(() => rng() - 0.5);
  const apellidos = [...(prefijo === 'p' ? APELLIDOS : APELLIDOS_RIVAL)].sort(() => rng() - 0.5);
  return ROLES_PLANTILLA.map((rol, i) => {
    const ficha = generarFicha(rng, rol, rng.entero(84, 92));
    ficha.id = `${prefijo}${i + 1}`;
    ficha.nombre = `${nombres[i % nombres.length]} ${apellidos[i % apellidos.length]}`;
    return { uid: ficha.id, ficha, rareza: rarezaAleatoria(rng) };
  });
}
