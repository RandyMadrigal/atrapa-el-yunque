// Cielo, sol, nubes, colinas y suelo
import { WORLD_WIDTH, WORLD_HEIGHT, GROUND_Y, INK_COLOR } from '../config.js';
import { ctx } from '../dom.js';
import { state, clamp } from '../state.js';
import { ellipsePath, fillAndStroke } from './helpers.js';

export function drawBackground() {
  const skyGradient = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  skyGradient.addColorStop(0, '#5ec2ff'); skyGradient.addColorStop(1, '#c8efff');
  ctx.fillStyle = skyGradient; ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  // Sun
  ctx.save(); ctx.translate(700, 95); ctx.rotate(state.elapsedTime * 0.3);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(Math.PI / 6);
    ctx.beginPath(); ctx.moveTo(52, -9); ctx.lineTo(76, 0); ctx.lineTo(52, 9); ctx.closePath();
    fillAndStroke('#ffd23f', 3);
  }
  ctx.restore();
  ellipsePath(700, 95, 46, 46); fillAndStroke('#ffe066');
  ctx.lineWidth = 3; ctx.strokeStyle = INK_COLOR;
  // sun face (watching the action)
  const eyeOffset = clamp((state.player.x - 700) / 200, -1, 1) * 4;
  ellipsePath(686 + eyeOffset, 88, 5, 7); ctx.fillStyle = INK_COLOR; ctx.fill();
  ellipsePath(714 + eyeOffset, 88, 5, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(700, 104, 14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ellipsePath(678, 106, 7, 4); ctx.fillStyle = '#ff9eb5'; ctx.fill();
  ellipsePath(722, 106, 7, 4); ctx.fill();

  // Clouds
  for (const cloud of state.clouds) {
    const puffs = [[0, 0, 30], [30, -16, 28], [60, 0, 30], [30, 8, 26], [-24, 6, 20], [84, 8, 20]];
    ctx.save(); ctx.translate(cloud.x, cloud.y); ctx.scale(cloud.scale, cloud.scale);
    ctx.strokeStyle = INK_COLOR; ctx.lineWidth = 8;
    puffs.forEach(([x, y, radius]) => { ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke(); });
    ctx.fillStyle = '#fff';
    puffs.forEach(([x, y, radius]) => { ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
  }

  // Hills
  ellipsePath(140, GROUND_Y + 30, 260, 130); fillAndStroke('#34c06a');
  ellipsePath(620, GROUND_Y + 40, 320, 110); fillAndStroke('#4fd67c');
  ellipsePath(400, GROUND_Y + 60, 200, 80); fillAndStroke('#2fb35e');

  // Ground
  ctx.beginPath(); ctx.moveTo(-10, WORLD_HEIGHT + 10); ctx.lineTo(-10, GROUND_Y);
  for (let x = -10; x <= WORLD_WIDTH + 10; x += 40) ctx.quadraticCurveTo(x + 20, GROUND_Y - 9, x + 40, GROUND_Y);
  ctx.lineTo(WORLD_WIDTH + 10, WORLD_HEIGHT + 10); ctx.closePath(); fillAndStroke('#6be08a');
  ctx.beginPath(); ctx.moveTo(-10, WORLD_HEIGHT + 10); ctx.lineTo(-10, GROUND_Y + 26);
  for (let x = -10; x <= WORLD_WIDTH + 10; x += 50) ctx.quadraticCurveTo(x + 25, GROUND_Y + 36, x + 50, GROUND_Y + 26);
  ctx.lineTo(WORLD_WIDTH + 10, WORLD_HEIGHT + 10); ctx.closePath(); fillAndStroke('#b97a45');
  ctx.fillStyle = '#8a5a30';
  [[60, 565], [180, 580], [330, 560], [470, 584], [600, 566], [740, 578], [260, 590]].forEach(([x, y]) => { ellipsePath(x, y, 8, 4); ctx.fill(); });
}
