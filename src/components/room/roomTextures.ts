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
 * Archival letterpress framed poem texture ("Nightclub" by Billy Collins) on the shelf.
 */
export function createFramedPoemTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d")!;

  // Warm archival cotton rag paper
  ctx.fillStyle = "#f4eee2";
  ctx.fillRect(0, 0, 512, 640);

  // Subtle double-rule matte border
  ctx.strokeStyle = "rgba(85, 68, 48, 0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 40, 440, 560);
  ctx.strokeStyle = "rgba(85, 68, 48, 0.1)";
  ctx.lineWidth = 1;
  ctx.strokeRect(46, 50, 420, 540);

  // Crisp letterpress title
  ctx.textAlign = "center";
  ctx.fillStyle = "#1d1916";
  ctx.font = "600 42px Georgia, 'Times New Roman', serif";
  ctx.fillText("Favorite", 256, 152);
  ctx.fillText("Media", 256, 202);

  // Thin brass divider line
  ctx.fillStyle = "#b88e46";
  ctx.fillRect(196, 232, 120, 2);

  // Editorial category list
  ctx.fillStyle = "rgba(35, 30, 26, 0.82)";
  ctx.font = "italic 26px Georgia, 'Times New Roman', serif";
  const categories = ["Poems", "Books", "Essays", "Movies"];
  categories.forEach((cat, i) => {
    ctx.fillText(cat, 256, 302 + i * 54);
  });

  // Subtle footer flourish
  ctx.fillStyle = "rgba(110, 86, 62, 0.65)";
  ctx.font = "500 13px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("OMSUCHAK.COM/LISTS", 256, 558);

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
  ctx.fillText("Om Suchak's Desk", 768, 385);

  // Big, clean, unmistakable glowing circular Play button (no tiny text)
  const btnX = 768;
  const btnY = 548;
  const btnR = 76;

  // Soft outer glow halo
  const halo = ctx.createRadialGradient(btnX, btnY, btnR * 0.6, btnX, btnY, btnR * 1.65);
  halo.addColorStop(0, "rgba(232, 126, 36, 0.42)");
  halo.addColorStop(1, "rgba(232, 126, 36, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(btnX, btnY, btnR * 1.65, 0, Math.PI * 2);
  ctx.fill();

  // Tactile circular button fill
  ctx.fillStyle = "#e07a22";
  ctx.beginPath();
  ctx.arc(btnX, btnY, btnR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 240, 210, 0.55)";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Bold centered Play triangle
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(btnX - 20, btnY - 32);
  ctx.lineTo(btnX - 20, btnY + 32);
  ctx.lineTo(btnX + 34, btnY);
  ctx.closePath();
  ctx.fill();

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
  canvas.width = 256;
  canvas.height = 2048;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let x = 0; x < canvas.width; x += 5) {
    ctx.fillRect(x, 0, 1.5, canvas.height);
  }
  ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
  for (let y = 0; y < canvas.height; y += 7) {
    ctx.fillRect(0, y, canvas.width, 1.5);
  }

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 84, canvas.width, 8);
  ctx.fillRect(0, 106, canvas.width, 3);
  ctx.fillRect(0, canvas.height - 92, canvas.width, 8);
  ctx.fillRect(0, canvas.height - 109, canvas.width, 3);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = accentHex;
  ctx.font = "700 160px Georgia, 'Times New Roman', serif";
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(label, 0, 0, canvas.height - 320);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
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
 * Soft atmospheric twilight city view for the small recessed side window.
 */
export function createSmallWindowCityTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 768;
  const ctx = c.getContext("2d")!;

  // Deep blue-hour twilight gradient
  const sky = ctx.createLinearGradient(0, 0, 0, 768);
  sky.addColorStop(0.0, "#0b1426");
  sky.addColorStop(0.45, "#162642");
  sky.addColorStop(0.76, "#2a3e5e");
  sky.addColorStop(0.92, "#615868");
  sky.addColorStop(1.0, "#997362");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 768);

  let s = 2026;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  // Faint twilight stars
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(240, 246, 255, ${0.2 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.arc(rand() * 512, rand() * 340, 0.7 + rand() * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Two delicate distant skyline silhouette layers
  const drawLayer = (baseY: number, minH: number, maxH: number, col: string, dot: number) => {
    let x = -10;
    while (x < 522) {
      const w = 18 + rand() * 36;
      const h = minH + rand() * (maxH - minH);
      const y = baseY - h;
      ctx.fillStyle = col;
      ctx.fillRect(x, y, w, h + 220);

      const cols = Math.max(2, Math.floor(w / (dot * 3)));
      const rows = Math.max(3, Math.floor(h / (dot * 3.5)));
      for (let r = 1; r < rows; r++) {
        for (let cc = 0; cc < cols; cc++) {
          if (rand() < 0.24) {
            ctx.fillStyle =
              rand() > 0.25
                ? `rgba(255, 220, 155, ${0.4 + rand() * 0.5})`
                : `rgba(180, 220, 255, ${0.3 + rand() * 0.4})`;
            ctx.fillRect(x + 3 + cc * ((w - 6) / cols), y + 6 + r * ((h - 10) / rows), dot, dot);
          }
        }
      }
      x += w + 2 + rand() * 6;
    }
  };

  drawLayer(660, 80, 210, "#1c2a42", 2);
  drawLayer(705, 50, 150, "#111b2e", 2.4);

  // Soft warm horizon glow
  const mist = ctx.createLinearGradient(0, 620, 0, 768);
  mist.addColorStop(0, "rgba(255, 195, 130, 0)");
  mist.addColorStop(1, "rgba(255, 178, 115, 0.26)");
  ctx.fillStyle = mist;
  ctx.fillRect(0, 620, 512, 148);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createPenBarrelLogoTexture(symbol: "x" | "in"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 2048;
  const ctx = canvas.getContext("2d")!;

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 2);
  if (symbol === "in") {
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 760px Arial, sans-serif";
    ctx.save();
    ctx.scale(0.58, 1.45);
    ctx.fillText("in", 0, 0);
    ctx.restore();
  } else {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 128;
    ctx.lineCap = "butt";
    ctx.lineJoin = "miter";
    ctx.beginPath();
    ctx.moveTo(-205, -480);
    ctx.lineTo(205, 480);
    ctx.moveTo(205, -480);
    ctx.lineTo(-205, 480);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function createStickyNoteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f6d653";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 248, 196, 0.16)";
  for (let y = 0; y < canvas.height; y += 8) {
    ctx.fillRect(0, y, canvas.width, 1);
  }

  ctx.save();
  ctx.translate(245, 294);
  ctx.rotate(-0.08);
  ctx.globalAlpha = 0.38;
  ctx.fillStyle = "#806b35";
  ctx.font = 'italic 104px "Comic Sans MS", "Segoe Print", cursive';
  ctx.fillText("notes", 0, 0);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "rgba(112, 93, 48, 0.22)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(230, 390);
  ctx.bezierCurveTo(390, 365, 490, 408, 655, 382);
  ctx.moveTo(240, 458);
  ctx.bezierCurveTo(390, 438, 486, 470, 650, 446);
  ctx.moveTo(244, 526);
  ctx.bezierCurveTo(375, 508, 475, 548, 610, 520);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}
