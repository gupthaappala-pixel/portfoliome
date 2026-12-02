import * as THREE from "three";

// Every texture in the voyage is painted procedurally on a canvas — no image or font
// CDN, no workers — so it works under the site's strict Content Security Policy.

const FONT_DISPLAY = "Unbounded, 'Space Grotesk', system-ui, sans-serif";
const FONT_BODY = "'Space Grotesk', system-ui, sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, monospace";

const fontsReady = (() => {
  if (typeof document === "undefined" || !document.fonts) return Promise.resolve();
  return Promise.all([
    document.fonts.load(`700 64px Unbounded`),
    document.fonts.load(`500 64px "Space Grotesk"`),
    document.fonts.load(`600 64px "JetBrains Mono"`),
  ]).catch(() => undefined);
})();

const cache = new Map();

/** Cached canvas texture; text textures repaint once the web fonts are ready. */
function canvasTexture(key, w, h, draw, { text = false, srgb = true } = {}) {
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (text) {
    fontsReady.then(() => {
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h);
      tex.needsUpdate = true;
    });
  }
  cache.set(key, tex);
  return tex;
}

// ───────────────────────── noise ─────────────────────────
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Value-noise fbm in 0..1 for u,v in 0..1. Seamless in u (it wraps around a sphere),
 * `base` = number of cells across at the first octave.
 */
function makeNoise(seed, base = 4) {
  const r = rng(seed);
  const N = 256;
  const grid = Array.from({ length: N * N }, r);
  const smooth = (t) => t * t * (3 - 2 * t);
  const value = (x, y, period) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const tx = smooth(x - xi), ty = smooth(y - yi);
    const wx = (i) => ((i % period) + period) % period;
    const at = (i, j) => grid[(((j % N) + N) % N) * N + wx(i)];
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  };
  return (u, v, octaves = 5) => {
    let sum = 0, amp = 0.5, norm = 0;
    for (let o = 0; o < octaves; o++) {
      const period = base * 2 ** o;
      sum += value(u * period, v * period * 0.5, period) * amp;
      norm += amp;
      amp *= 0.5;
    }
    return sum / norm;
  };
}

const hex = (h) => {
  const v = parseInt(h.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** Colour ramp: stops = [[t, "#hex"], ...] sorted by t. */
const ramp = (stops) => {
  const s = stops.map(([t, c]) => [t, hex(c)]);
  return (t) => {
    if (t <= s[0][0]) return s[0][1];
    for (let i = 1; i < s.length; i++) {
      if (t <= s[i][0]) return mix(s[i - 1][1], s[i][1], (t - s[i - 1][0]) / (s[i][0] - s[i - 1][0]));
    }
    return s[s.length - 1][1];
  };
};

function paintField(ctx, w, h, fn) {
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [r, g, b, a = 255] = fn(x / w, y / h);
      const i = (y * w + x) * 4;
      d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = a;
    }
  }
  ctx.putImageData(img, 0, 0);
}

// ───────────────────────── planet surfaces ─────────────────────────
const W = 1024, H = 512;

