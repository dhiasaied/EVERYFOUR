/*
 * Page-turn geometry. A leaf is a strip pinned at the spine (x = 0). Its direction phi runs from 0
 * (flat on the right) to PI (flat on the left); phi varies along the strip, which is what makes it curl.
 * World space: x across the spread, y up the page, z towards the reader.
 */
export const UNIT = 0.015;
export const PAGE_W = 100, PAGE_H = 130;
export const W = PAGE_W * UNIT, H = PAGE_H * UNIT;
export const LEAF_GAP = 0.013;
export const BOARD = 0.045;

const NS = 56, NV = 7, REACH = 1.4;
const LAG = 0.42;
const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Direction of the strip at s (0 spine … 1 outer edge) and v (0 bottom … 1 top). */
export function phiAt(t, s, v, lead = 0) {
  const lag = clamp((1 - Math.min(s, 1)) * 0.78 + 0.22 * (lead > 0 ? 1 - v : lead < 0 ? v : 0.5), 0, 1);
  const local = clamp(t * (1 + LAG) - LAG * lag, 0, 1);
  const phi = Math.PI * (0.35 * local + 0.65 * smooth(local));
  return phi + 0.6 * Math.exp((-s * W) / 0.075) * Math.cos(phi);
}

/** Solved shape of one leaf: a small table of positions and angles, sampled by the page and its cut-outs. */
export class LeafShape {
  constructor() {
    this.x = new Float32Array(NS * NV);
    this.z = new Float32Array(NS * NV);
    this.a = new Float32Array(NS * NV);
    this.out = { x: 0, z: 0, a: 0 };
  }

  solve(t, pivotZ, lead) {
    const ds = REACH / (NS - 1);
    for (let j = 0; j < NV; j++) {
      const v = j / (NV - 1);
      let x = 0, z = pivotZ;
      for (let i = 0; i < NS; i++) {
        const k = j * NS + i;
        if (i) { const m = phiAt(t, (i - 0.5) * ds, v, lead); x += Math.cos(m) * ds * W; z += Math.sin(m) * ds * W; }
        this.x[k] = x; this.z[k] = z; this.a[k] = phiAt(t, i * ds, v, lead);
      }
    }
  }

  /** s and v are fractions of the page; both may leave 0…1 for cut-outs that stick out. */
  sample(s, v) {
    const fs = clamp(s / REACH, 0, 1) * (NS - 1), fv = clamp(v, 0, 1) * (NV - 1);
    const i = Math.min(NS - 2, fs | 0), j = Math.min(NV - 2, fv | 0), u = fs - i, w = fv - j, k = j * NS + i, o = this.out;
    const mix = (arr) => (arr[k] * (1 - u) + arr[k + 1] * u) * (1 - w) + (arr[k + NS] * (1 - u) + arr[k + NS + 1] * u) * w;
    o.x = mix(this.x); o.z = mix(this.z); o.a = mix(this.a);
    return o;
  }
}

/** How far leaf `i` of `n` has turned when the album is at position p (0 closed, 1 cover open, 2 first leaf over …). */
export const leafTurn = (p, i) => clamp(p - 1 - i, 0, 1);
export const coverTurn = (p) => clamp(p, 0, 1);

export function pivotFor(i, n, t) {
  const right = (n - i) * LEAF_GAP, left = (i + 1) * LEAF_GAP;
  return right + (left - right) * smooth(t);
}

/** Which side of the paper is showing on the left and right at spread p. */
export const sidesAt = (p) => ({ left: p >= 2 ? 2 * p - 2 : null, right: p >= 1 ? 2 * p - 1 : null });

/** World x/y on the open spread to a page position. */
export function toPage(x, y) {
  const right = x >= 0;
  return { half: right ? 'right' : 'left', px: right ? x / UNIT : PAGE_W + x / UNIT, py: PAGE_H / 2 - y / UNIT };
}

/** Topmost item under a page position, or null. */
export function hitItem(items, px, py, grow = 0) {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i], a = (-(it.r || 0) * Math.PI) / 180, k = it.scale || 1;
    const dx = px - it.x, dy = py - it.y;
    const lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
    if (Math.abs(lx) <= (it.w * k) / 2 + grow && Math.abs(ly) <= (it.h * k) / 2 + grow) return it;
  }
  return null;
}
