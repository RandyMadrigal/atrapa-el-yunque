// Personaje y paraguas
import { GROUND_Y, INK_COLOR } from '../config.js';
import { ctx } from '../dom.js';
import { state } from '../state.js';
import { roundedRectPath, fillAndStroke, ellipsePath, starPath } from './helpers.js';

export function drawPlayer() {
  const player = state.player;
  if (state.mode === 'menu') return;
  if (player.invulnerableTime > 0 && player.squashTime <= 0 && Math.floor(state.elapsedTime * 12) % 2) return;
  const isSquashed = player.squashTime > 0 || player.isDead;
  let scaleX = 1, scaleY = 1;
  if (isSquashed) { scaleX = 1.7; scaleY = 0.22; }
  else if (player.accordionTime > 0) { const accordionWave = Math.sin(state.elapsedTime * 24); scaleY = 0.72 + 0.22 * accordionWave; scaleX = 1 / Math.sqrt(scaleY); }
  else if (Math.abs(player.velocityX) > 10) { scaleY = 1 + Math.sin(player.walkPhase * 2) * 0.04; }

  ctx.save();
  ctx.translate(player.x, GROUND_Y);
  ellipsePath(0, 4, 30 * scaleX, 7); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.scale(scaleX, scaleY);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const facing = player.facing;
  const legSwing = Math.abs(player.velocityX) > 10 ? Math.sin(player.walkPhase) * 9 : 0;

  // legs + shoes
  ctx.strokeStyle = INK_COLOR; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-8, -30); ctx.lineTo(-8 + legSwing, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -30); ctx.lineTo(8 - legSwing, -6); ctx.stroke();
  ellipsePath(-8 + legSwing + facing * 4, -5, 11, 6); fillAndStroke('#ff4d6d', 3);
  ellipsePath(8 - legSwing + facing * 4, -5, 11, 6); fillAndStroke('#ff4d6d', 3);

  // back arm
  ctx.lineWidth = 6; ctx.strokeStyle = INK_COLOR;
  ctx.beginPath(); ctx.moveTo(-facing * 14, -52); ctx.lineTo(-facing * 22, -34 + legSwing * 0.4); ctx.stroke();

  // body
  roundedRectPath(-18, -36, 36, 10, 4); fillAndStroke('#3b82f6', 3);
  roundedRectPath(-19, -64, 38, 32, 12); fillAndStroke('#ffd23f');
  ctx.fillStyle = INK_COLOR; ellipsePath(0, -54, 2.5, 2.5); ctx.fill(); ellipsePath(0, -45, 2.5, 2.5); ctx.fill();

  // head
  ellipsePath(0, -88, 26, 25); fillAndStroke('#ffd1a4');
  // hair
  ctx.lineWidth = 4; ctx.strokeStyle = INK_COLOR;
  [[-8, -110, -12, -122], [0, -112, 2, -126], [8, -110, 14, -121]].forEach(([startX, startY, endX, endY]) => { ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(endX, endY); ctx.stroke(); });
  // eyes
  const eyeOffsetX = facing * 5;
  if (isSquashed) {
    ctx.lineWidth = 3;
    [[-9 + eyeOffsetX, -90], [9 + eyeOffsetX, -90]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.moveTo(x - 5, y - 5); ctx.lineTo(x + 5, y + 5); ctx.moveTo(x + 5, y - 5); ctx.lineTo(x - 5, y + 5); ctx.stroke();
    });
  } else {
    const pupilOffsetX = player.isWorried ? player.lookDirection * 3 : facing * 2, pupilOffsetY = player.isWorried ? -4 : 0;
    const eyeRadiusY = player.isWorried ? 10 : 8;
    ellipsePath(-9 + eyeOffsetX, -92, 7, eyeRadiusY); fillAndStroke('#fff', 3); ellipsePath(9 + eyeOffsetX, -92, 7, eyeRadiusY); fillAndStroke('#fff', 3);
    ctx.fillStyle = INK_COLOR;
    ellipsePath(-9 + eyeOffsetX + pupilOffsetX, -92 + pupilOffsetY, 3, 3.5); ctx.fill(); ellipsePath(9 + eyeOffsetX + pupilOffsetX, -92 + pupilOffsetY, 3, 3.5); ctx.fill();
  }
  // nose & mouth
  ellipsePath(facing * 14, -82, 6, 5); fillAndStroke('#ffb38a', 3);
  ctx.lineWidth = 3; ctx.strokeStyle = INK_COLOR;
  if (player.isWorried || isSquashed) { ellipsePath(facing * 4, -71, 4, 5); fillAndStroke('#7a1020', 3); }
  else { ctx.beginPath(); ctx.arc(facing * 4, -76, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  if (player.isWorried && !isSquashed) {
    ctx.beginPath(); ctx.moveTo(-facing * 24, -100); ctx.quadraticCurveTo(-facing * 30, -90, -facing * 24, -88);
    ctx.quadraticCurveTo(-facing * 18, -90, -facing * 24, -100); fillAndStroke('#7fd3ff', 2);
  }

  // umbrella arm + tiny umbrella
  const umbrellaX = facing * 18;
  ctx.lineWidth = 6; ctx.strokeStyle = INK_COLOR;
  ctx.beginPath(); ctx.moveTo(facing * 14, -56); ctx.lineTo(umbrellaX, -76); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(umbrellaX, -70); ctx.lineTo(umbrellaX, -128); ctx.stroke();
  ctx.beginPath(); ctx.arc(umbrellaX - 4, -70, 4, 0, Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(umbrellaX, -128, 24, Math.PI, 0);
  for (let i = 3; i >= 0; i--) ctx.quadraticCurveTo(umbrellaX - 24 + i * 12 + 6, -122, umbrellaX - 24 + i * 12, -128);
  ctx.closePath(); fillAndStroke('#ff4d6d', 3);
  ctx.beginPath(); ctx.moveTo(umbrellaX - 12, -128); ctx.quadraticCurveTo(umbrellaX - 10, -146, umbrellaX, -152);
  ctx.quadraticCurveTo(umbrellaX + 10, -146, umbrellaX + 12, -128); ctx.closePath(); fillAndStroke('#fff', 3);
  ctx.beginPath(); ctx.moveTo(umbrellaX, -152); ctx.lineTo(umbrellaX, -158); ctx.stroke();
  ctx.restore();

  // dizzy stars
  if (player.squashTime > 0 || player.accordionTime > 0) {
    const starsCenterY = isSquashed ? GROUND_Y - 30 : GROUND_Y - 125;
    for (let i = 0; i < 3; i++) {
      const angle = state.elapsedTime * 5 + i * Math.PI * 2 / 3;
      ctx.save(); ctx.translate(player.x + Math.cos(angle) * 30, starsCenterY + Math.sin(angle) * 8); ctx.rotate(angle);
      starPath(8); fillAndStroke('#ffd23f', 2); ctx.restore();
    }
  }
}
