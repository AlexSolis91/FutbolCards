# Futbol Cards — Registro oficial de reglas

Documento vivo: toda regla aprobada se anota aquí antes o junto con el código.
Última actualización: 2026-11-22.

---

## 1. Plataforma

- Juego web (HTML + CSS + JavaScript con módulos ES, sin compilación), jugable en PC y celular, instalable como PWA.
- Backend: Supabase (proyecto propio, plan gratuito) para cuentas, clubes, mercado, ligas y partidos automáticos.
- Publicación: GitHub Pages (misma dinámica que Overstrike 2). Se juega solo con cuenta.
- Interfaz con **modo oscuro (negro)** y **modo claro (blanco)**; el usuario elige.

## 2. Cartas y rarezas

| Rareza | Color (marco + panel de información) | Probabilidad por carta |
|---|---|---|
| Común | Blanco | 90 % |
| Raro | Azul | 9 % |
| Épico | Morado | 0.99 % |
| Legendario | Dorado | 0.01 % |

- **Cada jugador real existe solo en 2 rarezas seguidas** (regla del 2026-11-23), según su categoría, cada una con su propia imagen:

| Categoría | Rarezas | Ejemplos |
|---|---|---|
| Estrella | Épico y Legendario | Cristiano Ronaldo, Messi |
| Figura | Raro y Épico | Shevchenko |
| Base | Común y Raro | Rogelio Funes Mori |

- **Excepción, 3 rarezas** (2026-11-24): algunos jugadores existen en 3 rarezas seguidas. Su ficha lo indica con `rarezas` (ej. Rafael Márquez: `['comun', 'raro', 'epico']`), que manda sobre la categoría. Atributos en la rareza alta; cada rareza por debajo resta 6 (Común = Épico − 12).
- El usuario manda 2 fotos por jugador (3 si tiene 3 rarezas), en orden de rareza baja a alta.
- **Coherencia del catálogo** (revisión del 2026-11-25, con prueba automática):
  - **Estrella** = Balón de Oro o leyenda absoluta de su puesto; es la única categoría que llega a Legendario (90–96).
  - **Figura** = gran jugador sin ese nivel; su techo es Épico (~88–89) y queda por debajo de las Estrellas de su misma posición.
  - La carta muestra la media de su primer puesto, así que el primer puesto de cada ficha es su mejor puesto.
  - Una sola bonificación por nación: si no, esa selección suma el doble.
  - **Futbol mexicano** (2026-12-03): Gignac, Cabinho y Cardozo son la cúspide; los demás jugadores del futbol mexicano van por debajo de los tres.
  - **Reajuste permitido** (2026-12-03): al entrar un jugador nuevo se pueden subir o bajar las medias de los que ya están, para que el orden sea coherente. Cada cambio se informa al usuario.
  - Cambios de esa revisión: Kaká pasó de Figura a Estrella (Épico y Legendario, 93); Beckham pasó de Estrella a Figura (Común, Raro y Épico, 88); Ronaldinho muestra su mejor puesto (Mediapunta, 95); la segunda bonificación de Buffon dejó de ser por nación (Italia ya tenía Azzurri de Maldini).
- Sobres (cuando existan): la rareza de cada carta sale con las probabilidades de la tabla y luego se elige un jugador que exista en esa rareza. Por eso un Legendario solo puede ser una Estrella.
- Imágenes: el usuario pasa solo la foto. El juego dibuja el marco, el color, el nombre, la media y los datos.
- Nombre de archivo = nombre del jugador + rareza (ej. `Messi Legendario.png`).

### Media por rareza

