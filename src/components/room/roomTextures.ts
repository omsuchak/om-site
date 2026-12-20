import * as THREE from "three";

/**
 * Rich oiled walnut / smoked oak woodgrain diffuse + subtle bump texture.
 */
export function createOiledWalnutTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = 1024;
  b.height = 512;
  const bctx = b.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 1024, 512);
  grad.addColorStop(0, "#6e4b30");
  grad.addColorStop(0.5, "#604028");
  grad.addColorStop(1, "#523520");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 1024, 512);

  for (let i = 0; i < 320; i++) {
    const y = (i / 320) * 512;
    const dark = i % 3 !== 0;
    const alpha = 0.05 + (i % 7) * 0.015;
    ctx.strokeStyle = dark
      ? `rgba(28, 16, 8, ${alpha})`
      : `rgba(176, 126, 82, ${alpha * 0.7})`;
    ctx.lineWidth = 0.8 + (i % 4) * 0.55;

    bctx.strokeStyle = dark ? "rgba(40,40,40,0.35)" : "rgba(215,215,215,0.25)";
    bctx.lineWidth = ctx.lineWidth;

    ctx.beginPath();
    bctx.beginPath();
    ctx.moveTo(0, y);
    bctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 64) {
      const wave = Math.sin(x * 0.006 + i * 0.42) * 3.2;
      ctx.lineTo(x, y + wave);
      bctx.lineTo(x, y + wave);
    }
    ctx.stroke();
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Smoky architectural limewash plaster wall texture (warm charcoal-taupe mineral wash).
 */
