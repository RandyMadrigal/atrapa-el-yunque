// Aparición de objetos, patrones y cambios de nivel
import { WORLD_WIDTH, GROUND_Y, OBJECT_TYPES, DIFFICULTY } from "../config.js";
import { state, randomBetween, clamp } from "../state.js";
import { SOUNDS } from "../audio.js";
import {
  getLevel,
  isMaxLevel,
  getGravity,
  getSpawnInterval,
  getAimChance,
  getPatternChance,
} from "./difficulty.js";
import { hasSafeRoute } from "./safety.js";
import { showComicText } from "./effects.js";

const POSITION_ATTEMPTS = 8,
  RETRY_DELAY = 0.08;
const ROW_SPACING = 105,
  ROW_DELAY = 0.13;

function pickObjectType() {
  const isUnlocked = (type) =>
    state.mode !== "play" || state.playTime > DIFFICULTY.unlockTimes[type];
  const candidates = [
    ["anvil", 5],
    ["duck", 1.7],
  ];
  for (const type of ["piano", "cow", "safe"])
    if (isUnlocked(type)) candidates.push([type, 3]);
  const totalWeight = candidates.reduce(
    (sum, candidate) => sum + candidate[1],
    0,
  );
  let roll = Math.random() * totalWeight;
  for (const [type, weight] of candidates) {
    if ((roll -= weight) <= 0) return type;
  }
  return "anvil";
}

function clampToWorld(x, width) {
  return clamp(x, width / 2 + 6, WORLD_WIDTH - width / 2 - 6);
}

function pickPosition(type, canAim) {
  const { width, isBonus } = OBJECT_TYPES[type];
  let x = randomBetween(width / 2 + 6, WORLD_WIDTH - width / 2 - 6);
  if (
    state.mode === "play" &&
    canAim &&
    !isBonus &&
    Math.random() < getAimChance()
  )
    x = state.player.x + randomBetween(-70, 70);
  if (state.mode === "menu" && Math.abs(x - WORLD_WIDTH / 2) < 140)
    x = x < WORLD_WIDTH / 2 ? x - 140 : x + 140;
  return clampToWorld(x, width);
}

function createObject(type, x) {
  const { width, height } = OBJECT_TYPES[type];
  const y = -height - randomBetween(140, 260);
  return {
    type,
    x,
    y,
    startY: y,
    width,
    height,
    velocityX: 0,
    velocityY: randomBetween(0, 50),
    rotation: 0,
    spinSpeed:
      type === "cow"
        ? randomBetween(-2.5, 2.5)
        : type === "duck"
          ? randomBetween(-1, 1)
          : randomBetween(-0.3, 0.3),
    landedTime: 0,
    bounceCount: 0,
  };
}

function isFair(object) {
  return (
    state.mode !== "play" ||
    OBJECT_TYPES[object.type].isBonus ||
    hasSafeRoute([object])
  );
}

function addObject(object) {
  state.objects.push(object);
  if (state.mode === "play" && !OBJECT_TYPES[object.type].isBonus) {
    const fallDistance = GROUND_Y - object.height / 2 - object.y;
    SOUNDS.whistle(Math.min(2, Math.sqrt((2 * fallDistance) / getGravity())));
  }
}

// Busca una posición que deje escapatoria; devuelve false si no la encuentra
function spawnObject() {
  const type = pickObjectType();
  for (let attempt = 0; attempt < POSITION_ATTEMPTS; attempt++) {
    const object = createObject(type, pickPosition(type, attempt === 0));
    if (isFair(object)) {
      addObject(object);
      return true;
    }
  }
  return false;
}

// Fila de yunques que barre la pantalla de lado a lado
function queueRow() {
  const { width } = OBJECT_TYPES.anvil;
  const count = Math.floor((WORLD_WIDTH - width) / ROW_SPACING) + 1;
  const startsLeft = Math.random() < 0.5;
  for (let i = 0; i < count; i++) {
    const offset = width / 2 + 6 + i * ROW_SPACING;
    state.pendingSpawns.push({
      delay: i * ROW_DELAY,
      x: startsLeft ? offset : WORLD_WIDTH - offset,
    });
  }
  return count * ROW_DELAY;
}

function updatePendingSpawns(deltaTime) {
  for (const pending of state.pendingSpawns) {
    pending.delay -= deltaTime;
    if (pending.delay > 0) continue;
    const object = createObject("anvil", pending.x);
    if (isFair(object)) addObject(object); // si cerraría la salida, ese yunque no cae
  }
  state.pendingSpawns = state.pendingSpawns.filter(
    (pending) => pending.delay > 0,
  );
}

function updateLevel() {
  const level = getLevel();
  if (level === state.level) return;
  state.level = level;
  SOUNDS.levelUp();
  showComicText(
    isMaxLevel() ? "¡NIVEL MÁXIMO!" : `¡NIVEL ${level}!`,
    WORLD_WIDTH / 2,
    190,
    {
      fontSize: 54,
      color: "#fff",
      burstColor: isMaxLevel() ? "#ff4d6d" : "#4ade80",
      duration: 1.3,
    },
  );
  if (!isMaxLevel()) {
    state.pendingSpawns = [];
    state.spawnTimer = Math.max(state.spawnTimer, DIFFICULTY.levelBreak);
  }
}

function spawnDuringPlay() {
  const isRecovering = state.player.squashTime > 0 || state.recoveryTimer > 0;
  let patternDuration = 0;
  if (!isRecovering && Math.random() < getPatternChance()) {
    if (Math.random() < 0.5) patternDuration = queueRow();
    else {
      spawnObject();
      spawnObject();
    }
  } else if (!spawnObject()) {
    state.spawnTimer = RETRY_DELAY;
    return;
  }
  const spacing = isRecovering ? DIFFICULTY.recoverySpacing : 1;
  state.spawnTimer =
    patternDuration + getSpawnInterval() * spacing * randomBetween(0.7, 1.3);
}

export function updateSpawner(deltaTime) {
  state.spawnTimer -= deltaTime;
  if (state.mode === "play") {
    if (state.recoveryTimer > 0) state.recoveryTimer -= deltaTime;
    updateLevel();
    updatePendingSpawns(deltaTime);
    if (state.spawnTimer <= 0) spawnDuringPlay();
  } else if (state.spawnTimer <= 0) {
    if (state.mode === "menu") spawnObject();
    state.spawnTimer = randomBetween(0.9, 1.6);
  }
}
