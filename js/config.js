// Medidas del mundo (unidades lógicas), colores y datos fijos del juego
export const WORLD_WIDTH = 800,
  WORLD_HEIGHT = 600,
  GROUND_Y = 520,
  INK_COLOR = "#1a1a1a";
export const COMIC_FONT = "Bangers, Impact, sans-serif";

export const OBJECT_TYPES = {
  anvil: {
    width: 84,
    height: 52,
    impactWord: "CLONK!",
    color: "#ffd23f",
    sound: "clonk",
    name: "un yunque",
  },
  piano: {
    width: 124,
    height: 84,
    impactWord: "PLONNNG!",
    color: "#c084fc",
    sound: "piano",
    name: "un piano",
  },
  cow: {
    width: 104,
    height: 74,
    impactWord: "¡MUUU!",
    color: "#f9a8d4",
    sound: "moo",
    name: "una vaca",
  },
  safe: {
    width: 74,
    height: 74,
    impactWord: "¡BUMM!",
    color: "#fb923c",
    sound: "bumm",
    name: "una caja fuerte",
  },
  duck: { width: 42, height: 38, isBonus: true },
};
export const SQUASH_MESSAGES = [
  "¡El paraguas no sirvió!",
  "¡AUCH!",
  "¡PLAF!",
  "Eso dejó marca",
  "¡Ay mi columna!",
];

// Dificultad: cada pareja va del valor inicial al valor máximo, que se alcanza en secondsToMax
export const DIFFICULTY = {
  secondsToMax: 60,
  levelDuration: 12,
  maxLevel: 6,
  spawnInterval: { start: 0.6, end: 0.16 }, // segundos entre objetos
  fallSpeed: { start: 1, end: 2.4 }, // multiplicador de la gravedad
  aimChance: { start: 0.45, end: 0.8 }, // probabilidad de caer cerca del jugador
  unlockTimes: { piano: 5, cow: 12, safe: 20 },
  levelBreak: 1, // respiro al subir de nivel (no en el máximo)
  patternStartLevel: 3,
  patternChance: 0.12,
  maxLevelPatternChance: 0.25,
  recoveryTime: 3,
  recoverySpacing: 1.8, // objetos más espaciados tras un golpe
  minimumGap: 120, // hueco mínimo en el suelo, en píxeles
};
export const MAX_DUCK_POINTS = 20;
