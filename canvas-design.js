const palette = {
  ink: "#f5f5f5",
  dark: "#050505",
  panel: "#111111",
  blue: "#4285f4",
  blueLight: "#669df6",
  teal: "#34a853",
  green: "#0d9488",
  violet: "#8b5cf6",
  gray: "#6b7280",
  muted: "#888888",
};

function scaleCanvas(canvas, logicalWidth, logicalHeight) {
  const ratio = window.devicePixelRatio || 1;
  const w = Math.round(logicalWidth * ratio);
  const h = Math.round(logicalHeight * ratio);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

function drawMolecule(ctx, cx, cy, unit) {
  const nodes = [
    { x: cx, y: cy - 10 * unit, r: 3.5 * unit },
    { x: cx - 9 * unit, y: cy + 6 * unit, r: 3 * unit },
    { x: cx + 9 * unit, y: cy + 6 * unit, r: 3 * unit },
    { x: cx, y: cy + 12 * unit, r: 2.5 * unit },
  ];
  const bonds = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [2, 3],
  ];

  ctx.strokeStyle = palette.blueLight;
  ctx.lineWidth = 1.4 * unit;
  ctx.globalAlpha = 0.7;
  for (const [a, b] of bonds) {
    ctx.beginPath();
    ctx.moveTo(nodes[a].x, nodes[a].y);
    ctx.lineTo(nodes[b].x, nodes[b].y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  nodes.forEach((node, i) => {
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
    const fill =
      i === 0 ? palette.blue : i === 3 ? palette.teal : palette.violet;
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r + 1.2 * unit, 0, Math.PI * 2);
    ctx.strokeStyle = fill;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 0.8 * unit;
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
}

function drawScienceLogo(ctx, x, y, size) {
  const unit = size / 72;
  ctx.save();
  ctx.translate(x, y);

  const cx = 36 * unit;
  const cy = 36 * unit;
  const radius = 34 * unit;

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = palette.dark;
  ctx.fill();

  const grad = ctx.createLinearGradient(0, 0, 72 * unit, 72 * unit);
  grad.addColorStop(0, palette.blue);
  grad.addColorStop(0.45, palette.teal);
  grad.addColorStop(1, palette.violet);
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2 * unit;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 26 * unit, 0, Math.PI * 2);
  ctx.strokeStyle = palette.gray;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 1 * unit;
  ctx.stroke();
  ctx.globalAlpha = 1;

  drawMolecule(ctx, cx, cy - 2 * unit, unit);

  ctx.fillStyle = palette.ink;
  ctx.font = `bold ${6.5 * unit}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("GfS", cx, cy + 20 * unit);

  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI * 2) / 8;
    const dotR = 30 * unit;
    const dx = cx + Math.cos(angle) * dotR;
    const dy = cy + Math.sin(angle) * dotR;
    ctx.beginPath();
    ctx.arc(dx, dy, 1 * unit, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? palette.blue : palette.teal;
    ctx.globalAlpha = 0.5;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  ctx.beginPath();
  ctx.arc(54 * unit, 12 * unit, 2 * unit, 0, Math.PI * 2);
  ctx.fillStyle = palette.teal;
  ctx.fill();

  ctx.restore();
}

function drawBrandLogo() {
  const canvas = document.getElementById("brand-canvas");
  if (!canvas) return;
  const ctx = scaleCanvas(canvas, 22, 22);
  ctx.clearRect(0, 0, 22, 22);
  drawScienceLogo(ctx, 0, 0, 22);
}

function drawBrandLogoFooter() {
  const canvas = document.getElementById("brand-canvas-footer");
  if (!canvas) return;
  const ctx = scaleCanvas(canvas, 20, 20);
  ctx.clearRect(0, 0, 20, 20);
  drawScienceLogo(ctx, 0, 0, 20);
}

function drawHeroLogo() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = scaleCanvas(canvas, 96, 96);
  ctx.clearRect(0, 0, 96, 96);
  drawScienceLogo(ctx, 0, 0, 96);
}

function installCanvasFavicon() {
  const canvas = document.createElement("canvas");
  canvas.width = 72;
  canvas.height = 72;
  const ctx = canvas.getContext("2d");
  drawScienceLogo(ctx, 0, 0, 72);

  const link =
    document.querySelector("link[rel='icon']") ||
    document.createElement("link");
  link.rel = "icon";
  link.type = "image/png";
  link.href = canvas.toDataURL("image/png");
  document.head.appendChild(link);
}

function drawAll() {
  drawBrandLogo();
  drawBrandLogoFooter();
  drawHeroLogo();
}

function initCanvas() {
  drawAll();
  installCanvasFavicon();
}

function safeInit() {
  const brandCanvas = document.getElementById("brand-canvas");
  if (brandCanvas && brandCanvas.getContext) {
    initCanvas();
  } else {
    requestAnimationFrame(safeInit);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", safeInit);
} else {
  safeInit();
}