- Cada jugador se define con sus atributos en su **rareza alta**; la rareza baja resta **6** a cada atributo.
- Los jugadores ficticios (sin categoría, 4 rarezas) solo existen en las pruebas automáticas y las herramientas de equilibrio, no en el juego (2026-12-03).
- **Escala** (2026-12-04, sustituye al techo de 96): Cristiano Ronaldo, Messi y Pelé son la cúspide con **99** de media base en Legendario; Maradona, **98**. El mejor de cada posición queda en **97–98** (Beckenbauer y Neuer 98; Maldini, Baresi, Buffon, Zidane, Cruyff, Ronaldinho y Ronaldo Nazário 97) y el resto se ordena **dentro de su posición**: los jugadores se comparan solo con los de su mismo rol o posición, nunca con otras posiciones. Figuras y Base no cambiaron en el reajuste.
- El techo es de la media base: en el partido el encaje y las bonificaciones la suben o la bajan. Un crack mal usado (−5) puede quedar por debajo de otro jugador bien aprovechado (+6).
- Ejemplo: Cristiano Ronaldo Épico 93, Legendario 99.

### Fichas de jugadores reales

- Un archivo por jugador en `js/datos/jugadores/`, listado en `index.js`.
- `estado: 'propuesta'` hasta que el usuario la aprueba, luego `'aprobada'`.
- Fotos: `python herramientas/optimizar_imagenes.py` convierte `assets/originales/jugadores/<Nombre> <Rareza>.<ext>` en `assets/jugadores/<nombre>-<rareza>.webp`. Solo reduce, **nunca recorta**.
- La carta encuadra la foto anclada arriba: si sobra, se recorta de abajo o de los lados, nunca la cabeza.
- Escuelas de juego (estilos, no países): Tiki-taka, Jogo bonito, Catenaccio, Fútbol total, Gegenpressing, Garra, Vértigo, Potencia.
- Aprobados: Cristiano Ronaldo (2026-11-23), Lionel Messi (2026-11-23), Pelé (2026-11-23), Diego Maradona (2026-11-24), Zinedine Zidane (2026-11-24), Paolo Maldini (2026-11-24), Gianluigi Buffon (2026-11-24), Ronaldinho (2026-11-24), Thierry Henry (2026-11-24), Kaká (2026-11-24; Estrella desde 2026-11-25), Edgar Davids (2026-11-24, Figura), Lothar Matthäus (2026-11-24), Rafael Márquez (2026-11-24, Figura con 3 rarezas: Común, Raro y Épico), Manuel Neuer (2026-11-24), Xavi Hernández (2026-11-24), Toni Kroos (2026-11-24), Luka Modrić (2026-11-25), Andrea Pirlo (2026-11-25), Roberto Carlos (2026-11-25, Estrella con 3 rarezas: Raro, Épico y Legendario), Ronaldo Nazário (2026-11-25), Sergio Ramos (2026-11-25, Estrella con 3 rarezas: Raro, Épico y Legendario), Dani Alves (2026-11-25, igual), David Beckham (2026-11-25, Figura con 3 rarezas: Común, Raro y Épico), Frank Rijkaard (2026-11-25, Figura), Ruud Gullit (2026-11-25), Alessandro Nesta (2026-11-25, Figura), Francesco Totti (2026-11-25, Figura), Fabio Cannavaro (2026-11-25, Figura por decisión del usuario), Neymar Jr (2026-11-25, Estrella por decisión del usuario), Andrés Iniesta (2026-11-25), Luís Figo (2026-11-25), Andriy Shevchenko (2026-11-25, Figura), Ángel Di María (2026-11-25, Figura), Michel Platini (2026-11-26), Cafu (2026-11-26), Guillermo Franco (2026-11-26, Base: Común y Raro), André-Pierre Gignac (2026-11-26, Base), Nahuel Guzmán (2026-11-28, Base), Raúl González (2026-12-03, Figura), Franco Baresi (2026-12-03), Franz Beckenbauer (2026-12-03), Robert Lewandowski (2026-12-03, Estrella con 3 rarezas: Raro, Épico y Legendario), Petr Čech (2026-12-03, Figura), Marcelo (2026-12-03, Estrella con 3 rarezas: Raro, Épico y Legendario), Lautaro Martínez (2026-12-03, Figura), Matthijs de Ligt (2026-12-03, Figura con 3 rarezas: Común, Raro y Épico), Marco van Basten (2026-12-03), Johan Cruyff (2026-12-03), Lucas Lobos (2026-12-03, Base), Humberto Suazo (2026-12-03, Base), José Cardozo (2026-12-04, Base), Miguel Calero (2026-12-04, Base), Luis Suárez (2026-12-04), Gennaro Gattuso (2026-12-04, Figura), Karl-Heinz Rummenigge (2026-12-04), Patrick Vieira (2026-12-04, Figura), Claude Makélélé (2026-12-04, Figura con 3 rarezas: Común, Raro y Épico), Alessandro Del Piero (2026-12-04, Figura), Roberto Baggio (2026-12-04), David Trezeguet (2026-12-04, Figura), Lilian Thuram (2026-12-04, Figura), Robin van Persie (2026-12-04, Figura), Daniel Passarella (2026-12-04), Steven Gerrard (2026-12-04, Figura), Frank Lampard (2026-12-04, Figura), Michael Ballack (2026-12-04, Figura), Xabi Alonso (2026-12-04, Figura), Robinho (2026-12-04, Figura con 3 rarezas: Común, Raro y Épico), Karim Benzema (2026-12-04, Estrella), Miroslav Klose (2026-12-04, Figura), Jesús Arellano (2026-12-04, Base), Rogelio Funes Mori (2026-12-04, Base), Hugo Sánchez (2026-12-04, Figura), Gabriel Batistuta (2026-12-04, Figura), Romário (2026-12-04, Estrella), Rivaldo (2026-12-04, Estrella), N'Golo Kanté (2026-12-04, Figura), Franck Ribéry (2026-12-04, Figura), Arjen Robben (2026-12-04, Figura), Deco (2026-12-04, Figura con 3 rarezas: Común, Raro y Épico), Ludovic Giuly (2026-12-04, Base), Gareth Bale (2026-12-04, Figura), Mohamed Salah (2026-12-04, Figura), Leon Goretzka (2026-12-04, Base), David Villa (2026-12-04, Figura), Juan Román Riquelme (2026-12-04, Figura), Antoine Griezmann (2026-12-04, Figura), Adriano (2026-12-04, Figura), Joshua Kimmich (2026-12-04, Figura), Ramón Morales (2026-12-04, Base), Adolfo Bautista (2026-12-04, Base), Carlos Salcido (2026-12-04, Base), Fernando Gorriarán (2026-12-04, Base).
- Desde 2026-11-24 el usuario no revisa las fichas: cada jugador nuevo se publica directamente como `'aprobada'`.

