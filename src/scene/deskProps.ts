import type { PaletteColors } from '../characters/types';
import type { AmbientId, DeskBuddyId } from '../shared/types';

/** Anchor of the desk buddy: behind the left side of the desk. */
const BUDDY_ANCHOR = { x: 56, y: 250 };
/** Anchor of the mug: on the desk, in the gap to the right of the keyboard. */
const MUG_ANCHOR = { x: 370, y: 270 };

const SCENE_WIDTH = 420;
const AMBIENT_HEIGHT = 300;

/** Draws the object that sits behind the left side of the desk. */
export function drawDeskBuddy(
  ctx: CanvasRenderingContext2D,
  id: DeskBuddyId,
  time: number,
  palette: PaletteColors,
): void {
  if (id === 'none') return;

  ctx.save();
  ctx.translate(BUDDY_ANCHOR.x, BUDDY_ANCHOR.y);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = 3;
  switch (id) {
    case 'plant':
      drawPlant(ctx, time);
      break;
    case 'books':
      drawBooks(ctx);
      break;
    case 'moonLamp':
      drawMoonLamp(ctx, time);
      break;
    case 'snowGlobe':
      drawSnowGlobe(ctx, time);
      break;
  }
  ctx.restore();
}

function drawPlant(ctx: CanvasRenderingContext2D, time: number): void {
  const sway = Math.sin(time * 1.1) * 0.04;
  const leaves: Array<[angle: number, length: number, color: string]> = [
    [-0.95, 44, '#6fa86a'],
    [0.9, 42, '#6fa86a'],
    [-0.45, 60, '#86bf7c'],
    [0.42, 56, '#86bf7c'],
    [0, 68, '#a3d494'],
  ];

  for (const [angle, length, color] of leaves) {
    ctx.save();
    ctx.translate(0, -16);
    ctx.rotate(angle + sway * (length / 44));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-15, -length * 0.4, -11, -length * 0.8, 0, -length);
    ctx.bezierCurveTo(11, -length * 0.8, 15, -length * 0.4, 0, 0);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(0, -length * 0.72);
    ctx.stroke();
    ctx.restore();
  }

  // Terracotta pot
  ctx.fillStyle = '#d98f68';
  ctx.beginPath();
  ctx.moveTo(-19, -12);
  ctx.lineTo(-14, 22);
  ctx.lineTo(14, 22);
  ctx.lineTo(19, -12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e8a680';
  ctx.beginPath();
  ctx.rect(-23, -20, 46, 11);
  ctx.fill();
  ctx.stroke();
}

function drawBooks(ctx: CanvasRenderingContext2D): void {
  const books: Array<[x: number, y: number, width: number, color: string]> = [
    [-24, 6, 54, '#8c5a44'],
    [-21, -11, 47, '#d9a441'],
    [-25, -28, 50, '#7c8f5a'],
  ];
  for (const [x, y, width, color] of books) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.rect(x, y, width, 17);
    ctx.fill();
    ctx.stroke();
    // Page block, leaving a colored spine on the left
    ctx.fillStyle = '#fbf3e0';
    ctx.fillRect(x + 13, y + 4.5, width - 14.5, 8);
  }

  // Small pumpkin resting on top
  ctx.fillStyle = '#e88b3c';
  for (const [dx, rx] of [
    [-10, 10],
    [10, 10],
    [0, 10],
  ]) {
    ctx.beginPath();
    ctx.ellipse(dx, -42, rx, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.strokeStyle = '#6d7f45';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, -55);
  ctx.quadraticCurveTo(1, -62, 6, -64);
  ctx.stroke();
}

