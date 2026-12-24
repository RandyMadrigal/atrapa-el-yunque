// Movimiento y estados del jugador
import { WORLD_WIDTH, GROUND_Y, OBJECT_TYPES, DIFFICULTY } from "../config.js";
import { state, randomBetween, clamp } from "../state.js";
import { SOUNDS } from "../audio.js";
import { gameOver } from "../flow.js";
import { showComicText } from "./effects.js";

export function updatePlayer(deltaTime) {
  const player = state.player;
  if (state.mode === "play") {
    if (player.squashTime > 0) {
      player.squashTime -= deltaTime;
      if (player.squashTime <= 0) {
        if (state.lives <= 0) {
          player.squashTime = 0.001;
          gameOver();
        } else {
          player.accordionTime = 1.6;
          player.invulnerableTime = 2.0;
          player.accordionSoundTimer = 0;
          state.recoveryTimer = DIFFICULTY.recoveryTime;
          SOUNDS.accordion(0);
        }
      }
    } else {
      let direction = 0;
      if (state.pressedKeys.left) direction -= 1;
      if (state.pressedKeys.right) direction += 1;
      if (direction === 0 && state.targetX !== null) {
        const distance = state.targetX - player.x;
        if (Math.abs(distance) > 4)
          direction =
            Math.sign(distance) * Math.min(1, Math.abs(distance) / 40);
      }
      const maxSpeed = player.accordionTime > 0 ? 230 : 440;
      player.velocityX = direction * maxSpeed;
      player.x = clamp(
        player.x + player.velocityX * deltaTime,
        34,
        WORLD_WIDTH - 34,
      );
      if (Math.abs(player.velocityX) > 10) {
        player.facing = Math.sign(player.velocityX);
        player.walkPhase += (deltaTime * Math.abs(player.velocityX)) / 28;
      }
      if (player.accordionTime > 0) {
        player.accordionTime -= deltaTime;
        player.accordionSoundTimer -= deltaTime;
        if (player.accordionSoundTimer <= 0) {
          player.accordionSoundTimer = 0.26;
          player.accordionNote ^= 1;
          SOUNDS.accordion(player.accordionNote);
          showComicText(
            player.accordionNote ? "fuuu" : "fiii",
            player.x + randomBetween(-20, 20),
            GROUND_Y - 110,
            {
              fontSize: 24,
              hasBurst: false,
              color: "#fff",
              duration: 0.7,
              riseSpeed: 60,
            },
          );
        }
      }
    }
    if (player.invulnerableTime > 0) player.invulnerableTime -= deltaTime;
  }

  // Look at danger
  player.isWorried = false;
  player.lookDirection = 0;
  let nearestDistance = 1e9;
  for (const object of state.objects) {
    if (object.landedTime || OBJECT_TYPES[object.type].isBonus) continue;
    const distanceX = object.x - player.x;
    if (Math.abs(distanceX) < 170 && Math.abs(distanceX) < nearestDistance) {
      nearestDistance = Math.abs(distanceX);
      player.lookDirection = clamp(distanceX / 60, -1, 1);
      player.isWorried = true;
    }
  }
}
