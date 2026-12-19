import * as THREE from "three";

/**
 * Generates crisp, high-resolution procedural textures for a clean,
 * tactile architectural finish (Nintendo-clean meets 35mm stillness).
 */
export function createFacadeTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  // Warm charcoal-slate architectural plaster base
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, "#1d2433");
  grad.addColorStop(0.55, "#19202e");
  grad.addColorStop(1, "#141925");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle ashlar stone / architectural block seams
  ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
  ctx.lineWidth = 2;
  const rows = 16;
  const rowH = size / rows;
  for (let r = 0; r <= rows; r++) {
    const y = r * rowH;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();

    const cols = 4;
    const offset = (r % 2) * (size / (cols * 2));
    for (let c = 0; c <= cols; c++) {
      const x = (c * (size / cols) + offset) % size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + rowH);
      ctx.stroke();
    }
  }

  // Ultra-fine tactile plaster grain
  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 6;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPromenadeTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#181d29";
  ctx.fillRect(0, 0, size, size);

  // Clean wide Japanese/London granite promenade slabs
  const cols = 8;
  const rows = 4;
  const w = size / cols;
  const h = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const shade = 24 + ((r * 7 + c * 13) % 8);
      ctx.fillStyle = `rgb(${shade}, ${shade + 5}, ${shade + 14})`;
      ctx.fillRect(c * w + 3, r * h + 3, w - 6, h - 6);
    }
  }

  // Subtle fine stone speckle
  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 8;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMoonTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(
    size * 0.42,
    size * 0.4,
    size * 0.05,
    size * 0.5,
    size * 0.5,
    size * 0.5
  );
  grad.addColorStop(0, "#fffdf5");
  grad.addColorStop(0.7, "#f6eed8");
  grad.addColorStop(1, "#dfd3b7");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Soft poetic lunar maria
  const maria = [
    { x: 0.36, y: 0.4, r: 0.14, a: 0.08 },
    { x: 0.58, y: 0.36, r: 0.11, a: 0.07 },
    { x: 0.52, y: 0.56, r: 0.16, a: 0.06 },
    { x: 0.32, y: 0.62, r: 0.09, a: 0.05 },
    { x: 0.66, y: 0.54, r: 0.08, a: 0.06 },
  ];
  for (const m of maria) {
    const g = ctx.createRadialGradient(
      m.x * size,
      m.y * size,
      0,
      m.x * size,
      m.y * size,
      m.r * size
    );
    g.addColorStop(0, `rgba(115, 118, 130, ${m.a})`);
    g.addColorStop(1, "rgba(115, 118, 130, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(m.x * size, m.y * size, m.r * size, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
