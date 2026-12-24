// Nivel actual y valores que dependen del tiempo de partida
import { DIFFICULTY } from '../config.js';
import { state } from '../state.js';

const BASE_GRAVITY = 720;

function scaleWithTime({ start, end }) {
  const progress = Math.min(1, state.playTime / DIFFICULTY.secondsToMax);
  return start + (end - start) * progress;
}
export function getLevel() {
  return Math.min(DIFFICULTY.maxLevel, 1 + Math.floor(state.playTime / DIFFICULTY.levelDuration));
}
export function isMaxLevel() { return getLevel() === DIFFICULTY.maxLevel; }
export function getGravity() { return BASE_GRAVITY * scaleWithTime(DIFFICULTY.fallSpeed); }
export function getSpawnInterval() { return scaleWithTime(DIFFICULTY.spawnInterval); }
export function getAimChance() { return scaleWithTime(DIFFICULTY.aimChance); }
export function getPatternChance() {
  if (getLevel() < DIFFICULTY.patternStartLevel) return 0;
  return isMaxLevel() ? DIFFICULTY.maxLevelPatternChance : DIFFICULTY.patternChance;
}
