import * as THREE from "three";

// All in-world signage is painted onto 2D canvases (no font CDN / workers needed,
// which keeps us compatible with the site's strict CSP).

const FONT_DISPLAY = "'Bricolage Grotesque', Outfit, system-ui, sans-serif";
const FONT_BODY = "Outfit, system-ui, sans-serif";
const FONT_MONO = "'Fira Code', ui-monospace, monospace";

const fontsReady = (() => {
  if (typeof document === "undefined" || !document.fonts) return Promise.resolve();
  return Promise.all([
    document.fonts.load(`800 64px "Bricolage Grotesque"`),
    document.fonts.load(`700 64px "Outfit"`),
    document.fonts.load(`500 64px "Outfit"`),
    document.fonts.load(`600 64px "Fira Code"`),
  ]).catch(() => undefined);
})();

const cache = new Map();

/** Create (and cache) a canvas texture; repaint once web fonts are available. */
export function canvasTexture(key, width, height, draw, { repeat } = {}) {
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  const paint = () => {
    ctx.clearRect(0, 0, width, height);
    draw(ctx, width, height);
    tex.needsUpdate = true;
  };
  paint();
  fontsReady.then(paint);
  cache.set(key, tex);
  return tex;
}

function wrapLines(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function fitText(ctx, text, maxWidth, size, weight, family) {
  let s = size;
  do {
    ctx.font = `${weight} ${s}px ${family}`;
    s -= 2;
  } while (ctx.measureText(text).width > maxWidth && s > 10);
}

function roundel(ctx, cx, cy, r, color, code) {
  ctx.lineWidth = r * 0.34;
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, r - ctx.lineWidth / 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#2A1B33";
  ctx.fillRect(cx - r * 1.25, cy - r * 0.3, r * 2.5, r * 0.6);
  ctx.fillStyle = "#FFF1E6";
  ctx.font = `700 ${r * 0.42}px ${FONT_MONO}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(code, cx, cy + 2);
}

/** Ceramic wall tiles — warm off-white with grout lines. */
export const tileTexture = (repeatX = 8, repeatY = 2) =>
  canvasTexture(`tiles-${repeatX}-${repeatY}`, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#8A6F78";
    ctx.fillRect(0, 0, w, h);
    const cols = 4, rows = 8, g = 5;
    const tw = w / cols, th = h / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const shade = 226 + Math.floor(Math.random() * 14);
        ctx.fillStyle = `rgb(${shade},${shade - 13},${shade - 20})`;
        ctx.fillRect(x * tw + g / 2, y * th + g / 2, tw - g, th - g);
        const grad = ctx.createLinearGradient(0, y * th, 0, y * th + th);
        grad.addColorStop(0, "rgba(255,255,255,0.18)");
        grad.addColorStop(1, "rgba(0,0,0,0.06)");
        ctx.fillStyle = grad;
        ctx.fillRect(x * tw + g / 2, y * th + g / 2, tw - g, th - g);
      }
    }
  }, { repeat: [repeatX, repeatY] });

/** Concrete / tunnel lining. */
export const concreteTexture = () =>
  canvasTexture("concrete", 256, 256, (ctx, w, h) => {
    // light neutral base: the material colour tints it per theme (day / night)
    ctx.fillStyle = "#cfc8d2";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      const v = 150 + Math.random() * 100;
      ctx.fillStyle = `rgba(${v},${v - 6},${v + 4},0.6)`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, { repeat: [1, 40] });

/** The big enamel station name board. */
export const stationSignTexture = (station) =>
  canvasTexture(`sign-${station.id}`, 2048, 400, (ctx, w, h) => {
    ctx.fillStyle = "#2A1B33";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = station.color;
    ctx.fillRect(0, h - 26, w, 26);
    roundel(ctx, 210, h / 2 - 8, 140, station.color, station.code);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#FFF1E6";
    fitText(ctx, station.full.toUpperCase(), w - 520, 150, 800, FONT_DISPLAY);
    ctx.fillText(station.full.toUpperCase(), 420, 220);
    ctx.fillStyle = station.color;
    ctx.font = `600 54px ${FONT_MONO}`;
    ctx.fillText(`→  ${station.tag.toUpperCase()}`, 426, 320);
  });

/** Small repeating name strip on the far tunnel wall. */
export const nameStripTexture = (station) =>
  canvasTexture(`strip-${station.id}`, 1024, 200, (ctx, w, h) => {
    ctx.fillStyle = "#2A1B33";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = station.color;
    ctx.fillRect(0, 0, 18, h);
    ctx.fillStyle = "#FFF1E6";
    ctx.textBaseline = "middle";
    fitText(ctx, station.full.toUpperCase(), w - 120, 92, 800, FONT_DISPLAY);
    ctx.fillText(station.full.toUpperCase(), 60, h / 2 + 4);
  });

/** Advertising-style poster on the station wall. */
export const posterTexture = (key, { kicker, title, body, color, footer }) =>
  canvasTexture(`poster-${key}`, 768, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#FFF1E6";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, 360);
    // geometric motif
    ctx.strokeStyle = "rgba(42, 27, 51,0.85)";
    ctx.lineWidth = 14;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(w - 40, 360, 80 + i * 56, Math.PI, Math.PI * 1.5);
      ctx.stroke();
    }
    ctx.fillStyle = "#2A1B33";
    ctx.font = `600 34px ${FONT_MONO}`;
    ctx.textBaseline = "top";
    ctx.fillText(kicker.toUpperCase(), 48, 48);

    ctx.font = `800 64px ${FONT_DISPLAY}`;
    let y = 410;
    for (const line of wrapLines(ctx, title, w - 96).slice(0, 4)) {
      ctx.fillText(line, 48, y);
      y += 76;
    }
    y += 18;
    ctx.fillStyle = "#5B4766";
    ctx.font = `500 34px ${FONT_BODY}`;
    for (const line of wrapLines(ctx, body, w - 96).slice(0, 6)) {
      ctx.fillText(line, 48, y);
      y += 46;
    }
    ctx.fillStyle = "#2A1B33";
    ctx.fillRect(0, h - 96, w, 96);
    ctx.fillStyle = color;
    ctx.font = `600 30px ${FONT_MONO}`;
    ctx.textBaseline = "middle";
    ctx.fillText(footer.toUpperCase(), 48, h - 48);
  });

/** Amber dot-matrix destination display. */
export const dotMatrixTexture = (key, text) =>
  canvasTexture(`dot-${key}`, 2048, 220, (ctx, w, h) => {
    ctx.fillStyle = "#140D18";
    ctx.fillRect(0, 0, w, h);
    // paint text to an offscreen mask then sample it into dots
    const off = document.createElement("canvas");
    off.width = w; off.height = h;
    const o = off.getContext("2d");
    o.fillStyle = "#fff";
    o.textBaseline = "middle";
    fitText(o, text, w - 80, 120, 700, FONT_MONO);
    o.fillText(text, 40, h / 2 + 4);
    const data = o.getImageData(0, 0, w, h).data;
    const step = 11;
    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        const on = data[(Math.floor(y) * w + Math.floor(x)) * 4] > 100;
        ctx.fillStyle = on ? "#FF9E7A" : "#2A1620";
        ctx.beginPath();
        ctx.arc(x, y, step * 0.36, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

/** Hanging hero billboard at the mouth of the tunnel. */
export const heroBoardTexture = () =>
  canvasTexture("hero-board", 2048, 720, (ctx, w, h) => {
    ctx.fillStyle = "#FFF1E6";
    ctx.fillRect(0, 0, w, h);
    const colors = ["#FF8A65", "#FFB86B", "#7FD8BE", "#8EC5FF", "#B9A2FF", "#FF8FB1"];
    colors.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect((w / colors.length) * i, h - 34, w / colors.length, 34);
    });
    ctx.fillStyle = "#2A1B33";
    ctx.textBaseline = "top";
    ctx.font = `600 44px ${FONT_MONO}`;
    ctx.fillText("NOW BOARDING  ·  THE LOHITH LINE", 80, 70);
    fitText(ctx, "APPALA LOHITH", w - 160, 230, 800, FONT_DISPLAY);
    ctx.fillText("APPALA LOHITH", 72, 150);
    ctx.font = `500 64px ${FONT_BODY}`;
    ctx.fillStyle = "#5B4766";
    ctx.fillText("Software Engineer — Java · Spring Boot · React · AI", 80, 440);
    ctx.font = `600 40px ${FONT_MONO}`;
    ctx.fillStyle = "#2A1B33";
    ctx.fillText("SCROLL TO RIDE  ↓", 80, 560);
  });
