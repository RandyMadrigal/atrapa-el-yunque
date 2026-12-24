// Arranque, tamaño del canvas y bucle principal
import { WORLD_WIDTH, WORLD_HEIGHT } from "./config.js";
import { canvas, ctx } from "./dom.js";
import { state, randomBetween } from "./state.js";
import "./input.js";
import { updateSpawner } from "./logic/spawner.js";
import { updatePlayer } from "./logic/player.js";
import { updateObjects } from "./logic/objects.js";
import { updateEffects } from "./logic/effects.js";
import { drawBackground } from "./render/background.js";
import { drawShadow, drawObject, drawWarning } from "./render/objects.js";
import { drawPlayer } from "./render/player.js";
import { drawParticles, drawComicTexts, drawHUD } from "./render/hud.js";

let canvasScale = 1;

function resize() {
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = Math.round(canvas.clientWidth * pixelRatio);
  canvas.height = Math.round(canvas.clientHeight * pixelRatio);
  canvasScale = canvas.width / WORLD_WIDTH;
}
window.addEventListener("resize", resize);
resize();

function update(deltaTime) {
  state.elapsedTime += deltaTime;
  state.clouds.forEach((cloud) => {
    cloud.x += cloud.speed * deltaTime;
    if (cloud.x > WORLD_WIDTH + 120) cloud.x = -160;
  });
  if (state.shakeIntensity > 0)
    state.shakeIntensity = Math.max(0, state.shakeIntensity - deltaTime * 40);

  if (state.mode === "play") state.playTime += deltaTime;

  updateSpawner(deltaTime);
  updatePlayer(deltaTime);
  updateObjects(deltaTime);
  updateEffects(deltaTime);
}

function render() {
  ctx.setTransform(canvasScale, 0, 0, canvasScale, 0, 0);
  ctx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  ctx.save();
  if (state.shakeIntensity > 0)
    ctx.translate(
      randomBetween(-state.shakeIntensity, state.shakeIntensity),
      randomBetween(-state.shakeIntensity, state.shakeIntensity) * 0.6,
    );
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  drawBackground();
  state.objects.forEach((object) => {
    if (!object.landedTime) drawShadow(object);
  });
  state.objects.forEach((object) => {
    if (object.landedTime) drawObject(object);
  });
  drawPlayer();
  state.objects.forEach((object) => {
    if (!object.landedTime) drawObject(object);
  });
  drawParticles();
  drawComicTexts();
  state.objects.forEach(drawWarning);
  ctx.restore();
  drawHUD();
}

let lastTime = performance.now();
function loop(currentTime) {
  const deltaTime = Math.min(0.05, (currentTime - lastTime) / 1000);
  lastTime = currentTime;
  update(deltaTime);
  render();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