### Mejora por copias

- Carta + 5 copias de la misma rareza = la carta sube a la siguiente rareza (se consumen las 5 copias).
- Solo dentro de sus rarezas (2, o 3 si su ficha lo indica): una Estrella sube de Épico a Legendario, una Figura de Raro a Épico, una Base de Común a Raro. En la rareza alta ya no sube más.

## 3. Atributos (1–99)

| Grupo | Atributos |
|---|---|
| Ataque | Definición, Remate de cabeza, Tiro lejano |
| Creación | Pase corto, Pase largo, Visión, Centros |
| Técnica | Regate, Control |
| Defensa | Entrada, Marcaje, Anticipación |
| Físico | Velocidad, Resistencia, Fuerza, Salto |
| Mental | Posicionamiento, Compostura |
| Portero | Reflejos, Colocación, Juego aéreo, Juego con el pie |

Además: rol natural + hasta 2 secundarios, pie bueno / pie malo (1–5), nacionalidad.

## 4. Media visible y encaje (oculto)

- **Media visible** = media de la rareza en el rol asignado + **ajuste de encaje** + **bonificaciones**.
- El usuario **solo ve el resultado final** (ej. Messi Legendario 96 o 102), nunca el desglose.
- La media puede superar 99.
- El ajuste se suma a **todos** los atributos del jugador (por eso mueve la media y el rendimiento en el partido). Se compone de:
  - **Rol**: natural 0, 1.er secundario −3, 2.º secundario −5, fuera de sus roles −12.
  - **Afinidad con las estrategias** (−4…+4): lo que destacan sus atributos clave para la estrategia elegida respecto a las demás. Pesa más la ofensiva en delanteros (80 %), mitad y mitad en medios, más la defensiva en defensas (80 %). Porteros: sin afinidad.
  - **Química** (−2…+3), ver §5.
