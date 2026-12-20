import * as THREE from "three";

/**
 * Clean satin honey-oak / light birch woodgrain texture (Muji / Perfect Days aesthetic).
 */
export function createOakDeskTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 1024, 512);
  grad.addColorStop(0, "#d2b086");
  grad.addColorStop(0.5, "#c8a376");
  grad.addColorStop(1, "#be9768");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle fine horizontal wood grain fibers
  for (let i = 0; i < 240; i++) {
    const y = (i / 240) * 512;
    const alpha = 0.03 + (i % 7) * 0.008;
    ctx.strokeStyle = i % 2 === 0 ? `rgba(120, 78, 38, ${alpha})` : `rgba(255, 238, 210, ${alpha * 0.7})`;
    ctx.lineWidth = 1 + (i % 3) * 0.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 64) {
      const wave = Math.sin(x * 0.007 + i * 0.35) * 2.5;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Ultra-crisp high-resolution MacBook display texture with minimalist twilight
 * wallpaper, macOS menu bar, dock, and "Welcome to Om's room."
 */
export function createMacScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = 960;
  const ctx = canvas.getContext("2d")!;

  // Smooth Nintendo / macOS twilight-emerald-to-warm-amber wallpaper
  const bg = ctx.createLinearGradient(0, 0, 1536, 960);
  bg.addColorStop(0, "#132930");
  bg.addColorStop(0.5, "#1d3b42");
  bg.addColorStop(1, "#2a3542");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1536, 960);

  // Soft painterly warm sunset/amber glow orb
  const glow1 = ctx.createRadialGradient(1100, 260, 20, 1100, 260, 560);
  glow1.addColorStop(0, "rgba(255, 198, 122, 0.32)");
  glow1.addColorStop(0.5, "rgba(229, 134, 88, 0.12)");
  glow1.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1536, 960);

  const glow2 = ctx.createRadialGradient(340, 720, 20, 340, 720, 520);
  glow2.addColorStop(0, "rgba(92, 196, 162, 0.22)");
  glow2.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, 1536, 960);

  // Translucent macOS menu bar
  ctx.fillStyle = "rgba(12, 20, 26, 0.45)";
  ctx.fillRect(0, 0, 1536, 44);
  ctx.fillStyle = "rgba(245, 248, 250, 0.85)";
  ctx.font = "600 18px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("●   Om's MacBook", 28, 28);
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(245, 248, 250, 0.72)";
  ctx.font = "500 17px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("omsuchak.com   ·   11:42 PM", 1508, 28);

  // Clean frosted welcome card in center — huge, crisp, instantly readable
  ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(188, 230, 1160, 430, 38);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 112px Georgia, 'Times New Roman', serif";
  ctx.fillText("Om Suchak's Desk", 768, 408);

  // Tactile glowing amber Play pill button right below the title
  ctx.fillStyle = "#e87e24";
  ctx.beginPath();
  ctx.roundRect(578, 478, 380, 102, 51);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 235, 200, 0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Crisp Play triangle icon
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(646, 506);
  ctx.lineTo(646, 552);
  ctx.lineTo(684, 529);
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = "left";
  ctx.font = "600 38px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Play welcome", 706, 542);

  // Clean macOS glass dock at bottom
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(548, 868, 440, 58, 22);
  ctx.fill();
  ctx.stroke();

  const dockColors = ["#5ec29b", "#e88556", "#6da9e4", "#f2c652", "#c58ee8", "#f06d7d"];
  dockColors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(574 + i * 68, 879, 36, 36, 10);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Editorial cloth-bound book spine texture with crisp typography and gold foil bands.
 */
export function createBookSpineTexture(
  label: string,
  bgHex: string,
  textHex: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 1024, 256);

  // Subtle cloth bookbinding weave
  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let x = 0; x < 1024; x += 6) {
    ctx.fillRect(x, 0, 2, 256);
  }
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  for (let y = 0; y < 256; y += 6) {
    ctx.fillRect(0, y, 1024, 2);
  }

  // Foil accent bands near head & tail of spine
  ctx.fillStyle = accentHex;
  ctx.fillRect(58, 0, 10, 256);
  ctx.fillRect(78, 0, 4, 256);
  ctx.fillRect(956, 0, 10, 256);
  ctx.fillRect(942, 0, 4, 256);

  // Crisp editorial title
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = textHex;
  ctx.font = "600 84px Georgia, 'Times New Roman', serif";
  ctx.fillText(label, 512, 132);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Fine horizontal paper page striations for the fore-edge of hardcover books.
 */
