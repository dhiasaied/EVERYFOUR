// Simplified flags, drawn at ticket size.
const bands = (dir, colors, weights) => (x, w, h) => {
  const total = (weights || colors.map(() => 1)).reduce((a, b) => a + b, 0);
  let o = 0;
  colors.forEach((c, i) => {
    const k = (weights ? weights[i] : 1) / total;
    x.fillStyle = c;
    if (dir === 'v') x.fillRect(o * w, 0, k * w + 0.05, h);
    else x.fillRect(0, o * h, w, k * h + 0.05);
    o += k;
  });
};
const disc = (x, cx, cy, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const star = (x, cx, cy, r, c, rot = -Math.PI / 2) => {
  x.fillStyle = c; x.beginPath();
  for (let i = 0; i < 10; i++) { const a = rot + (i * Math.PI) / 5, q = i % 2 ? r * 0.4 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); }
  x.closePath(); x.fill();
};

export const FLAGS = {
  FRA: bands('v', ['#23408f', '#fff', '#e1283a']),
  ITA: bands('v', ['#12904a', '#fff', '#d0323c']),
  GER: bands('h', ['#17171a', '#d8232f', '#f3c623']),
  NED: bands('h', ['#b7283a', '#fff', '#234a94']),
  ESP: bands('h', ['#c8202f', '#f6c832', '#c8202f'], [1, 2, 1]),
  ARG: (x, w, h) => { bands('h', ['#78b6e4', '#fff', '#78b6e4'])(x, w, h); disc(x, w / 2, h / 2, h * 0.12, '#e8a92c'); },
  MEX: (x, w, h) => { bands('v', ['#0c7a4d', '#fff', '#c8202f'])(x, w, h); disc(x, w / 2, h / 2, h * 0.12, '#8a5a2b'); },
  CRO: (x, w, h) => {
    bands('h', ['#d8232f', '#fff', '#23408f'])(x, w, h);
    const s = h * 0.13;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#fff' : '#d8232f'; x.fillRect(w / 2 - 2 * s + i * s, h / 2 - 2 * s + j * s, s, s); }
  },
  ENG: (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#d0202f'; x.fillRect(w * 0.42, 0, w * 0.16, h); x.fillRect(0, h * 0.38, w, h * 0.24); },
  SWE: (x, w, h) => { x.fillStyle = '#1d5aa8'; x.fillRect(0, 0, w, h); x.fillStyle = '#f5cf1f'; x.fillRect(w * 0.3, 0, w * 0.14, h); x.fillRect(0, h * 0.4, w, h * 0.2); },
  BRA: (x, w, h) => {
    x.fillStyle = '#139a4b'; x.fillRect(0, 0, w, h); x.fillStyle = '#f7d117';
    x.beginPath(); x.moveTo(w * 0.08, h / 2); x.lineTo(w / 2, h * 0.1); x.lineTo(w * 0.92, h / 2); x.lineTo(w / 2, h * 0.9); x.fill();
    disc(x, w / 2, h / 2, h * 0.21, '#23408f');
  },
  POR: (x, w, h) => { bands('v', ['#0f7a46', '#d8232f'], [2, 3])(x, w, h); disc(x, w * 0.4, h / 2, h * 0.2, '#f3c623'); disc(x, w * 0.4, h / 2, h * 0.1, '#fff'); },
  TUN: (x, w, h) => {
    x.fillStyle = '#dc1f30'; x.fillRect(0, 0, w, h); disc(x, w / 2, h / 2, h * 0.3, '#fff'); disc(x, w / 2, h / 2, h * 0.22, '#dc1f30');
    disc(x, w / 2 + h * 0.06, h / 2, h * 0.175, '#fff'); star(x, w / 2 + h * 0.06, h / 2, h * 0.13, '#dc1f30', Math.PI);
  },
};
export { star };