- La media de cada rol es un promedio ponderado de atributos (`ROLES` en js/motor/reglas.js).
- Roles: Portero, Central, Líbero, Lateral, Carrilero, Ancla, Regista, Box-to-box, Mediapunta, Extremo, Delantero interior, **Segundo delantero**, Falso 9, Delantero de área.

## 5. Química

- Solo entre compañeros **vinculados por cercanía** en el campo: cada jugador se une a sus 3 compañeros más cercanos que estén a 42 unidades o menos (el campo mide 100 × 100). Los vínculos son mutuos. Un equipo disperso tiene menos vínculos y menos química.
- Cada vínculo da 1 punto por misma nación y 1 por misma escuela de juego.
- Puntos → ajuste: 0 → −2, 1 → −1, 2 → 0, 3 → +1, 4 → +2, 5 o más → +3.
- **No hay bonus por duplas históricas**: el juego premia inventar combinaciones nuevas (ej. Matthäus + Iniesta), no copiar equipos reales.

## 6. Bonificaciones de jugador y de capitán

- Algunos jugadores tienen **bonificaciones** con condición + efecto cuantificable.
  Ejemplo de forma: "si juega de Mediapunta: +3 Pase corto a los medios".
- **Habilidad de Capitán**: solo capitanes emblemáticos; se activa si llevan el brazalete.
- Toda bonificación es un número aplicado a atributos (nunca texto sin efecto).
- **Seis tipos nuevos** (aprobados el 2026-12-03, para jugadores nuevos; los 42 anteriores no cambian):
  1. **Pareja con nombre** (`pareja`): con uno o varios jugadores concretos en el once (por id; pueden no existir aún).
  2. **Táctica** (`tactica`): si el equipo usa ciertas estrategias ofensivas o defensivas.
  3. **Marcador** (`marcador`): ganando, empatando o perdiendo.
  4. **Minuto** (`minuto`): desde/hasta cierto minuto.
  5. **Contra el rival** (objetivo `rival`): resta atributos a jugadores rivales.
  6. **Con costo**: efecto con atributos negativos.
- Marcador, minuto y rival son bonificaciones **vivas**: solo cuentan durante el partido (no en la media de Mi Club). La crónica anuncia las de marcador y minuto la primera vez que se activan.
- Fuerza de referencia (`node herramientas/bonificaciones.mjs`, ruido ±0,5 puntos): propio +3/+2 o +5/−3 ≈ 0; línea +2/+2 ≈ 0,1–0,8; delanteros rivales −2/−2 ≈ 1,2; desde el 75, línea +5/+5 ≈ 0,8; perdiendo/ganando, línea +4/+4 ≈ 0,3–0,6. Contra el rival es la más fuerte: usar −2/−2 como tope.
- **Cantidad** (2026-12-03): los jugadores Base nuevos llevan una sola bonificación (más la de capitán); Figuras y Estrellas, dos. Los Base anteriores (Franco, Gignac, Guzmán) no cambian.
- **Variedad** (regla del 2026-12-03): en los jugadores nuevos no repetir el mismo patrón ("con N compañeros de tal país"); algo de repetición vale, abusar no. Antes de diseñar, contar los patrones ya usados.
- Regla de código: una función universal por tipo de condición y por tipo de efecto; las fichas solo combinan esas piezas.

## 7. Equilibrio (regla de oro)

