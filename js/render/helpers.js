// Formas básicas de dibujo
import { INK_COLOR } from '../config.js';
import { ctx } from '../dom.js';

export function roundedRectPath(x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}
export function fillAndStroke(fillColor, lineWidth = 4) { ctx.fillStyle = fillColor; ctx.fill(); ctx.lineWidth = lineWidth; ctx.strokeStyle = INK_COLOR; ctx.stroke(); }
export function ellipsePath(x, y, radiusX, radiusY) { ctx.beginPath(); ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2); }
export function starPath(outerRadius) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / 5, pointRadius = i % 2 ? outerRadius * 0.45 : outerRadius;
    ctx.lineTo(Math.cos(angle) * pointRadius, Math.sin(angle) * pointRadius);
  }
  ctx.closePath();
}
export function burstPath(radiusX, radiusY, spikeCount) {
  ctx.beginPath();
  for (let i = 0; i < spikeCount * 2; i++) {
    const angle = i / (spikeCount * 2) * Math.PI * 2, radiusFactor = i % 2 ? 0.72 : 1;
    ctx.lineTo(Math.cos(angle) * radiusX * radiusFactor, Math.sin(angle) * radiusY * radiusFactor);
  }
  ctx.closePath();
}