export function createPageBlockTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f2ead9";
  ctx.fillRect(0, 0, 512, 256);

  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? "rgba(135, 118, 92, 0.22)" : "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(0, y, 512, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Distant, painterly, atmospheric Tokyo/London twilight skyline panorama.
 * Soft indigo-to-peach twilight sky, delicate multi-layered distant silhouettes,
 * tiny pinpoint warm city lights, and gentle horizon mist.
 */
export function createSkylinePanoramaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Cinematic twilight sky gradient (Perfect Days blue-hour)
  const sky = ctx.createLinearGradient(0, 0, 0, 1024);
  sky.addColorStop(0.0, "#101b30");
  sky.addColorStop(0.38, "#1b2e4c");
  sky.addColorStop(0.68, "#2c4666");
  sky.addColorStop(0.86, "#4d5975");
  sky.addColorStop(0.96, "#8c7273");
  sky.addColorStop(1.0, "#a88373");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 2048, 1024);

  // Subtle pinpoint evening stars in upper sky
  let s = 1337;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < 110; i++) {
    const x = rand() * 2048;
    const y = rand() * 440;
    const r = 0.7 + rand() * 1.3;
    ctx.fillStyle = `rgba(245, 248, 255, ${0.18 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft distant haze band
  const mist = ctx.createLinearGradient(0, 620, 0, 1024);
  mist.addColorStop(0, "rgba(180, 195, 220, 0)");
  mist.addColorStop(0.7, "rgba(218, 178, 158, 0.16)");
  mist.addColorStop(1, "rgba(245, 198, 162, 0.28)");
  ctx.fillStyle = mist;
  ctx.fillRect(0, 620, 2048, 404);

  // Helper to paint a delicate distant skyline layer (far -> near)
  const drawLayer = (
    baseY: number,
    minH: number,
    maxH: number,
    minW: number,
    maxW: number,
    color: string,
    lightDensity: number,
    dotSize: number
  ) => {
    let x = -20;
    while (x < 2068) {
      const w = minW + rand() * (maxW - minW);
      const h = minH + rand() * (maxH - minH);
      const y = baseY - h;

      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h + 260);

      // Occasional slim spire / antenna
      if (rand() > 0.78) {
        ctx.fillRect(x + w * 0.46, y - 18 - rand() * 24, 2, 28);
        // Tiny red aviation beacon
        ctx.fillStyle = "rgba(255, 110, 95, 0.85)";
        ctx.beginPath();
        ctx.arc(x + w * 0.47, y - 18 - rand() * 14, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate tiny pinpoint windows
      const cols = Math.max(2, Math.floor(w / (dotSize * 3.1)));
      const rows = Math.max(3, Math.floor(h / (dotSize * 3.4)));
      for (let r = 1; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rand() < lightDensity) {
            const wx = x + 4 + c * ((w - 8) / cols);
            const wy = y + 8 + r * ((h - 14) / rows);
            const warm = rand() > 0.25;
            ctx.fillStyle = warm
              ? `rgba(255, 226, 170, ${0.35 + rand() * 0.55})`
              : `rgba(185, 224, 255, ${0.28 + rand() * 0.45})`;
            ctx.fillRect(wx, wy, dotSize, dotSize * 0.85);
          }
        }
      }

      x += w + 2 + rand() * 10;
    }
  };

  // Far misty background skyline (very low and soft)
  drawLayer(885, 70, 210, 26, 56, "#2c3d59", 0.14, 1.8);
  // Mid-distance skyline
  drawLayer(915, 55, 175, 24, 62, "#1f2d45", 0.22, 2.2);
  // Foreground distant skyline ridge
  drawLayer(955, 40, 125, 30, 74, "#152033", 0.28, 2.6);

  // Warm soft bokeh horizon shimmer along the base
  const shimmer = ctx.createLinearGradient(0, 880, 0, 1024);
  shimmer.addColorStop(0, "rgba(255, 198, 138, 0)");
  shimmer.addColorStop(1, "rgba(255, 186, 124, 0.22)");
  ctx.fillStyle = shimmer;
  ctx.fillRect(0, 880, 2048, 144);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Crisp icon badge texture for branded X and LinkedIn pens.
 */
export function createPenBadgeTexture(
  symbol: string,
  bgHex: string,
  fgHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bgHex;
  ctx.beginPath();
  ctx.arc(128, 128, 120, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = fgHex;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font =
    symbol === "in"
      ? "800 120px -apple-system, BlinkMacSystemFont, sans-serif"
      : "700 132px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(symbol, 128, 136);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
