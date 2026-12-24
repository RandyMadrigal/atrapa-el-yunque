// Partículas, textos y marcador
import { WORLD_WIDTH, INK_COLOR, COMIC_FONT } from '../config.js';
import { ctx } from '../dom.js';
import { state, clamp } from '../state.js';
import { fillAndStroke, ellipsePath, starPath, burstPath } from './helpers.js';

export function drawParticles() {
  for (const particle of state.particles) {
    const opacity = clamp(particle.timeLeft / particle.duration, 0, 1);
    ctx.globalAlpha = opacity;
    if (particle.kind === 'dust') { ellipsePath(particle.x, particle.y, particle.radius, particle.radius); fillAndStroke('#fff7e6', 3); }
    else { ctx.save(); ctx.translate(particle.x, particle.y); ctx.rotate(particle.rotation); starPath(particle.radius); fillAndStroke('#ffd23f', 2.5); ctx.restore(); }
  }
  ctx.globalAlpha = 1;
}
export function drawComicTexts() {
  for (const comicText of state.comicTexts) {
    ctx.save();
    ctx.font = `${comicText.fontSize}px ${COMIC_FONT}`;
    const halfWidth = ctx.measureText(comicText.text).width / 2 + (comicText.hasBurst ? 40 : 10);
    ctx.translate(clamp(comicText.x, halfWidth, WORLD_WIDTH - halfWidth), comicText.y); ctx.rotate(comicText.rotation);
    const age = comicText.duration - comicText.timeLeft;
    const popScale = age < 0.12 ? 0.4 + (age / 0.12) * 0.8 : age < 0.2 ? 1.2 - (age - 0.12) / 0.08 * 0.2 : 1;
    ctx.scale(popScale, popScale);
    ctx.globalAlpha = clamp(comicText.timeLeft / 0.25, 0, 1);
    ctx.font = `${comicText.fontSize}px ${COMIC_FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (comicText.hasBurst) {
      const textWidth = ctx.measureText(comicText.text).width;
      ctx.lineJoin = 'round';
      burstPath(textWidth / 2 + 28, comicText.fontSize * 0.95, 12); fillAndStroke(comicText.burstColor, 4);
    }
    ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = INK_COLOR;
    ctx.strokeText(comicText.text, 0, 3);
    ctx.fillStyle = comicText.color; ctx.fillText(comicText.text, 0, 3);
    ctx.restore();
  }
}
function drawHeart(x, y, size, isFull) {
  ctx.save(); ctx.translate(x, y); ctx.scale(size, size);
  ctx.beginPath(); ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-14, -4, -10, -16, 0, -9);
  ctx.bezierCurveTo(10, -16, 14, -4, 0, 6);
  ctx.closePath(); fillAndStroke(isFull ? '#ff4d6d' : '#ffffff', 2.2);
  ctx.restore();
}
export function drawHUD() {
  if (state.mode === 'menu') return;
  ctx.font = `44px ${COMIC_FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = INK_COLOR;
  const scoreText = `PUNTOS: ${state.score}`;
  ctx.strokeText(scoreText, 20, 14); ctx.fillStyle = '#fff'; ctx.fillText(scoreText, 20, 14);
  ctx.font = `22px ${COMIC_FONT}`; ctx.lineWidth = 5;
  const bestScoreText = `RÉCORD: ${Math.max(state.bestScore, state.score)}`;
  ctx.strokeText(bestScoreText, 22, 60); ctx.fillStyle = '#ffd23f'; ctx.fillText(bestScoreText, 22, 60);
  const levelText = `NIVEL ${state.level}`;
  ctx.strokeText(levelText, 22, 86); ctx.fillStyle = '#4ade80'; ctx.fillText(levelText, 22, 86);
  for (let i = 0; i < 3; i++) drawHeart(WORLD_WIDTH - 150 + i * 46, 38, 1.7, i < state.lives);
}
