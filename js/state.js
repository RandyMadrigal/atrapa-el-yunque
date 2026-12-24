// Estado compartido por todos los módulos
import { WORLD_WIDTH } from "./config.js";

export const randomBetween = (min, max) => min + Math.random() * (max - min);
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function createPlayer() {
  return {
    x: WORLD_WIDTH / 2,
    velocityX: 0,
    facing: 1,
    walkPhase: 0,
    squashTime: 0,
    accordionTime: 0,
    invulnerableTime: 0,
    accordionSoundTimer: 0,
    accordionNote: 0,
    isDead: false,
    lookDirection: 0,
    isWorried: false,
  };
}

export const state = {
  mode: "menu", // 'menu' | 'play' | 'over'
  player: createPlayer(),
  objects: [],
  particles: [],
  comicTexts: [],
  score: 0,
  lives: 3,
  bestScore: 0,
  playTime: 0,
  elapsedTime: 0,
  spawnTimer: 0.5,
  pendingSpawns: [],
  level: 1,
  recoveryTimer: 0,
  shakeIntensity: 0,
  killerType: "anvil",
  pressedKeys: { left: false, right: false },
  targetX: null,
  clouds: [
    { x: 90, y: 90, scale: 1, speed: 12 },
    { x: 380, y: 60, scale: 0.8, speed: 8 },
    { x: 560, y: 150, scale: 1.1, speed: 15 },
    { x: 250, y: 190, scale: 0.7, speed: 10 },
  ],
};
