import * as THREE from 'three';

/* The three solid objects of the album. They are used twice: as printed stickers and as models you can turn. */

const PHI = (1 + Math.sqrt(5)) / 2;
export const ICO = [[0, 1, PHI], [0, 1, -PHI], [0, -1, PHI], [0, -1, -PHI], [1, PHI, 0], [1, -PHI, 0], [-1, PHI, 0], [-1, -PHI, 0], [PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, 1], [-PHI, 0, -1]].map((v) => new THREE.Vector3(...v).normalize());
let ballMaps;
export function footballMaps() {
  if (ballMaps) return ballMaps;
  const hex = [];
  for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) if (ICO[a].dot(ICO[b]) > 0.4 && ICO[a].dot(ICO[c]) > 0.4 && ICO[b].dot(ICO[c]) > 0.4) hex.push(ICO[a].clone().add(ICO[b]).add(ICO[c]).normalize());
  const w = 768, h = 384, col = new Uint8ClampedArray(w * h * 4), bmp = new Uint8ClampedArray(w * h * 4), d = new THREE.Vector3();
  // planes of a truncated icosahedron: the nearest face wins, seams run where two are equally near
  const faces = [...ICO.map((n) => ({ n, k: 1 / 0.9393, black: true })), ...hex.map((n) => ({ n, k: 1 / 0.9149, black: false }))];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const ph = (x / w) * Math.PI * 2, th = (y / h) * Math.PI; d.set(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th));
    let a = -1, b = -1, f = null; for (const q of faces) { const v = d.dot(q.n) * q.k; if (v > a) { b = a; a = v; f = q; } else if (v > b) b = v; }
    const seam = Math.min(1, (a - b) / 0.02), i = (y * w + x) * 4, c = f.black ? 22 : 244, s = f.black ? 14 : 60;
    const m = seam < 0.5 ? s : c; col[i] = m; col[i + 1] = m; col[i + 2] = m + (f.black ? 4 : 0); col[i + 3] = 255;
    const e = Math.sqrt(Math.min(1, (a - b) / 0.05)) * 255; bmp[i] = bmp[i + 1] = bmp[i + 2] = e; bmp[i + 3] = 255;
  }
  const tex = (arr) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(new ImageData(arr, w, h), 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
  ballMaps = { map: tex(col), bumpMap: tex(bmp) }; ballMaps.map.colorSpace = THREE.SRGBColorSpace;
  return ballMaps;
}
export function football(radius = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), new THREE.MeshStandardMaterial({ ...footballMaps(), bumpScale: 1.4, roughness: 0.42, envMapIntensity: 0.6 }));
  m.rotation.set(0.5, 0.35, 0.1); m.castShadow = true;
  return m;
}

export function trophyModel() {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: '#f0bb4c', metalness: 1, roughness: 0.2 });
  const pts = [[0, -0.5], [0.3, -0.5], [0.3, -0.47], [0.2, -0.42], [0.1, -0.34], [0.085, -0.26], [0.14, -0.2], [0.14, -0.17], [0.09, -0.13], [0.1, -0.08], [0.2, 0.0], [0.3, 0.13], [0.36, 0.32], [0.39, 0.56], [0.42, 0.66], [0.43, 0.69], [0.41, 0.7], [0.37, 0.6], [0.32, 0.3], [0.0, 0.05]].map((p) => new THREE.Vector2(...p));
  const cup = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(110), 96), pos = cup.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), r = Math.hypot(x, z); if (y > -0.08 && y < 0.6 && r > 0.05) { const k = Math.sin(((y + 0.08) / 0.68) * Math.PI), f = 1 + 0.035 * k * Math.cos(Math.atan2(z, x) * 14 + y * 3); pos.setX(i, x * f); pos.setZ(i, z * f); } }
  cup.computeVertexNormals(); g.add(new THREE.Mesh(cup, gold)); gold.side = THREE.DoubleSide;
  for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([[0.37, 0.58, 0], [0.49, 0.61, 0], [0.54, 0.46, 0], [0.47, 0.28, 0], [0.35, 0.18, 0], [0.25, 0.1, 0]].map(([x, y, z]) => new THREE.Vector3(x * s, y, z))); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.034, 12), gold)); }
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.37, 0.2, 64), new THREE.MeshStandardMaterial({ color: '#0c4a2c', roughness: 0.25 })); base.position.y = -0.6; g.add(base);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.356, 0.36, 0.07, 64, 1, true, -0.5, 1), gold); plate.position.y = -0.61; g.add(plate);
  g.position.y = -0.02;
  const o = new THREE.Group(); o.add(g); o.userData.height = 1.5; return o;
}
export function medalModel() {
  const g = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: '#e0a63c', metalness: 1, roughness: 0.28 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.05, 64), gold); disc.rotation.x = Math.PI / 2; disc.position.y = -0.36; g.add(disc);
  for (const s of [-1, 1]) { const rim = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.026, 12, 64), gold); rim.position.set(0, -0.36, 0.025 * s); g.add(rim); const b = football(0.2); b.scale.z = 0.3; b.rotation.set(0, 0, 0); b.material = gold.clone(); b.material.bumpMap = footballMaps().bumpMap; b.material.bumpScale = 3; b.position.set(0, -0.36, 0.02 * s); g.add(b); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 10, 32), gold); ring.position.y = 0.05; g.add(ring);
  ['#2456b8', '#ffffff', '#d8232f'].forEach((c, i) => { for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.74, 0.012), new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 })); m.position.set(s * 0.15 + (i - 1) * 0.074, 0.4, s * 0.012); m.rotation.z = -s * 0.42; g.add(m); } });
  g.userData.height = 1.55; return g;
}
export const MODELS = { trophy: trophyModel, ball: () => football(0.62), medal: medalModel };