const SURFACES = {
  // P-01 Origin — oceans and continents
  terran: (ctx, w, h) => {
    const n = makeNoise(11);
    const ocean = ramp([[0, "#0B2A5B"], [0.5, "#11508F"], [1, "#2E86C9"]]);
    const land = ramp([[0, "#3E8E5A"], [0.45, "#7DAE58"], [0.75, "#B59A62"], [1, "#E9E2D0"]]);
    paintField(ctx, w, h, (u, v) => {
      const e = n(u, v, 6);
      const lat = Math.abs(v - 0.5) * 2;
      if (lat > 0.86 + (e - 0.5) * 0.2) return [236, 244, 255];
      if (e > 0.53) return land((e - 0.53) / 0.4);
      return ocean(e / 0.53);
    });
  },
  // P-02 Stack Major — banded gas giant
  giant: (ctx, w, h) => {
    const n = makeNoise(23);
    const band = ramp([[0, "#8A4B1C"], [0.25, "#D98B3A"], [0.45, "#F2D3A0"], [0.6, "#C9772E"], [0.8, "#F7E2BC"], [1, "#9C5A26"]]);
    paintField(ctx, w, h, (u, v) => {
      const swirl = n(u, v * 0.6, 4) * 0.18;
      const t = (Math.sin((v + swirl) * Math.PI * 9) * 0.5 + 0.5) * 0.7 + n(u, v * 3, 3) * 0.3;
      const c = band(t);
      // great storm
      const dx = (u - 0.68) * 2.2, dy = (v - 0.62) * 4;
      const storm = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
      return mix(c, [196, 88, 52], storm * 0.85);
    });
  },
  // P-03 Career Prime — rust desert with craters
  desert: (ctx, w, h) => {
    const n = makeNoise(37);
    const sand = ramp([[0, "#5A1E14"], [0.35, "#9C3B22"], [0.6, "#C9622F"], [0.85, "#E39A5C"], [1, "#F3C99A"]]);
    paintField(ctx, w, h, (u, v) => sand(n(u, v, 6)));
    const r = rng(5);
    for (let i = 0; i < 70; i++) {
      const x = r() * w, y = h * 0.12 + r() * h * 0.76, rad = 3 + r() ** 2 * 26;
      const g = ctx.createRadialGradient(x, y, rad * 0.2, x, y, rad);
      g.addColorStop(0, "rgba(60,18,10,0.55)");
      g.addColorStop(0.75, "rgba(70,22,12,0.25)");
      g.addColorStop(0.9, "rgba(255,200,150,0.35)");
      g.addColorStop(1, "rgba(255,200,150,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y, rad, rad * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  },
  // P-04 The Forge — dark violet world with glowing circuit lines
  forge: (ctx, w, h) => {
    const n = makeNoise(41);
    const rock = ramp([[0, "#140C2E"], [0.5, "#2A1B5C"], [1, "#4B3A8F"]]);
    paintField(ctx, w, h, (u, v) => rock(n(u, v, 5)));
    const r = rng(9);
    ctx.lineCap = "round";
    for (let i = 0; i < 90; i++) {
      let x = r() * w, y = h * 0.15 + r() * h * 0.7;
      ctx.strokeStyle = r() > 0.5 ? "rgba(160,140,255,0.9)" : "rgba(110,231,200,0.8)";
      ctx.lineWidth = 1 + r() * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        if (r() > 0.5) x += (r() - 0.5) * 140;
        else y += (r() - 0.5) * 70;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "rgba(220,210,255,0.95)";
      ctx.fillRect(x - 2, y - 2, 4, 4);
    }
  },
  // P-05 Academia — ice world with pale bands and polar caps
  ice: (ctx, w, h) => {
    const n = makeNoise(53);
    const ice = ramp([[0, "#3C7F96"], [0.35, "#7CC9C8"], [0.65, "#CDEFE9"], [1, "#FFFFFF"]]);
    paintField(ctx, w, h, (u, v) => {
      const lat = Math.abs(v - 0.5) * 2;
      const e = n(u, v, 5) * 0.75 + lat * 0.35;
      const c = ice(e);
      const crack = Math.abs(n(u * 2, v * 2, 3) - 0.5) < 0.012 ? 0.5 : 0;
      return mix(c, [40, 110, 140], crack);
    });
  },
};

/** Surface (colour) map for a planet kind. */
export const planetTexture = (kind) => canvasTexture(`planet-${kind}`, W, H, SURFACES[kind]);

/** Emissive "city lights" map for the Forge (lines only). */
export const forgeGlowTexture = () =>
  canvasTexture("forge-glow", W, H, (ctx, w, h) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    SURFACES.forge(ctx, w, h);
    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const bright = Math.max(d[i], d[i + 1], d[i + 2]) > 140;
      if (!bright) { d[i] = 0; d[i + 1] = 0; d[i + 2] = 0; }
    }
    ctx.putImageData(img, 0, 0);
  });

/** Transparent cloud layer for Origin. */
export const cloudTexture = () =>
  canvasTexture("clouds", W, H, (ctx, w, h) => {
    const n = makeNoise(77);
    paintField(ctx, w, h, (u, v) => {
      const c = n(u, v, 6);
      const a = Math.max(0, (c - 0.52) / 0.3);
      return [255, 255, 255, Math.min(255, a * 255)];
    });
  });

/** Concentric bands for Stack Major's ring (u = radius 0..1). */
export const ringTexture = () =>
  canvasTexture("ring", 1024, 16, (ctx, w, h) => {
    const r = rng(3);
    for (let x = 0; x < w; x++) {
      const t = x / w;
      const gap = (t > 0.42 && t < 0.47) || (t > 0.78 && t < 0.8);
      const a = gap ? 0.05 : 0.35 + r() * 0.55;
      const c = mix([245, 214, 160], [190, 130, 80], r());
      ctx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
      ctx.fillRect(x, 0, 1, h);
    }
  });

// ───────────────────────── light & sky ─────────────────────────
/** Soft round dot (stars, glows). */
export const dotTexture = () =>
  canvasTexture("dot", 64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.85)");
    g.addColorStop(0.6, "rgba(255,255,255,0.18)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

/** Big soft glow (sun, pulsar, nebula clouds) — white, tinted by the material colour. */
export const glowTexture = () =>
  canvasTexture("glow", 256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,255,255,0.9)");
    g.addColorStop(0.2, "rgba(255,255,255,0.45)");
    g.addColorStop(0.5, "rgba(255,255,255,0.12)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

/** Irregular wispy cloud for nebulae. */
export const nebulaTexture = (seed) =>
  canvasTexture(`nebula-${seed}`, 256, 256, (ctx, w, h) => {
    const n = makeNoise(100 + seed, 8);
    paintField(ctx, w, h, (u, v) => {
      const dx = u - 0.5, dy = v - 0.5;
      const fall = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 2);
      const a = Math.max(0, n(u, v, 5) - 0.35) * 1.8 * fall * fall;
      return [255, 255, 255, Math.min(255, a * 255)];
    });
  });

// ───────────────────────── signage ─────────────────────────
/** Floating holographic label above each planet. */
export const labelTexture = (planet) =>
  canvasTexture(
    `label-${planet.id}`,
    1024,
    256,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(8,10,28,0.72)";
      roundRect(ctx, 6, 6, w - 12, h - 12, 28);
      ctx.fill();
      ctx.strokeStyle = planet.color;
      ctx.lineWidth = 5;
      ctx.stroke();
      // code badge
      ctx.fillStyle = planet.color;
      roundRect(ctx, 34, 40, 170, 70, 14);
      ctx.fill();
      ctx.fillStyle = "#070814";
      ctx.font = `700 40px ${FONT_MONO}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillText(planet.code, 119, 77);
      ctx.textAlign = "left";
      ctx.fillStyle = "#F4F6FF";
      ctx.font = `700 64px ${FONT_DISPLAY}`;
      fit(ctx, planet.name.toUpperCase(), w - 280, 64, 700, FONT_DISPLAY);
      ctx.fillText(planet.name.toUpperCase(), 232, 80);
      ctx.fillStyle = planet.color;
      ctx.font = `600 38px ${FONT_MONO}`;
      ctx.fillText(`↳ ${planet.tag.toUpperCase()}`, 38, 178);
      ctx.fillStyle = "rgba(244,246,255,0.6)";
      ctx.textAlign = "right";
      ctx.font = `500 30px ${FONT_MONO}`;
      ctx.fillText("CLICK TO LAND", w - 40, 180);
    },
    { text: true }
  );

/** Holographic title board floating at the launch point. */
export const heroTexture = (name, title) =>
  canvasTexture(
    "hero",
    2048,
    640,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "rgba(79,209,255,0.0)");
      g.addColorStop(0.15, "rgba(79,209,255,0.16)");
      g.addColorStop(0.85, "rgba(155,140,255,0.16)");
      g.addColorStop(1, "rgba(155,140,255,0.0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 6) {
        ctx.fillStyle = "rgba(255,255,255,0.035)";
        ctx.fillRect(0, y, w, 2);
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#7FE3FF";
      ctx.font = `600 44px ${FONT_MONO}`;
      ctx.fillText("MISSION ALVG-26  ·  THE LOHITH VOYAGE", w / 2, 120);
      ctx.fillStyle = "#FFFFFF";
      fit(ctx, name.toUpperCase(), w - 220, 150, 700, FONT_DISPLAY);
      ctx.shadowColor = "rgba(127,227,255,0.8)";
      ctx.shadowBlur = 30;
      ctx.fillText(name.toUpperCase(), w / 2, 330);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(235,240,255,0.88)";
      ctx.font = `500 58px ${FONT_BODY}`;
      ctx.fillText(title, w / 2, 450);
      ctx.fillStyle = "#FF8FC4";
      ctx.font = `600 38px ${FONT_MONO}`;
      ctx.fillText("SCROLL TO FLY  ↓", w / 2, 560);
    },
    { text: true }
  );

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function fit(ctx, text, maxW, size, weight, family) {
  let s = size;
  ctx.font = `${weight} ${s}px ${family}`;
  while (ctx.measureText(text).width > maxW && s > 12) {
    s -= 2;
    ctx.font = `${weight} ${s}px ${family}`;
  }
}