export function createLimewashWallTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 512;
  const bctx = b.getContext("2d")!;

  const base = ctx.createLinearGradient(0, 0, 0, 1024);
  base.addColorStop(0, "#2c2927");
  base.addColorStop(0.55, "#383431");
  base.addColorStop(1, "#262322");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 1024);

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 512, 512);

  // Soft hand-troweled limewash clouds
  let s = 4242;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < 160; i++) {
    const x = rand() * 1024;
    const y = rand() * 1024;
    const r = 60 + rand() * 190;
    const light = rand() > 0.45;
    const g = ctx.createRadialGradient(x, y, 5, x, y, r);
    g.addColorStop(
      0,
      light ? "rgba(110, 102, 94, 0.08)" : "rgba(18, 16, 15, 0.09)"
    );
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    bctx.fillStyle = light ? "rgba(180,180,180,0.06)" : "rgba(75,75,75,0.06)";
    bctx.beginPath();
    bctx.arc(x * 0.5, y * 0.5, r * 0.35, 0, Math.PI * 2);
    bctx.fill();
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Fine pebbled charcoal leather texture with subtle perimeter stitching for desk mat.
 */
export function createLeatherMatTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 256;
  const bctx = b.getContext("2d")!;

  ctx.fillStyle = "#1c1f24";
  ctx.fillRect(0, 0, 1024, 512);
  bctx.fillStyle = "#7c7c7c";
  bctx.fillRect(0, 0, 512, 256);

  // Subtle leather pebble grain
  let s = 9001;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < 4000; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const v = 105 + Math.floor(rand() * 48);
    bctx.fillStyle = `rgb(${v},${v},${v})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Fine perimeter saddle stitch
  ctx.strokeStyle = "rgba(218, 186, 134, 0.24)";
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.strokeRect(18, 18, 988, 476);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Framed architectural / editorial placeholder photograph on the shelf.
 * Easily swappable to any user photo at /public/images/frame.jpg.
 */
export function createFramedPhotoTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d")!;

  // Matte archival cream passe-partout border
  ctx.fillStyle = "#ede7db";
  ctx.fillRect(0, 0, 512, 640);

  // Inner moody B&W / warm sepia film photograph (Tokyo/London night street silhouette)
  const px = 56;
  const py = 64;
  const pw = 400;
  const ph = 512;
  const sky = ctx.createLinearGradient(px, py, px, py + ph);
  sky.addColorStop(0, "#171c26");
  sky.addColorStop(0.55, "#2f333d");
  sky.addColorStop(0.8, "#7e5e46");
  sky.addColorStop(1, "#1e1b18");
  ctx.fillStyle = sky;
  ctx.fillRect(px, py, pw, ph);

  // Warm sun/moon reflection over calm horizon
  const orb = ctx.createRadialGradient(256, 360, 8, 256, 360, 120);
  orb.addColorStop(0, "rgba(255, 224, 172, 0.92)");
  orb.addColorStop(0.35, "rgba(235, 166, 98, 0.35)");
  orb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = orb;
  ctx.fillRect(px, py, pw, ph);

  // Minimalist tree / architecture foreground silhouette
  ctx.fillStyle = "#141312";
  ctx.fillRect(px, 435, pw, 141);
  ctx.fillStyle = "rgba(255, 212, 152, 0.28)";
  for (let i = 0; i < 14; i++) {
    ctx.fillRect(216 + (i % 3) * 18 - i * 2, 444 + i * 8, 80 - i * 3, 2);
  }

  // Inner mat shadow line
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(px, py, pw, ph);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Crisp Philadelphia Eagles style silver/white wing emblem on midnight green.
 */
export function createEaglesEmblemTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;

  ctx.clearRect(0, 0, 256, 256);

  // Stylized bold silver-white eagle wing mark
  ctx.fillStyle = "#f4f7f8";
  ctx.strokeStyle = "#101820";
  ctx.lineWidth = 6;
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(42, 154);
  ctx.quadraticCurveTo(96, 78, 214, 72);
  ctx.lineTo(176, 108);
  ctx.lineTo(204, 116);
  ctx.lineTo(156, 144);
  ctx.lineTo(182, 154);
  ctx.quadraticCurveTo(118, 178, 42, 154);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Midnight-green inner feather accent
  ctx.fillStyle = "#004c54";
  ctx.beginPath();
  ctx.moveTo(76, 144);
  ctx.quadraticCurveTo(122, 104, 184, 96);
  ctx.lineTo(148, 132);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Ultra-crisp high-resolution MacBook display texture with moody twilight
 * wallpaper, "Om Suchak's Desk", and clickable Play welcome pill.
 */
export function createMacScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = 960;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 1536, 960);
  bg.addColorStop(0, "#0b191d");
  bg.addColorStop(0.5, "#11262c");
  bg.addColorStop(1, "#18202b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1536, 960);

  const glow1 = ctx.createRadialGradient(1120, 250, 20, 1120, 250, 560);
  glow1.addColorStop(0, "rgba(255, 186, 104, 0.28)");
  glow1.addColorStop(0.5, "rgba(220, 120, 68, 0.1)");
  glow1.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1536, 960);

  const glow2 = ctx.createRadialGradient(340, 720, 20, 340, 720, 520);
  glow2.addColorStop(0, "rgba(52, 168, 132, 0.18)");
  glow2.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, 1536, 960);

  ctx.fillStyle = "rgba(8, 14, 18, 0.52)";
  ctx.fillRect(0, 0, 1536, 44);
  ctx.fillStyle = "rgba(245, 248, 250, 0.85)";
  ctx.font = "600 18px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("●   Om's MacBook", 28, 28);
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(245, 248, 250, 0.72)";
  ctx.font = "500 17px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("omsuchak.com   ·   11:42 PM", 1508, 28);

  ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(188, 230, 1160, 430, 38);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 112px Georgia, 'Times New Roman', serif";
  ctx.fillText("Om Suchak's Desk", 768, 408);

  ctx.fillStyle = "#e07a22";
  ctx.beginPath();
  ctx.roundRect(578, 478, 380, 102, 51);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 235, 200, 0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();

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

  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(548, 868, 440, 58, 22);
  ctx.fill();
  ctx.stroke();

  const dockColors = ["#44a882", "#d97a4a", "#5c94d4", "#e8bc4a", "#b582d8", "#de6474"];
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

  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let x = 0; x < 1024; x += 6) {
    ctx.fillRect(x, 0, 2, 256);
  }
  ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
  for (let y = 0; y < 256; y += 6) {
    ctx.fillRect(0, y, 1024, 2);
  }

  ctx.fillStyle = accentHex;
  ctx.fillRect(58, 0, 10, 256);
  ctx.fillRect(78, 0, 4, 256);
  ctx.fillRect(956, 0, 10, 256);
  ctx.fillRect(942, 0, 4, 256);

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

  ctx.fillStyle = "#ede3cf";
  ctx.fillRect(0, 0, 512, 256);

  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? "rgba(120, 102, 78, 0.25)" : "rgba(255, 255, 255, 0.22)";
    ctx.fillRect(0, y, 512, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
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
