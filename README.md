# ¡Atrapa el Yunque! (no lo atrapes)

Juego arcade.
Del cielo caen yunques, pianos, vacas y cajas fuertes, y tu paraguas no sirve de nada… excepto para hacer rebotar patitos.

**[▶ Jugar](https://randymadrigal.github.io/atrapa-el-yunque/)**

![Un personaje con un paraguas diminuto bajo una lluvia de yunques, pianos y vacas](preview.jpg)

## Cómo se juega

Esquiva todo lo que cae y aguanta el mayor tiempo posible. Tienes 3 vidas. Las sombras del suelo indican dónde caerá cada objeto.

| Acción                        | Control                                     |
| ----------------------------- | ------------------------------------------- |
| Moverse                       | `←` `→`, `A` `D`, mouse o arrastrar el dedo |
| Empezar o reiniciar           | `Espacio`, `Enter` o el botón               |
| Activar o silenciar el sonido | `M` o el botón del altavoz                  |

### Puntos

- **Esquivar un objeto:** tantos puntos como el nivel actual, de 1 a 6.
- **Rebotar un patito:** 5, 10, 15 y hasta 20 puntos por rebote seguido.
- **Récord:** dura mientras la página esté abierta; no se guarda.

### Dificultad

Hay 6 niveles de 12 segundos y el máximo llega al minuto. Cada vez caen más objetos, más rápido y más cerca de ti. Desde el nivel 3 también caen en parejas o en filas.

Antes de lanzar un objeto peligroso, el juego comprueba que te quede una ruta de escape.

## Ejecutarlo en tu computadora

El juego usa módulos ES, así que no funciona al abrir `index.html` con doble clic: necesita un servidor local.

- **VS Code:** con la extensión Live Server, clic derecho en `index.html` → **Open with Live Server**.
- **Terminal (con Node.js):** ejecuta `npx serve` en esta carpeta y abre la dirección que muestre.

No hay que instalar dependencias ni compilar nada.

## Tecnología

HTML, CSS y JavaScript. Los dibujos se hacen con Canvas 2D y los sonidos con Web Audio. Lo único externo son las fuentes Bangers y Fredoka, de Google Fonts.

## Estructura

```
├── index.html            página y etiquetas para compartir
├── favicon.ico
├── preview.jpg           imagen al compartir el enlace
├── css/styles.css
└── js/
    ├── main.js           arranque y bucle principal
    ├── config.js         medidas, objetos y dificultad
    ├── state.js          estado compartido
    ├── dom.js            acceso a la página y al canvas
    ├── audio.js          sonidos
    ├── input.js          teclado, mouse y dedo
    ├── flow.js           inicio y fin de partida
    ├── logic/
    │   ├── difficulty.js nivel, frecuencia, velocidad y puntería
    │   ├── spawner.js    aparición de objetos y patrones
    │   ├── safety.js     comprobación de la ruta de escape
    │   ├── objects.js    caída, rebotes y choques
    │   ├── player.js     movimiento y estados del jugador
    │   └── effects.js    polvo, estrellas y textos
    └── render/
        ├── helpers.js    formas básicas
        ├── background.js cielo, sol, nubes y suelo
        ├── objects.js    objetos, sombras y avisos
        ├── player.js     personaje y paraguas
        └── hud.js        marcador, partículas y textos
```

## Ajustar la dificultad

Los valores principales están en `DIFFICULTY`, dentro de `js/config.js`. Los pares `start` y `end` son el valor al empezar y al llegar al máximo.

| Valor           | Qué controla                                           |
| --------------- | ------------------------------------------------------ |
| `secondsToMax`  | Segundos hasta la dificultad máxima                    |
| `spawnInterval` | Segundos entre objetos; menos es más difícil           |
| `fallSpeed`     | Velocidad de caída (multiplica la gravedad)            |
| `aimChance`     | Probabilidad de que caigan cerca del jugador, de 0 a 1 |
| `minimumGap`    | Hueco mínimo garantizado en el suelo, en píxeles       |
