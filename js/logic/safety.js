// Comprueba que el jugador siempre tenga una ruta de escape antes de lanzar un objeto
import { WORLD_WIDTH, GROUND_Y, OBJECT_TYPES, DIFFICULTY } from '../config.js';
import { state } from '../state.js';
import { getGravity } from './difficulty.js';

const CELL_SIZE = 8, TIME_STEP = 0.04;
const FIRST_X = 34, CELL_COUNT = Math.floor((WORLD_WIDTH - 2 * FIRST_X) / CELL_SIZE) + 1;
const PLAYER_HALF_WIDTH = 24, PLAYER_HEIGHT = 140;
const ESCAPE_SPEED = 330;   // menor que la velocidad real (440), para dejar margen
const REACTION_TIME = 0.12;
const SAFETY_MARGIN = 6;

function timeToFall(distance, velocityY, gravity) {
  if (distance <= 0) return 0;
  return (Math.sqrt(velocityY * velocityY + 2 * gravity * distance) - velocityY) / gravity;
}

// Zona y momento en que un objeto puede golpear al jugador
function predictDanger(object, gravity) {
  const reach = object.width * 0.42 + PLAYER_HALF_WIDTH + SAFETY_MARGIN;
  return {
    left: object.x - reach, right: object.x + reach,
    startTime: timeToFall(GROUND_Y - PLAYER_HEIGHT - object.height * 0.42 - object.y, object.velocityY, gravity) - TIME_STEP,
    endTime: timeToFall(GROUND_Y - object.height / 2 - object.y, object.velocityY, gravity) + TIME_STEP,
  };
}

// Descarta las casillas que pertenecen a huecos más estrechos que el mínimo
function findOpenCells(dangers, time) {
  const openCells = new Array(CELL_COUNT).fill(true);
  for (const danger of dangers) {
    if (time < danger.startTime || time > danger.endTime) continue;
    for (let cell = 0; cell < CELL_COUNT; cell++) {
      const x = FIRST_X + cell * CELL_SIZE;
      if (x > danger.left && x < danger.right) openCells[cell] = false;
    }
  }
  const minimumCells = Math.ceil((DIFFICULTY.minimumGap - 2 * PLAYER_HALF_WIDTH) / CELL_SIZE);
  for (let cell = 0; cell < CELL_COUNT;) {
    let gapEnd = cell;
    while (gapEnd < CELL_COUNT && openCells[gapEnd]) gapEnd++;
    if (gapEnd - cell < minimumCells) openCells.fill(false, cell, gapEnd);
    cell = gapEnd + 1;
  }
  return openCells;
}

// ¿Puede el jugador esquivar todo lo que ya cae más los objetos nuevos?
export function hasSafeRoute(newObjects) {
  const player = state.player, gravity = getGravity();
  const invulnerableUntil = player.squashTime > 0 ? player.squashTime + 2 : player.invulnerableTime;
  const dangers = [...state.objects, ...newObjects]
    .filter(object => !object.landedTime && !OBJECT_TYPES[object.type].isBonus)
    .map(object => predictDanger(object, gravity))
    .filter(danger => danger.endTime > invulnerableUntil);
  const lastTime = Math.max(0, ...dangers.map(danger => danger.endTime));

  let reachable = new Array(CELL_COUNT).fill(false);
  reachable[Math.min(CELL_COUNT - 1, Math.max(0, Math.round((player.x - FIRST_X) / CELL_SIZE)))] = true;
  let pendingDistance = 0;
  for (let time = 0; time <= lastTime; time += TIME_STEP) {
    const openCells = time < invulnerableUntil ? new Array(CELL_COUNT).fill(true) : findOpenCells(dangers, time);
    reachable = reachable.map((isReachable, cell) => isReachable && openCells[cell]);
    if (time >= REACTION_TIME) pendingDistance += ESCAPE_SPEED * TIME_STEP;
    for (; pendingDistance >= CELL_SIZE; pendingDistance -= CELL_SIZE) {
      reachable = reachable.map((isReachable, cell) => openCells[cell] && (isReachable || reachable[cell - 1] || reachable[cell + 1] || false));
    }
    if (!reachable.includes(true)) return false;
  }
  return true;
}
