// Caída, rebotes y choques de los objetos
import { WORLD_WIDTH, WORLD_HEIGHT, GROUND_Y, OBJECT_TYPES, SQUASH_MESSAGES, MAX_DUCK_POINTS } from '../config.js';
import { state, randomBetween, clamp } from '../state.js';
import { SOUNDS } from '../audio.js';
import { getGravity, getLevel } from './difficulty.js';
import { spawnDust, spawnStars, showComicText } from './effects.js';

export function updateObjects(deltaTime) {
  const player = state.player;
  const gravity = getGravity();
  const umbrellaX = player.x + player.facing * 18, umbrellaY = GROUND_Y - 128;
  for (const object of state.objects) {
    const objectType = OBJECT_TYPES[object.type];
    if (object.landedTime > 0) { object.landedTime += deltaTime; continue; }
    object.velocityY += gravity * deltaTime * (objectType.isBonus && !object.bounceCount ? 0.4 : 1);
    object.x += object.velocityX * deltaTime; object.y += object.velocityY * deltaTime; object.rotation += object.spinSpeed * deltaTime;
    const canCollide = state.mode === 'play' && player.squashTime <= 0;

    if (objectType.isBonus) {
      if (object.x < object.width / 2 || object.x > WORLD_WIDTH - object.width / 2) { object.velocityX *= -1; object.x = clamp(object.x, object.width / 2, WORLD_WIDTH - object.width / 2); }
      if (canCollide && object.velocityY > 0 && Math.abs(object.x - umbrellaX) < 30 + object.width * 0.35 &&
          object.y + object.height / 2 > umbrellaY - 22 && object.y + object.height / 2 < umbrellaY + 18) {
        object.bounceCount++;
        const points = Math.min(MAX_DUCK_POINTS, 5 * object.bounceCount);
        state.score += points;
        object.velocityY = -randomBetween(560, 660);
        object.velocityX = (object.x - umbrellaX) * 7 + randomBetween(-50, 50);
        object.spinSpeed = randomBetween(-8, 8);
        SOUNDS.quack();
        showComicText(`+${points} ¡CUAC!`, object.x, object.y - 30, { fontSize: 30, hasBurst: false, color: '#ffd23f', riseSpeed: 70, duration: 0.9 });
        spawnStars(object.x, object.y, 4);
      }
    } else if (canCollide && player.invulnerableTime <= 0) {
      const hitHalfWidth = object.width * 0.42, hitHalfHeight = object.height * 0.42;
      if (object.x + hitHalfWidth > player.x - 24 && object.x - hitHalfWidth < player.x + 24 && object.y + hitHalfHeight > GROUND_Y - 140 && object.y - hitHalfHeight < GROUND_Y) {
        // ¡Aplastado!
        state.lives--; state.killerType = object.type;
        player.squashTime = 1.2; player.accordionTime = 0;
        object.y = GROUND_Y - 24 - object.height / 2; object.landedTime = 0.001; object.rotation = 0;
        state.shakeIntensity = 16;
        SOUNDS.squash();
        spawnStars(player.x, GROUND_Y - 40, 10); spawnDust(player.x, GROUND_Y, 10, true);
        showComicText(SQUASH_MESSAGES[Math.floor(Math.random() * SQUASH_MESSAGES.length)], clamp(player.x, 160, WORLD_WIDTH - 160), GROUND_Y - 190,
          { fontSize: 34, color: '#fff', burstColor: '#ff4d6d', duration: 1.1 });
        continue;
      }
    }

    if (object.y + object.height / 2 >= GROUND_Y) {
      object.y = GROUND_Y - object.height / 2; object.landedTime = 0.001; object.rotation = objectType.isBonus ? 0 : object.rotation * 0.2;
      if (objectType.isBonus) {
        if (state.mode === 'play') SOUNDS.quack();
        spawnDust(object.x, GROUND_Y, 3, false);
      } else {
        state.shakeIntensity = Math.max(state.shakeIntensity, object.type === 'piano' || object.type === 'safe' ? 10 : 7);
        spawnDust(object.x, GROUND_Y, 8, object.type !== 'anvil');
        if (state.mode === 'play') {
          SOUNDS[objectType.sound]();
          if (player.squashTime <= 0) state.score += getLevel();
        }
        showComicText(objectType.impactWord, object.x, GROUND_Y - object.height - 40, { fontSize: 38, color: '#fff', burstColor: objectType.color, duration: 0.7 });
      }
    }
  }
  state.objects = state.objects.filter(object => object.landedTime < 1.3 && object.y < WORLD_HEIGHT + 200 && object.x > -200 && object.x < WORLD_WIDTH + 200);
}
