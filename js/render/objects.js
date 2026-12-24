// Yunque, piano, vaca, caja fuerte, patito, sombras y avisos
import { GROUND_Y, INK_COLOR, COMIC_FONT, OBJECT_TYPES } from '../config.js';
import { ctx } from '../dom.js';
import { state, clamp } from '../state.js';
import { roundedRectPath, fillAndStroke, ellipsePath } from './helpers.js';

function drawAnvil(width, height) {
  ctx.beginPath();
  ctx.moveTo(-width * 0.5, -height * 0.5);
  ctx.lineTo(width * 0.5, -height * 0.5);
  ctx.lineTo(width * 0.5, -height * 0.12);
  ctx.lineTo(width * 0.2, -height * 0.02);
  ctx.lineTo(width * 0.14, height * 0.25);
  ctx.lineTo(width * 0.36, height * 0.5);
  ctx.lineTo(-width * 0.3, height * 0.5);
  ctx.lineTo(-width * 0.1, height * 0.25);
  ctx.lineTo(-width * 0.15, -height * 0.02);
  ctx.quadraticCurveTo(-width * 0.42, -height * 0.08, -width * 0.5, -height * 0.5);
  ctx.closePath(); fillAndStroke('#5b6170');
  ctx.strokeStyle = '#9aa3b5'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-width * 0.38, -height * 0.38); ctx.lineTo(width * 0.4, -height * 0.38); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = `${height * 0.3}px ${COMIC_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('1 TON', width * 0.02, height * 0.36);
}
function drawPiano(width, height) {
  roundedRectPath(-width * 0.4, height * 0.2, 12, height * 0.3, 3); fillAndStroke('#3b2314');
  roundedRectPath(width * 0.4 - 12, height * 0.2, 12, height * 0.3, 3); fillAndStroke('#3b2314');
  roundedRectPath(-width / 2, -height / 2, width, height * 0.72, 10); fillAndStroke('#4a2c1a');
  roundedRectPath(-width / 2 + 8, -height / 2 + 8, width - 16, height * 0.3, 6); fillAndStroke('#6b4029', 3);
  roundedRectPath(-width / 2 - 4, height * 0.02, width + 8, height * 0.2, 4); fillAndStroke('#fff');
  ctx.fillStyle = INK_COLOR;
  for (let i = 0; i < 11; i++) {
    if (i % 7 === 2 || i % 7 === 6) continue;
    ctx.fillRect(-width / 2 + 6 + i * (width / 11.5), height * 0.02, 6, height * 0.11);
  }
  ctx.fillStyle = '#ffd23f'; ellipsePath(-width * 0.25, -height * 0.25, 5, 5); ctx.fill(); ellipsePath(width * 0.25, -height * 0.25, 5, 5); ctx.fill();
}
function drawCow(width, height) {
  ctx.lineWidth = 4;
  [-0.28, -0.1, 0.1, 0.28].forEach((legPosition, i) => {
    const legSwing = Math.sin(state.elapsedTime * 20 + i) * 5;
    roundedRectPath(legPosition * width - 6 + legSwing, height * 0.12, 12, height * 0.36, 5); fillAndStroke('#fff');
    roundedRectPath(legPosition * width - 7 + legSwing, height * 0.4, 14, height * 0.1, 3); fillAndStroke(INK_COLOR, 2);
  });
  ctx.beginPath(); ctx.moveTo(-width * 0.4, -height * 0.05);
  ctx.quadraticCurveTo(-width * 0.58, -height * 0.4 + Math.sin(state.elapsedTime * 15) * 6, -width * 0.52, -height * 0.5);
  ctx.lineWidth = 4; ctx.strokeStyle = INK_COLOR; ctx.stroke();
  ellipsePath(-width * 0.52, -height * 0.5, 6, 8); fillAndStroke(INK_COLOR, 2);
  ellipsePath(0, 0, width * 0.42, height * 0.32); fillAndStroke('#fff');
  ctx.fillStyle = INK_COLOR;
  ellipsePath(-width * 0.15, -height * 0.08, width * 0.11, height * 0.12); ctx.fill();
  ellipsePath(width * 0.12, height * 0.1, width * 0.08, height * 0.08); ctx.fill();
  ellipsePath(-width * 0.28, height * 0.12, width * 0.05, height * 0.06); ctx.fill();
  ellipsePath(width * 0.2, -height * 0.15, width * 0.05, height * 0.05); ctx.fill();
  // head
  ctx.beginPath(); ctx.moveTo(width * 0.34, -height * 0.38); ctx.lineTo(width * 0.3, -height * 0.55); ctx.lineTo(width * 0.4, -height * 0.42); fillAndStroke('#ffe8b0', 3);
  ctx.beginPath(); ctx.moveTo(width * 0.52, -height * 0.4); ctx.lineTo(width * 0.6, -height * 0.56); ctx.lineTo(width * 0.58, -height * 0.38); fillAndStroke('#ffe8b0', 3);
  ellipsePath(width * 0.45, -height * 0.2, height * 0.25, height * 0.24); fillAndStroke('#fff');
  ellipsePath(width * 0.5, -height * 0.03, height * 0.2, height * 0.12); fillAndStroke('#ff9eb5', 3);
  ctx.fillStyle = INK_COLOR; ellipsePath(width * 0.45, -height * 0.03, 3, 4); ctx.fill(); ellipsePath(width * 0.56, -height * 0.03, 3, 4); ctx.fill();
  ellipsePath(width * 0.39, -height * 0.26, 8, 10); fillAndStroke('#fff', 3); ellipsePath(width * 0.52, -height * 0.26, 8, 10); fillAndStroke('#fff', 3);
  ctx.fillStyle = INK_COLOR; ellipsePath(width * 0.39, -height * 0.29, 2.5, 2.5); ctx.fill(); ellipsePath(width * 0.52, -height * 0.29, 2.5, 2.5); ctx.fill();
}
function drawSafe(width, height) {
  roundedRectPath(-width / 2, -height / 2, width, height, 10); fillAndStroke('#7d8796');
  roundedRectPath(-width / 2 + 9, -height / 2 + 9, width - 18, height - 18, 6); fillAndStroke('#9aa4b3', 3);
  ellipsePath(0, -4, width * 0.2, width * 0.2); fillAndStroke('#d9dee6', 3);
  ctx.save(); ctx.rotate(state.elapsedTime * 2);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -width * 0.15); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  ellipsePath(0, -4, 4, 4); ctx.fillStyle = INK_COLOR; ctx.fill();
  roundedRectPath(-width * 0.18, height * 0.22, width * 0.36, 7, 3); fillAndStroke('#ffd23f', 3);
  ctx.fillStyle = INK_COLOR; ctx.fillRect(-width / 2 + 2, -height * 0.3, 5, 10); ctx.fillRect(-width / 2 + 2, height * 0.15, 5, 10);
}
function drawDuck(width, height) {
  ellipsePath(-2, 6, width * 0.45, height * 0.32); fillAndStroke('#ffd23f');
  ellipsePath(-6, 6, width * 0.2, height * 0.14); fillAndStroke('#ffc300', 3);
  ellipsePath(width * 0.2, -height * 0.2, width * 0.24, width * 0.24); fillAndStroke('#ffd23f');
  ctx.beginPath(); ctx.moveTo(width * 0.38, -height * 0.22); ctx.lineTo(width * 0.62, -height * 0.14); ctx.lineTo(width * 0.38, -height * 0.06); ctx.closePath(); fillAndStroke('#ff8c42', 3);
  ellipsePath(width * 0.26, -height * 0.26, 3.5, 3.5); ctx.fillStyle = INK_COLOR; ctx.fill();
}
const DRAW_BY_TYPE = { anvil: drawAnvil, piano: drawPiano, cow: drawCow, safe: drawSafe, duck: drawDuck };

export function drawShadow(object) {
  const fallProgress = clamp((object.y - object.startY) / (GROUND_Y - object.height / 2 - object.startY), 0, 1);
  const isDangerous = !OBJECT_TYPES[object.type].isBonus;
  ctx.globalAlpha = 0.12 + 0.4 * fallProgress;
  ellipsePath(object.x, GROUND_Y + 4, object.width * (0.25 + 0.4 * fallProgress), 6 + 6 * fallProgress);
  ctx.fillStyle = isDangerous && fallProgress > 0.55 && Math.floor(state.elapsedTime * 10) % 2 ? '#7a1020' : '#000';
  ctx.fill();
  ctx.globalAlpha = 1;
}
export function drawObject(object) {
  ctx.save();
  let opacity = 1, scaleY = 1, scaleX = 1;
  if (object.landedTime > 0) {
    opacity = clamp((1.3 - object.landedTime) / 0.4, 0, 1);
    if (object.landedTime < 0.15 && !OBJECT_TYPES[object.type].isBonus) { const squashAmount = Math.sin(object.landedTime / 0.15 * Math.PI) * 0.18; scaleY = 1 - squashAmount; scaleX = 1 + squashAmount; }
  }
  ctx.globalAlpha = opacity;
  ctx.translate(object.x, object.y + object.height / 2);
  ctx.scale(scaleX, scaleY);
  ctx.translate(0, -object.height / 2);
  ctx.rotate(object.rotation);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  DRAW_BY_TYPE[object.type](object.width, object.height);
  ctx.restore();
  // speed lines
  if (!object.landedTime && object.velocityY > 350 && object.y > -object.height) {
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 3;
    for (let i = -1; i <= 1; i++) {
      const x = object.x + i * object.width * 0.3;
      ctx.beginPath(); ctx.moveTo(x, object.y - object.height / 2 - 12); ctx.lineTo(x, object.y - object.height / 2 - 12 - object.velocityY * 0.06); ctx.stroke();
    }
  }
}
export function drawWarning(object) {
  if (object.y + object.height / 2 > 0 || OBJECT_TYPES[object.type].isBonus) return;
  if (Math.floor(state.elapsedTime * 8) % 2) return;
  ctx.save(); ctx.translate(object.x, 16);
  ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.lineTo(0, 24); ctx.closePath(); fillAndStroke('#ff4d6d', 3);
  ctx.fillStyle = '#fff'; ctx.font = `20px ${COMIC_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('!', 0, 9);
  ctx.restore();
}
