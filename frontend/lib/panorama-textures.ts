import * as THREE from "three";

// Procedurally painted equirectangular textures so the 360 room tour works
// without any external photo licensing. Swap getRoomPanorama() for a loader
// that reads a real equirectangular JPG (e.g. a CC0 Poly Haven interior HDRI
// converted to JPG) to use authentic photography instead.

type Theme = "living" | "bedroom" | "kitchen" | "bath";

const PALETTES: Record<Theme, { wall: string; floor: string; ceiling: string; accent: string; accent2: string }> = {
  living: { wall: "#e7ddcd", floor: "#8a5a3b", ceiling: "#f6f1e7", accent: "#b08968", accent2: "#3f6259" },
  kitchen: { wall: "#eef0ee", floor: "#c9b79c", ceiling: "#ffffff", accent: "#2f3b3a", accent2: "#c7a35a" },
  bedroom: { wall: "#dde3e8", floor: "#6b4f3b", ceiling: "#f2f4f6", accent: "#8891a3", accent2: "#c9ab86" },
  bath: { wall: "#e7eef0", floor: "#c7cfd1", ceiling: "#ffffff", accent: "#7fa8a3", accent2: "#d8c9a3" },
};

const cache = new Map<string, THREE.Texture>();

function drawWindow(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, "#bfe3f0");
  grad.addColorStop(1, "#eaf7ff");
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}

function paintRoom(ctx: CanvasRenderingContext2D, width: number, height: number, theme: Theme) {
  const p = PALETTES[theme];
  const wallTop = height * 0.33;
  const floorTop = height * 0.68;

  ctx.fillStyle = p.ceiling;
  ctx.fillRect(0, 0, width, wallTop);
  ctx.fillStyle = p.wall;
  ctx.fillRect(0, wallTop, width, floorTop - wallTop);
  ctx.fillStyle = p.floor;
  ctx.fillRect(0, floorTop, width, height - floorTop);

  // subtle floor plank lines
  ctx.strokeStyle = "rgba(0,0,0,0.08)";
  ctx.lineWidth = 2;
  for (let x = 0; x < width; x += width / 24) {
    ctx.beginPath();
    ctx.moveTo(x, floorTop);
    ctx.lineTo(x + (width * 0.02), height);
    ctx.stroke();
  }

  // windows spaced around the wrap, simulating a corner unit with a view
  const windowW = width * 0.09;
  const windowH = (floorTop - wallTop) * 0.55;
  for (let i = 0; i < 6; i++) {
    const wx = (width / 6) * i + width * 0.03;
    drawWindow(ctx, wx, wallTop + (floorTop - wallTop - windowH) / 2, windowW, windowH);
  }

  if (theme === "living") {
    // sofa
    ctx.fillStyle = p.accent2;
    drawRoundedRect(ctx, width * 0.38, floorTop - 10, width * 0.16, height * 0.09, 18);
    // kitchen island
    ctx.fillStyle = p.accent;
    drawRoundedRect(ctx, width * 0.7, floorTop - 10, width * 0.12, height * 0.07, 10);
  } else if (theme === "bedroom") {
    ctx.fillStyle = p.accent2;
    drawRoundedRect(ctx, width * 0.42, floorTop - 6, width * 0.2, height * 0.1, 16);
    ctx.fillStyle = p.accent;
    drawRoundedRect(ctx, width * 0.1, floorTop - 4, width * 0.08, height * 0.06, 8);
  } else if (theme === "kitchen") {
    ctx.fillStyle = p.accent2;
    drawRoundedRect(ctx, width * 0.3, floorTop - 8, width * 0.4, height * 0.06, 6);
    ctx.fillStyle = p.accent;
    for (let i = 0; i < 5; i++) {
      drawRoundedRect(ctx, width * 0.3 + i * (width * 0.08), floorTop - 50, width * 0.06, 42, 4);
    }
  } else if (theme === "bath") {
    ctx.fillStyle = "#ffffff";
    drawRoundedRect(ctx, width * 0.55, floorTop - 10, width * 0.14, height * 0.08, 20);
    ctx.fillStyle = p.accent;
    drawRoundedRect(ctx, width * 0.15, floorTop - 6, width * 0.1, height * 0.05, 8);
  }

  // soft ambient vignette for depth
  const vignette = ctx.createRadialGradient(width / 2, height / 2, height * 0.2, width / 2, height / 2, width * 0.6);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

export function getRoomPanorama(theme: Theme): THREE.Texture {
  const cached = cache.get(theme);
  if (cached) return cached;

  const width = 2048;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  paintRoom(ctx, width, height, theme);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.needsUpdate = true;
  cache.set(theme, texture);
  return texture;
}
