/** Seeded random generator so a bolt shape is reproducible. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// One decimal keeps the generated path strings short.
const f = (n: number) => n.toFixed(1);

/** A jagged polyline between two points, as an SVG path string. */
export function jagged(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  segments: number,
  amp: number,
  rand: () => number,
  fadeEnds = false,
) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  // Unit normal to the line: points are pushed sideways along it to form the zigzag.
  const nx = -dy / len;
  const ny = dx / len;
  let d = `M${f(x0)} ${f(y0)}`;
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    // Taper the zigzag to zero at both ends so the bolt starts and finishes cleanly.
    const k = fadeEnds ? Math.sin(Math.PI * t) : 1;
    const off = (rand() * 2 - 1) * amp * k;
    d += ` L${f(x0 + dx * t + nx * off)} ${f(y0 + dy * t + ny * off)}`;
  }
  return d + ` L${f(x1)} ${f(y1)}`;
}

export type Bolt = { main: string; branches: string[] };

/** Lightning streak across a 1000×600 canvas, passing through the centre. */
export function makeBolt(seed: number): Bolt {
  const r = rng(seed);
  const y0 = 90 + r() * 150;
  // Mirror y0 so the bolt crosses near the centre, where the burst appears.
  const y1 = 600 - y0 + (r() - 0.5) * 70;
  const x0 = -30;
  const x1 = 1030;
  const main = jagged(x0, y0, x1, y1, 20, 36, r, true);
  const at = (t: number) => ({ x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t });
  // Two short side branches fork off the main bolt.
  const branches = [0.24 + r() * 0.12, 0.6 + r() * 0.12].map((t, i) => {
    const p = at(t);
    const dir = i === 0 ? -1 : 1;
    return jagged(p.x, p.y, p.x + 150 + r() * 100, p.y + dir * (90 + r() * 90), 6, 16, r, true);
  });
  return { main, branches };
}

/** Short arc used by the hero energy core, radiating from (cx, cy). */
export function arc(
  cx: number,
  cy: number,
  angleDeg: number,
  from: number,
  to: number,
  seed: number,
) {
  const r = rng(seed);
  const a = (angleDeg * Math.PI) / 180;
  return jagged(
    cx + Math.cos(a) * from,
    cy + Math.sin(a) * from,
    cx + Math.cos(a) * to,
    cy + Math.sin(a) * to,
    9,
    13,
    r,
    true,
  );
}