Ningún elemento es superior a los demás. En cada familia de estrategias (ofensivas y defensivas), cada opción tiene contra las opciones rivales exactamente:
**una Mucha ventaja, una Neutral +, una Neutral − y una Mucha desventaja**.
Las formaciones ya no tienen tabla fija (regla del 2026-11-24): su equilibrio sale del enfrentamiento de zonas y se comprueba con miles de partidos simulados (ver §8).

### Estrategias ofensivas vs defensivas

| Ataque \ Defensa | Presión alta | Bloque medio | Bloque bajo | Marcaje al hombre |
|---|---|---|---|---|
| Posesión (tiki-taka) | −− | ++ | − | + |
| Contraataque | ++ | + | −− | − |
| Juego directo | + | − | ++ | −− |
| Juego por bandas | − | −− | + | ++ |

Cada fila y cada columna contienen ++, +, −, −− una sola vez.

Cada estrategia cambia también **qué atributos pesan** en cada fase, por qué carriles se ataca, el ritmo, cuánto se recicla el balón y el cansancio:

- **Posesión**: pase corto, control, visión, compostura. Ataca por el centro, recicla mucho y juega lento.
- **Contraataque**: velocidad, regate, pase largo. Tras recuperar el balón, 35 % de saltarse una fase.
- **Juego directo**: pase largo, fuerza, cabeza, posicionamiento. Remata mucho de cabeza.
- **Juego por bandas**: velocidad, regate, centros, resistencia. Ataca por fuera y remata mucho de cabeza.
- **Presión alta**: velocidad, resistencia, entrada. Más gente arriba; cansa ×1.5.
- **Bloque medio**: anticipación, posicionamiento, entrada. Domina el centro del campo.
- **Bloque bajo**: marcaje, posicionamiento, fuerza, salto. Más gente atrás; cansa ×0.85.
- **Marcaje al hombre**: marcaje, velocidad, fuerza. Cansa ×1.2.

### Campo de 24 casillas y formaciones (2026-11-24)

El usuario coloca a sus 11 jugadores en cualquiera de estas 24 casillas (arrastrando la carta, o tocando la carta y luego el destino):

| Fila | Casillas |
|---|---|
| Delantera | DI · DC · DD |
| Mediapunta | EI · MCOI · MCO · MCOD · ED |
| Medio | MI · II · MC · ID · MD |
| Contención | CAI · MCDI · MCD · MCDD · CAD |
| Defensa | LI · DFCI · DFC · DFCD · LD |
| Portería | POR |

- Reglas: 11 jugadores, cada uno en una casilla distinta, el portero siempre en POR (la portería nunca queda vacía) y nunca dos cartas del mismo jugador.
- Cada casilla tiene un tipo de puesto (roles posibles, línea y presencia por franja): DFCI/DFC/DFCD = Defensa central; CAI/CAD = Carrilero (Carrilero o Lateral); MCDI/MCD/MCDD = Contención; MCOI/MCO/MCOD = Mediapunta (Mediapunta, Falso 9 o Segundo delantero); DI/DC/DD = Delantero centro; II/ID admiten también Ancla.
- **Atributos según la casilla**: el rol que juega en esa casilla le da su familiaridad (natural 0, secundario −3/−5, fuera de rol −12), su afinidad y su química.
- **Plantillas rápidas** (el selector Formación): 4-4-2, 4-3-3, 4-2-3-1, 3-5-2, 5-3-2, 4-1-2-1-2 (rombo), 4-4-1-1, 4-1-4-1, 3-4-3. Colocan a tus 11 donde mejor rinden. Si mueves a alguien a otra casilla, la formación pasa a ser **Personalizada**.
- **Auto-alinear** elige a los mejores para las casillas que tienes ahora (no cambia tu forma).

### Enfrentamiento de zonas (sustituye a la tabla de formaciones)

