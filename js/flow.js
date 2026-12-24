// Inicio y fin de partida y pantallas (el récord solo dura hasta cerrar o recargar la página)
import { OBJECT_TYPES } from "./config.js";
import { getById } from "./dom.js";
import { state, createPlayer } from "./state.js";
import { getAudioContext, SOUNDS } from "./audio.js";

let gameOverTimer = 0;

export function startGame() {
  clearTimeout(gameOverTimer); // evita que la pantalla de fin anterior tape la partida nueva
  getAudioContext();
  SOUNDS.start();
  state.player = createPlayer();
  state.objects = [];
  state.particles = [];
  state.comicTexts = [];
  state.score = 0;
  state.lives = 3;
  state.playTime = 0;
  state.spawnTimer = 0.9;
  state.pendingSpawns = [];
  state.level = 1;
  state.recoveryTimer = 0;
  state.mode = "play";
  getById("menu").classList.add("hidden");
  getById("over").classList.add("hidden");
}
export function gameOver() {
  state.mode = "over";
  state.player.isDead = true;
  SOUNDS.over();
  if (state.score > state.bestScore) state.bestScore = state.score;
  getById("killMsg").textContent =
    `Te aplastó ${OBJECT_TYPES[state.killerType].name}.`;
  getById("finalScore").textContent =
    `${state.score} ${state.score === 1 ? "punto" : "puntos"}`;
  getById("bestMsg").textContent = `Récord: ${state.bestScore}`;
  gameOverTimer = setTimeout(
    () => getById("over").classList.remove("hidden"),
    700,
  );
}
