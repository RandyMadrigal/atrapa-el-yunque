// Polvo, estrellas y textos de cómic
import { state, randomBetween } from '../state.js';

export function spawnDust(x, y, count, isLarge) {
  for (let i = 0; i < count; i++) {
    state.particles.push({ kind: 'dust', x: x + randomBetween(-30, 30), y, velocityX: randomBetween(-160, 160) * (isLarge ? 1.4 : 1), velocityY: randomBetween(-140, -20),
      radius: randomBetween(8, 16) * (isLarge ? 1.3 : 1), timeLeft: randomBetween(0.4, 0.7), duration: 0.7 });
  }
}
export function spawnStars(x, y, count) {
  for (let i = 0; i < count; i++) {
    const angle = randomBetween(0, Math.PI * 2), speed = randomBetween(150, 320);
    state.particles.push({ kind: 'star', x, y, velocityX: Math.cos(angle) * speed, velocityY: Math.sin(angle) * speed - 120, radius: randomBetween(7, 12), timeLeft: 0.8, duration: 0.8, rotation: randomBetween(0, 6) });
  }
}
export function showComicText(text, x, y, options = {}) {
  state.comicTexts.push({ text, x, y, timeLeft: options.duration || 0.8, duration: options.duration || 0.8, fontSize: options.fontSize || 40,
    color: options.color || '#fff', burstColor: options.burstColor || '#ffd23f', hasBurst: options.hasBurst !== false, rotation: randomBetween(-0.2, 0.2), riseSpeed: options.riseSpeed || 0 });
}

export function updateEffects(deltaTime) {
  for (const particle of state.particles) {
    particle.timeLeft -= deltaTime; particle.x += particle.velocityX * deltaTime; particle.y += particle.velocityY * deltaTime;
    if (particle.kind === 'dust') { particle.velocityX *= 0.92; particle.velocityY *= 0.92; particle.radius += deltaTime * 20; }
    else { particle.velocityY += 600 * deltaTime; particle.rotation += deltaTime * 8; }
  }
  state.particles = state.particles.filter(particle => particle.timeLeft > 0);
  for (const comicText of state.comicTexts) { comicText.timeLeft -= deltaTime; comicText.y -= comicText.riseSpeed * deltaTime; }
  state.comicTexts = state.comicTexts.filter(comicText => comicText.timeLeft > 0);
}