- Cada jugador de campo aporta la **misma presencia total** (1.35); su casilla y su rol solo deciden dónde: en qué franja (defensa, medio, ataque) y en qué carril (izquierda, centro, derecha, según su x).
- Los carriles se cubren de forma gradual: un lateral cubre casi solo su banda, un central puro casi solo el centro y las columnas intermedias (DFCI, II, MCOI…) se reparten entre banda y centro.
- **Huecos**: el atacante elige carril mirando su gente y los huecos del rival en esa banda; en cada duelo cuenta la superioridad numérica de la zona, y en la zona del remate la superioridad mejora la ocasión.
- **Huecos en tu área**: las plantillas normales defienden cada zona de su tercio con al menos 1 de presencia. Si una zona de tu área queda por debajo, el rival gana ventaja extra al definir ahí (1 × ln(1 / presencia)). Dejar una banda sin nadie o atacar con 8 y defender con 2 se paga caro.
- **Amontonar** rinde cada vez menos (la superioridad es logarítmica).
- Así no gana solo la mayor media: también importa la coherencia de la formación.

## 8. Motor de partidos (js/motor/partido.js)

- Campo en 9 zonas (3 franjas × 3 carriles). La casilla y el rol reparten la presencia de cada jugador por zona (ver §7, enfrentamiento de zonas).
- El partido es una sucesión de posesiones (~150). Cada posesión avanza por fases: **salida → creación → ocasión → remate**.
- Cada fase es un **duelo** entre los jugadores del atacante y del defensor presentes en esa zona. Probabilidad = logística de:
  - base de la fase
  - + (rating atacante − rating defensor) / 34. El rating es 50 % media en su rol + 50 % atributos que pide la estrategia, multiplicado por el cansancio.
  - + 0.6 × ln(presencia atacante / presencia defensora) (superioridad numérica)
  - + tabla de estrategias (++ 0.17, + 0.06, − −0.06, −− −0.17)
  - + moral (+0.1 durante 10 minutos tras marcar)
  - + calibración automática
- Si pierde el duelo, el equipo puede **reciclar** (volver atrás conservando el balón) o **pierde** la posesión. El rival recupera en la zona espejo, así que perder el balón en la salida es peligroso.
- **Remate**: con el pie, de cabeza o desde lejos. Probabilidad de gol = xG de la jugada × e^((rematador − portero)/30), entre 1 % y 70 %.
- **Cansancio**: baja con los minutos según la estrategia defensiva y la Resistencia; en el descanso se recupera un poco.
- **En vivo**: cambios tácticos y hasta 5 sustituciones; la energía de los que siguen se conserva.
- **Vista en vivo** (js/ui/campo-partido.js, 2026-11-24): campo grande con las cartas de los dos equipos (tu alineación guardada contra el rival). Cada equipo se adelanta o recula según dónde está el balón; el protagonista de cada jugada se acerca al balón. Se dibujan pases (línea blanca), robos (roja) y remates (amarilla) con rótulos: Pase, Pase filtrado, Desborde, Centro, Pase atrás, ¡Robo!, ¡Contragolpe!, Remate, Cabezazo, Disparo lejano, ¡Parada!, Fuera. Horizontal en pantalla ancha; de pie en un celular vertical. Es solo visual: no cambia el resultado.
- **Semilla**: el mismo partido con la misma semilla se repite idéntico (repeticiones, anti-trampas).

### Calibración y equilibrio

- `node herramientas/calibrar.mjs [iteraciones] [partidos] [procesos]` ajusta pequeños valores ocultos: uno por estrategia (para que cada una ronde el 50 %) y uno por casilla del campo (regresión sobre qué casillas usa cada equipo, con plantillas y plantillas con un jugador movido; nunca formas al azar, que borrarían el castigo por huecos). Reparte el trabajo en varios procesos. Volver a ejecutarlo cuando cambien las reglas o el conjunto de jugadores.
- `node herramientas/formaciones-paralelo.mjs [partidos por cruce] [procesos]` mide todos contra todos entre plantillas y formas extremas; el último resultado está en docs/formaciones-ultimo.txt.
- `node herramientas/balance.mjs` genera el informe. El último está en docs/balance-ultimo.txt.
- Objetivos:
  - Cada estrategia entre 48 y 52 %; cada plantilla de formación entre 48 y 52 % y ningún cruce entre plantillas por encima de ~56 %.
  - Dejar una banda sin nadie o descuidar la defensa se paga, y con más calidad no conviene ir con 8 atacantes (docs/formaciones-ultimo.txt).
  - ~2.8 goles por partido y ~23 % de empates.
  - Un equipo con +5 de media gana ~60 %.
  - Un equipo con −5 de media pero con ++ en todo gana ~45 % y pierde ~36 %.