function drawMoonLamp(ctx: CanvasRenderingContext2D, time: number): void {
  const pulse = 0.5 + Math.sin(time * 1.4) * 0.12;
  const glow = ctx.createRadialGradient(0, -36, 14, 0, -36, 46);
  glow.addColorStop(0, `rgba(255, 226, 138, ${pulse})`);
  glow.addColorStop(1, 'rgba(255, 226, 138, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -36, 46, 0, Math.PI * 2);
  ctx.fill();

  // Stand
  ctx.fillStyle = '#a9794f';
  ctx.beginPath();
  ctx.moveTo(-15, -10);
  ctx.lineTo(-20, 20);
  ctx.lineTo(20, 20);
  ctx.lineTo(15, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Full moon
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(0, -36, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f3d27c';
  for (const [x, y, r] of [
    [-10, -46, 5.5],
    [9, -38, 4],
    [-5, -26, 3.6],
    [13, -23, 2.6],
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSnowGlobe(ctx: CanvasRenderingContext2D, time: number): void {
  const cy = -24;
  const radius = 30;

  ctx.fillStyle = '#d8f1f5';
  ctx.beginPath();
  ctx.arc(0, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Snowy ground and a little pine tree
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0, cy + 27, 34, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4f9d86';
  ctx.lineWidth = 2;
  for (const [top, half] of [
    [-6, 14],
    [-14, 11],
    [-21, 8],
  ]) {
    ctx.beginPath();
    ctx.moveTo(0, cy + top - 2);
    ctx.lineTo(half, cy + top + 16);
    ctx.lineTo(-half, cy + top + 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 9; i++) {
    const y = (seed(i, 3) * 60 + time * (5 + seed(i, 4) * 5)) % 60;
    const x = (seed(i, 5) - 0.5) * 50 + Math.sin(time + i) * 2;
    ctx.beginPath();
    ctx.arc(x, cy - 30 + y, 1.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Glass highlight
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.beginPath();
  ctx.arc(0, cy, radius - 7, Math.PI * 1.08, Math.PI * 1.38);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#c96a6a';
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.lineTo(-27, 20);
  ctx.lineTo(27, 20);
  ctx.lineTo(22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

/** Draws a steaming mug on the desk, tinted with the active palette. */
export function drawMug(
  ctx: CanvasRenderingContext2D,
  time: number,
  palette: PaletteColors,
): void {
  ctx.save();
  ctx.translate(MUG_ANCHOR.x, MUG_ANCHOR.y);
  ctx.strokeStyle = palette.outline;
  ctx.lineWidth = 2.6;

  // Handle
  ctx.beginPath();
  ctx.ellipse(12, 1, 6, 6.5, 0, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  // Body
  ctx.fillStyle = palette.keyAccent;
  ctx.beginPath();
  ctx.moveTo(-12, -9);
  ctx.lineTo(-10, 10);
  ctx.quadraticCurveTo(0, 15, 10, 10);
  ctx.lineTo(12, -9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rim and drink
  ctx.fillStyle = palette.keyCap;
  ctx.beginPath();
  ctx.ellipse(0, -9, 12, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8a5a3c';
  ctx.beginPath();
  ctx.ellipse(0, -8.6, 8.4, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Steam
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  for (const [i, x] of [-4, 4].entries()) {
    const phase = time * 1.8 + i * 1.7;
    const bend = Math.sin(phase) * 3;
    ctx.globalAlpha = 0.6 + Math.sin(phase * 0.8) * 0.2;
    ctx.beginPath();
    ctx.moveTo(x, -15);
    ctx.bezierCurveTo(x + bend, -20, x - bend, -25, x + bend * 0.5, -30);
    ctx.stroke();
  }
  ctx.restore();
}

/** Draws the particles that drift behind the character. */
export function drawAmbient(
  ctx: CanvasRenderingContext2D,
  id: AmbientId,
  time: number,
  palette: PaletteColors,
): void {
  switch (id) {
    case 'leaves':
      drawFallingLeaves(ctx, time, palette, ['#a3d494', '#86bf7c', '#c9e3a8']);
      break;
    case 'autumnLeaves':
      drawFallingLeaves(ctx, time, palette, ['#e88b3c', '#d9a441', '#c4573a']);
      break;
    case 'stars':
      drawStars(ctx, time, palette);
      break;
    case 'snow':
      drawSnow(ctx, time);
      break;
    case 'none':
      break;
  }
}

/** Stable pseudo-random value in 0..1, so particles need no stored state. */
function seed(index: number, salt: number): number {
  const n = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

/** Position of a falling particle that wraps around and fades at both ends. */
function fall(index: number, time: number, speed: number, drift: number) {
  const progress =
    (seed(index, 1) + (time * speed * (0.7 + seed(index, 2) * 0.6)) / AMBIENT_HEIGHT) % 1;
  return {
    x: 14 + seed(index, 3) * (SCENE_WIDTH - 28) + Math.sin(time * 1.2 + index * 2) * drift,
    y: 6 + progress * AMBIENT_HEIGHT,
    alpha: Math.min(1, progress * 8, (1 - progress) * 8),
  };
}

function drawFallingLeaves(
  ctx: CanvasRenderingContext2D,
  time: number,
  palette: PaletteColors,
  colors: string[],
): void {
  for (let i = 0; i < 14; i++) {
    const p = fall(i, time, 26, 10);
    const size = 6 + seed(i, 4) * 3;
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(seed(i, 5) * Math.PI * 2 + Math.sin(time * 1.5 + i) * 0.7);
    ctx.fillStyle = colors[i % colors.length];
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.9, 0, 0, size);
    ctx.quadraticCurveTo(-size * 0.9, 0, 0, -size);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.4);
    ctx.lineTo(0, size * 1.45);
    ctx.stroke();
    ctx.restore();
  }
}

function drawStars(ctx: CanvasRenderingContext2D, time: number, palette: PaletteColors): void {
  const count = 16;
  for (let i = 0; i < count; i++) {
    // One star per column keeps them evenly spread
    const x = 16 + ((i + 0.2 + seed(i, 6) * 0.6) / count) * (SCENE_WIDTH - 32);
    const y = 12 + seed(i, 7) * 200;
    const twinkle = 0.5 + 0.5 * Math.sin(time * (1.2 + seed(i, 8)) + i * 1.9);
    const r = (4.5 + seed(i, 9) * 4) * (0.7 + twinkle * 0.3);
    ctx.save();
    ctx.globalAlpha = 0.45 + twinkle * 0.55;
    ctx.translate(x, y);
    ctx.fillStyle = '#ffe28a';
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const radius = k % 2 === 0 ? r : r * 0.4;
      const a = (k * Math.PI) / 4;
      ctx.lineTo(Math.sin(a) * radius, -Math.cos(a) * radius);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawSnow(ctx: CanvasRenderingContext2D, time: number): void {
  // The blue edge keeps the flakes visible over light wallpapers
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#9cc7da';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 26; i++) {
    const p = fall(i, time, 20, 7);
    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2 + seed(i, 4) * 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
