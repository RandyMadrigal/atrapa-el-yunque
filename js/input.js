// Teclado, mouse, dedo y botones
import { WORLD_WIDTH } from "./config.js";
import { getById, canvas } from "./dom.js";
import { state } from "./state.js";
import { toggleMute } from "./audio.js";
import { startGame } from "./flow.js";

let isPointerDown = false;

getById("startBtn").onclick = startGame;
getById("againBtn").onclick = startGame;
getById("mute").onclick = () => {
  getById("mute").textContent = toggleMute() ? "🔇" : "🔊";
};

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") {
    state.pressedKeys.left = true;
    state.targetX = null;
  }
  if (key === "arrowright" || key === "d") {
    state.pressedKeys.right = true;
    state.targetX = null;
  }
  if (key === "m") getById("mute").click();
  if ((key === " " || key === "enter") && state.mode !== "play") {
    event.preventDefault();
    startGame();
  }
});
window.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") state.pressedKeys.left = false;
  if (key === "arrowright" || key === "d") state.pressedKeys.right = false;
});
const toWorldX = (event) => {
  const canvasRect = canvas.getBoundingClientRect();
  return ((event.clientX - canvasRect.left) / canvasRect.width) * WORLD_WIDTH;
};
canvas.addEventListener("pointerdown", (event) => {
  isPointerDown = true;
  state.targetX = toWorldX(event);
});
canvas.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse" || isPointerDown)
    state.targetX = toWorldX(event);
});
window.addEventListener("pointerup", (event) => {
  isPointerDown = false;
  if (event.pointerType !== "mouse") state.targetX = null;
});

// Si se pierde el foco o el sistema cancela el toque, no llega keyup/pointerup
function releaseControls() {
  state.pressedKeys.left = state.pressedKeys.right = false;
  isPointerDown = false;
  state.targetX = null;
}
window.addEventListener("blur", releaseControls);
window.addEventListener("pointercancel", releaseControls);