## 9. Modos de juego

1. **Liga compartida**: todos los usuarios + clubes NPC de relleno. Liga y copa se simulan solas a hora fija (ej. 21:00) con la alineación y táctica guardadas. Si el usuario está conectado a esa hora, puede intervenir en vivo.
2. **Liga en solitario**: solo contra NPC, se juega en vivo o se simula al resultado; temporadas completas en horas. Fuente principal de recursos para el club.
3. **Amistosos**: al instante contra el equipo de un amigo o la IA.
- Divisiones con ascensos y descensos, liga, copa y torneo continental (nombres inventados).

## 10. Club

- Nombre libre (puede ser el de un club real) y escudo creado en el juego.
- **No hay equipaciones**: en el campo se ven las cartas.

## 11. Sobres

- 3 jugadores por sobre.
- Al empezar: **5 sobres de regalo** (15 jugadores) con un **11 completo garantizado**: 1 POR, 4 DEF, 4 MED, 2 DEL; los otros 4 al azar. **2 raros garantizados** dentro de los 15.
- Probabilidades y mejora por copias se quedan **exactamente** como en §2 (decisión del 2026-11-22): los Legendarios son casi míticos a propósito. No hay fragmentos.

## 12. Tutorial

- Recorrido por las funciones y opciones principales.
- Acompaña a abrir los primeros sobres, armar el primer equipo, nombrar el club y crear el escudo.

## 13. Interfaz (versión de prueba)

- `python herramientas/servidor.py` → http://localhost:3300 (sin caché).
- **App instalable (PWA)**:
  - Archivos: `manifest.webmanifest`, `sw.js` e iconos en `assets/iconos/` (se generan con `python herramientas/generar_iconos.py`).
  - Botón **⬇ Instalar** en la cabecera: aparece solo si el navegador permite instalar (Chrome/Edge en PC y Android) y abre la ventana oficial. En iPhone/iPad explica cómo hacerlo con «Compartir → Agregar a pantalla de inicio». Si el juego ya se abre como app, el botón no sale.
  - Service worker: el código se pide primero a la red (siempre llega la última versión) y, sin conexión, usa la copia guardada. Imágenes y fuentes salen primero de la copia. La música, siempre de la red.
  - Subir `VERSION` en `sw.js` si cambia la lista de archivos base.
- **Portada** (`js/ui/portada.js`, lo primero al abrir el juego):
  - Fondo del inicio con las chispas, el logo **FUTBOL CARDS** en grande (FUTBOL blanco, CARDS verde) e **INICIAR** apareciendo y desapareciendo.
  - Un clic (o Enter/Espacio) entra al menú.
  - La música intenta sonar ya en la portada; los navegadores suelen bloquear el sonido hasta el primer clic, así que en ese caso arranca con el clic de Iniciar.
  - Sale en cada carga de la página.
