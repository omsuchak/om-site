import * as THREE from "three";

/**
 * Rich, clean dark walnut wood grain texture for the desk.
 */
export function createWalnutTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, "#2b1911");
  grad.addColorStop(0.5, "#331e14");
  grad.addColorStop(1, "#26160f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Clean horizontal walnut grain streaks
  for (let i = 0; i < 180; i++) {
    const y = Math.random() * h;
    const thickness = 1 + Math.random() * 4;
    const alpha = 0.04 + Math.random() * 0.07;
    ctx.strokeStyle = i % 2 === 0 ? `rgba(14, 7, 4, ${alpha})` : `rgba(88, 52, 32, ${alpha})`;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      w * 0.33,
      y + (Math.random() - 0.5) * 14,
      w * 0.66,
      y + (Math.random() - 0.5) * 14,
      w,
      y + (Math.random() - 0.5) * 8
    );
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Crisp high-res MacBook screen displaying "Welcome to Om's room"
 * in a warm Naked & Famous minimalist dark-mode aesthetic.
 */
export function createMacScreenTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Deep espresso-amber dark wallpaper
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.15, 20, w * 0.5, h * 0.5, w * 0.68);
  bg.addColorStop(0, "#3b1c0c");
  bg.addColorStop(0.55, "#190c07");
  bg.addColorStop(1, "#0b0605");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top macOS-style menu bar
  ctx.fillStyle = "rgba(255, 232, 198, 0.06)";
  ctx.fillRect(0, 0, w, 34);

  // Tiny glowing amber dot on top-left
  ctx.fillStyle = "#ffaa3d";
  ctx.beginPath();
  ctx.arc(28, 17, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 238, 214, 0.6)";
  ctx.font = "500 14px ui-monospace, SFMono-Regular, monospace";
  ctx.textAlign = "right";
  ctx.fillText("omsuchak.com", w - 24, 22);

  // Subtle circular Naked & Famous ceiling-halo motif behind text
  const halo = ctx.createRadialGradient(w * 0.5, h * 0.48, 10, w * 0.5, h * 0.48, 190);
  halo.addColorStop(0, "rgba(255, 168, 68, 0.22)");
  halo.addColorStop(1, "rgba(255, 168, 68, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Clean welcome typography
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff5e4";
  ctx.font = "500 58px Georgia, 'Times New Roman', serif";
  ctx.fillText("Welcome to Om's room", w * 0.5, h * 0.48);

  // Subtle subtitle below
  ctx.fillStyle = "rgba(255, 210, 152, 0.68)";
  ctx.font = "400 19px system-ui, -apple-system, sans-serif";
  ctx.fillText("Click the objects on the desk to explore.", w * 0.5, h * 0.59);

  // Minimal bottom dock pill
  const dockW = 220;
  const dockH = 26;
  ctx.fillStyle = "rgba(255, 232, 198, 0.08)";
  ctx.beginPath();
  ctx.roundRect((w - dockW) / 2, h - 48, dockW, dockH, 13);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Crisp high-res book spine texture with readable serif/sans lettering.
 */
export function createBookSpineTexture(
  label: string,
  bgHex: string,
  textHex: string,
  accentHex: string
): THREE.CanvasTexture {
  const w = 1024;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, w, h);

  // Subtle cloth/linen texture lines
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  for (let y = 0; y < h; y += 6) {
    ctx.fillRect(0, y, w, 1);
  }

  // Gold/brass decorative spine bands near left & right edges
  ctx.fillStyle = accentHex;
  ctx.fillRect(72, 0, 10, h);
  ctx.fillRect(94, 0, 4, h);
  ctx.fillRect(w - 82, 0, 10, h);
  ctx.fillRect(w - 98, 0, 4, h);

  // Crisp centered title
  ctx.fillStyle = textHex;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 94px Georgia, 'Times New Roman', serif";
  ctx.fillText(label, w * 0.5, h * 0.53);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * High-res illuminated skyscraper facade texture for the distant city outside the window.
 */
export function createCityTowerTexture(seed: number): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#080c16";
  ctx.fillRect(0, 0, w, h);

  // Deterministic pseudo-random helper
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const cols = 6;
  const rows = 20;
  const padX = 12;
  const padY = 14;
  const cellW = (w - padX * 2) / cols;
  const cellH = (h - padY * 2) / rows;

  for (let r = 0; r < rows; r++) {
    const floorLitProb = 0.22 + rand() * 0.35;
    for (let c = 0; c < cols; c++) {
      if (rand() < floorLitProb) {
        const warm = rand() < 0.72;
        const alpha = 0.45 + rand() * 0.55;
        ctx.fillStyle = warm
          ? `rgba(255, 198, 118, ${alpha})`
          : `rgba(185, 214, 255, ${alpha * 0.7})`;
        ctx.fillRect(
          padX + c * cellW + 5,
          padY + r * cellH + 5,
          cellW - 10,
          cellH - 10
        );
      } else {
        ctx.fillStyle = "rgba(20, 30, 52, 0.45)";
        ctx.fillRect(
          padX + c * cellW + 5,
          padY + r * cellH + 5,
          cellW - 10,
          cellH - 10
        );
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Clean circular pen cap badge texture ("X" or "in").
 */
export function createPenBadgeTexture(
  symbol: string,
  bgHex: string,
  fgHex: string
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = fgHex;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 132px system-ui, -apple-system, sans-serif";
  ctx.fillText(symbol, size / 2, size / 2 + 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