- **Lobby** (pantalla de inicio): fondo `assets/fondos/lobby.webp` (balón dorado sobre roca, aportado por el usuario) con **chispas de fuego animadas** (`js/ui/brasas.js`: canvas detrás del menú; trazos alargados en diagonal hacia arriba, núcleo amarillo con halo naranja y profundidad (las cercanas más grandes, rápidas y difusas); parpadean y se apagan; se detienen al salir del inicio y se reducen si el sistema pide menos movimiento). Encima del fondo, un velo para leer el menú. Arriba, el club (escudo, nombre, media del once). Debajo, 6 recuadros medianos:
  - **Mi Club**: campo de 24 casillas (arrastrar y soltar), plantillas de formación, estrategias, roles, capitán y alineación.
  - **Colección**: tus cartas agrupadas con sus copias (×N), filtros por rareza y botón **Subir a …** (6 copias = carta + 5). Pestaña **Álbum de jugadores** con todos los jugadores reales aprobados.
  - **Mercado de Fichajes**: solo abre en ciertas fechas (por ahora, cerrado).
  - **Temporadas**: Liga, Copa y Torneo de Campeones contra la IA (próximamente); de momento, amistoso contra la IA.
  - **Liga Master**: contra los clubes de los amigos y la IA (próximamente).
  - **Tienda del Club**: sobres (próximamente).
- **Música** (`js/ui/musica.js`, archivos en `assets/audio/musica/`):
  - Las pistas de `PISTAS` suenan una tras otra y, al acabar la última, vuelve a empezar la primera. Con una sola pista, se repite.
  - Sigue sonando al cambiar de pantalla.
  - Botón 🔊 en la cabecera: panel con la pista actual, silenciar/activar y volumen 0–100. Se guarda en el navegador (`fc-musica`).
  - Los navegadores no dejan sonar audio hasta que el usuario toca la página, así que si el arranque se bloquea empieza con el primer clic o tecla.
  - Pistas (en orden): We Are One (Ole Ola) → Drive (moa moa) → Made of Gold (Ibeyi & Pa Salieu) → vuelve a empezar.
- **Fondos por pantalla**: `app.js` pone `data-pantalla` en el body. Mi Club usa `assets/fondos/club.webp` (estadio de día, con un velo más fuerte para leer el campo y los paneles). Temporadas usa `assets/fondos/temporadas.webp` (el estadio azul, antiguo fondo del inicio).
- En cada pantalla, la flecha ← vuelve al lobby (desde el partido, a Temporadas). Los avisos y confirmaciones usan diálogos del juego (`js/ui/dialogo.js`), nunca los del navegador.
- Club inicial: 6 copias de cada jugador real en su rareza más baja, para probar la subida de rango (se quitará con los sobres).
- **Tema**: oscuro por defecto, claro con el botón ☀️/🌙. Se guarda en el navegador.
- **Cartas**: marco y panel con el color de la rareza; media + puesto arriba a la izquierda, "C" si es capitán. Foto en `assets/jugadores/<nombre>-<rareza>.webp` (ej. `lionel-messi-legendario.webp`); sin foto se ven las iniciales.
- **Alineación**:
  - Campo con las 11 cartas. Tocar un jugador y luego otro del campo (intercambio) o del banquillo (entra).
  - Rol por jugador (★ = rol natural), capitán, formación, ataque, defensa y Auto-alinear.
  - Las medias mostradas ya incluyen el encaje y las bonificaciones; el desglose nunca se ve. Los atributos mostrados son los finales.
- **Partido**:
  - Marcador, campo con el balón y la zona activa, crónica narrada y estadísticas (posesión, tiros, a puerta, goles esperados).
  - Velocidad x1/x2/x4 y "Simular resultado".
  - Cambio de táctica y hasta 5 sustituciones en vivo. Por defecto sale el más cansado y el banquillo se ordena por encaje en el puesto.
- El club y el rival de los amistosos usan solo **jugadores reales** (`js/datos/club-prueba.js`); el rival nunca usa a tus titulares. El club se guarda en el navegador (`localStorage`) hasta que existan cuentas.

---

## Pendiente de decidir

- Más plantillas de formación: basta con añadirlas a PLANTILLAS (reglas.js) y revisar el informe de balance.
- Rasgos de jugador (Partidos grandes, Pulmón…): aún no implementados.
- Jugadores reales: se crean a partir de las fotos del usuario.
