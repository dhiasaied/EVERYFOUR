import { FLAGS, star } from './flags.js';
import { BLUE, GOLD, GREEN, INK, PAPER, RED, YELLOW, seeded } from './palette.js';

/* Every painter draws in page units (a page is 100 x 130), inside a w x h box. */

const DISPLAY = 'Anton';
const SLAB = '"Alfa Slab One"';
const HAND = '"Reenie Beanie"';
const SANS = '"Archivo Variable"';
const SERIF = '"Old Standard TT"';

const font = (x, size, family, weight = '') => { x.font = `${weight} ${size}px ${family}`; };
function text(x, str, px, py, size, family, color = INK, { align = 'center', weight = '', max } = {}) {
  font(x, size, family, weight);
  if (max) { const w = x.measureText(str).width; if (w > max) font(x, (size * max) / w, family, weight); }
  x.fillStyle = color; x.textAlign = align; x.textBaseline = 'middle'; x.fillText(str, px, py);
}
function wrap(x, str, px, py, width, line, maxLines = 99) {
  let row = '', n = 0;
  for (const word of str.split(' ')) {
    if (row && x.measureText(`${row} ${word}`).width > width) { x.fillText(row, px, py + n * line); row = word; if (++n >= maxLines) return n; } else row = row ? `${row} ${word}` : word;
  }
  x.fillText(row, px, py + n * line);
  return n + 1;
}
function rough(x, w, h, amp, step, rnd) {
  x.beginPath();
  for (let a = 0; a <= w; a += step) x.lineTo(a, rnd() * amp);
  for (let b = 0; b <= h; b += step) x.lineTo(w - rnd() * amp, b);
  for (let a = w; a >= 0; a -= step) x.lineTo(a, h - rnd() * amp);
  for (let b = h; b >= 0; b -= step) x.lineTo(rnd() * amp, b);
  x.closePath();
}
function pinked(x, w, h, t = 1.6) { // zigzag scissors
  x.beginPath(); x.moveTo(0, 0);
  for (let a = 0; a < w; a += t * 2) { x.lineTo(a + t, t); x.lineTo(Math.min(a + t * 2, w), 0); }
  for (let b = 0; b < h; b += t * 2) { x.lineTo(w - t, b + t); x.lineTo(w, Math.min(b + t * 2, h)); }
  for (let a = w; a > 0; a -= t * 2) { x.lineTo(a - t, h - t); x.lineTo(Math.max(a - t * 2, 0), h); }
  for (let b = h; b > 0; b -= t * 2) { x.lineTo(t, b - t); x.lineTo(0, Math.max(b - t * 2, 0)); }
  x.closePath();
}
function grain(x, w, h, amount, rnd, n = 900) {
  for (let i = 0; i < n; i++) { x.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${amount * rnd()})` : `rgba(60,40,10,${amount * rnd()})`; x.fillRect(rnd() * w, rnd() * h, 0.2 + rnd() * 0.7, 0.2 + rnd() * 0.3); }
}
function cover(x, img, px, py, w, h, focus = 0.28) {
  if (!img) { x.fillStyle = '#cfd3cc'; x.fillRect(px, py, w, h); return; }
  const k = Math.max(w / img.width, h / img.height), iw = w / k, ih = h / k;
  x.drawImage(img, (img.width - iw) / 2, (img.height - ih) * focus, iw, ih, px, py, w, h);
}
/** White die-cut border around any path drawing. */
function diecut(x, path, border = 2.4) {
  x.save(); x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = '#fff'; x.fillStyle = '#fff'; x.lineWidth = border * 2;
  path(); x.stroke(); x.fill(); x.restore();
}
const GRADE = {
  film: 'sepia(.28) saturate(.92) contrast(.96) brightness(1.05)',
  eighties: 'sepia(.12) saturate(1.12) contrast(1.02)',
  news: 'grayscale(1) contrast(1.15) brightness(1.28)',
  clean: 'none',
};

export const PAINTERS = {
  ransom(x, w, h, { lines, id }) {
    const rnd = seeded(id), skins = [[RED, '#fff'], [BLUE, '#fff'], ['#fff', INK], [YELLOW, RED], [GREEN, '#fff'], [INK, YELLOW], ['#cfe0f5', BLUE], ['#fff', GREEN]];
    const fonts = [DISPLAY, SLAB, `900 1px ${SANS}`, DISPLAY, SLAB];
    const lh = h / lines.length; let last = -1;
    lines.forEach((line, r) => {
      const cw = Math.min(w / line.length, lh * 0.78), ox = (w - cw * line.length) / 2;
      [...line].forEach((ch, i) => {
        let s; do s = Math.floor(rnd() * skins.length); while (s === last); last = s;
        const cx = ox + cw * (i + 0.5), cy = lh * (r + 0.5) + (rnd() - 0.5) * 2, bw = cw * (0.98 + rnd() * 0.14), bh = lh * (0.8 + rnd() * 0.13);
        x.save(); x.translate(cx, cy); x.rotate((rnd() - 0.5) * 0.17);
        x.shadowColor = 'rgba(20,20,40,.3)'; x.shadowBlur = 5; x.shadowOffsetY = 3;
        x.fillStyle = skins[s][0]; x.beginPath(); x.moveTo(-bw / 2, -bh / 2 + rnd()); x.lineTo(bw / 2, -bh / 2 + rnd()); x.lineTo(bw / 2 - rnd(), bh / 2); x.lineTo(-bw / 2 + rnd(), bh / 2 - rnd()); x.fill();
        x.shadowColor = 'transparent';
        const fam = fonts[Math.floor(rnd() * fonts.length)];
        const isSans = fam.startsWith('900');
        text(x, ch, 0, bh * 0.045, bh * (fam === DISPLAY ? 0.82 : 0.76), isSans ? SANS : fam, skins[s][1], { weight: isSans ? '900' : '', max: bw * 0.86 });
        x.restore();
      });
    });
  },
  photo(x, w, h, { img, images, caption, sub, grade = 'clean', frame = 2.2, focus, id }) {
    const foot = caption ? 13 : frame;
    x.fillStyle = '#fdfcf8'; x.fillRect(0, 0, w, h);
    x.save(); x.filter = GRADE[grade]; cover(x, images[img], frame, frame, w - frame * 2, h - frame - foot, focus); x.restore();
    if (grade === 'film') { x.fillStyle = 'rgba(200,120,40,.1)'; x.fillRect(frame, frame, w - frame * 2, h - frame - foot); }
    x.save(); x.beginPath(); x.rect(frame, frame, w - frame * 2, h - frame - foot); x.clip(); if (grade !== 'clean') grain(x, w, h, 0.12, seeded(id)); x.restore();
    if (caption) { text(x, caption, frame + 1, h - (sub ? 9 : 6.4), 7.4, HAND, '#2c3140', { align: 'left', max: w - frame * 2 - 2 }); if (sub) text(x, sub, frame + 1, h - 3.7, 4.6, HAND, '#6b7080', { align: 'left', max: w - frame * 2 - 2 }); }
  },
  news(x, w, h, { img, images, paper, date, headline, body, focus = 0.1, id }) {
    const rnd = seeded(id); rough(x, w, h, 0.9, 1.7, rnd); x.fillStyle = '#e9e2d0'; x.fill(); x.save(); x.clip();
    grain(x, w, h, 0.12, rnd, 1600);
    text(x, paper, 4, 5, 2.7, SERIF, '#4b463b', { align: 'left', weight: '700' }); text(x, date, w - 4, 5, 2.1, SANS, '#6a6353', { align: 'right' });
    x.fillStyle = '#3a352b'; x.fillRect(4, 7.4, w - 8, 0.35);
    text(x, headline, w / 2, 14.2, 11, DISPLAY, '#1b1914', { max: w - 8 });
    const ih = h - 21.5 - 15; x.save(); x.filter = GRADE.news; cover(x, images[img], 4, 21, w - 8, ih, focus); x.restore();
    x.save(); x.globalCompositeOperation = 'soft-light'; x.fillStyle = 'rgba(20,16,8,.4)'; const p = 0.95; for (let a = 0; a * p < w - 8; a++) for (let b = 0; b * p < ih; b++) if ((a + b) % 2) { x.beginPath(); x.arc(4 + a * p, 21 + b * p, 0.42, 0, 7); x.fill(); } x.restore();
    x.globalCompositeOperation = 'multiply'; x.fillStyle = '#efe6cf'; x.fillRect(4, 21, w - 8, ih); x.globalCompositeOperation = 'source-over';
    font(x, 2.55, SERIF); x.fillStyle = '#3a352b'; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const cw = (w - 12) / 2, words = body.split(' '), mid = Math.ceil(words.length / 2);
    wrap(x, words.slice(0, mid).join(' '), 4, 21 + ih + 4, cw, 2.9, 4); wrap(x, words.slice(mid).join(' '), 8 + cw, 21 + ih + 4, cw, 2.9, 4);
    x.restore();
  },
  ticket(x, w, h, { head, a, b, score, place, tint = '#ece3b8', color = RED, id }) {
    const r = 1.1; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0);
    for (let q = 0; q < h - 0.1; q += h / 7) x.arc(w, q + h / 14, r, -Math.PI / 2, Math.PI / 2, true);
    x.lineTo(w, h); x.lineTo(0, h); for (let q = h; q > 0.1; q -= h / 7) x.arc(0, q - h / 14, r, Math.PI / 2, -Math.PI / 2, true);
    x.closePath(); x.fillStyle = tint; x.fill(); x.save(); x.clip(); grain(x, w, h, 0.14, seeded(id), 500); x.restore();
    x.strokeStyle = 'rgba(40,35,20,.55)'; x.lineWidth = 0.35; x.strokeRect(3, 2, w - 6, h - 4);
    text(x, head, w / 2, 5.4, 3.7, DISPLAY, '#37321f', { max: w - 10 }); x.fillStyle = 'rgba(40,35,20,.5)'; x.fillRect(5, 8.2, w - 10, 0.25);
    const fw = 9, fh = 5.6, cy = h * 0.53;
    [[a, 5.5], [b, w - 5.5 - fw]].forEach(([c, px]) => { x.save(); x.translate(px, cy - fh / 2 - 0.8); x.beginPath(); x.rect(0, 0, fw, fh); x.save(); x.clip(); FLAGS[c](x, fw, fh); x.restore(); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 0.25; x.stroke(); x.restore(); text(x, c, px + fw / 2, cy + 3.9, 2.3, SANS, '#37321f', { weight: '700' }); });
    text(x, score, w / 2, cy + 0.9, 9.4, SLAB, color, { max: w - 34 });
    text(x, place, w / 2, h - 3.6, 2.3, SANS, '#5a5238', { max: w - 10, weight: '600' });
  },
  badge(x, w, h, { n, top, bottom, color = GREEN, metal = GOLD, ink = '#fff' }) {
    const R = w / 2; x.translate(R, R);
    x.beginPath(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, r = R * (0.965 + 0.035 * Math.cos(a * 32)); x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath();
    x.fillStyle = metal; x.fill();
    x.fillStyle = color; x.beginPath(); x.arc(0, 0, R * 0.87, 0, 7); x.fill();
    x.strokeStyle = '#f7dd8c'; x.lineWidth = R * 0.025; x.beginPath(); x.arc(0, 0, R * 0.8, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 0, R * 0.52, 0, 7); x.stroke();
    const ring = (s, flip) => { font(x, R * 0.18, DISPLAY); x.fillStyle = '#f9e7ae'; x.textAlign = 'center'; x.textBaseline = 'middle'; const step = Math.min(0.2, 2.6 / s.length); [...s].forEach((c, i) => { const a = (i - (s.length - 1) / 2) * step * (flip ? -1 : 1); x.save(); x.rotate(a); x.translate(0, (flip ? 1 : -1) * R * 0.66); x.fillText(c, 0, 0); x.restore(); }); };
    ring(top, false); if (bottom) ring(bottom, true); else { star(x, 0, R * 0.66, R * 0.09, '#f9e7ae'); star(x, -R * 0.2, R * 0.63, R * 0.06, '#f9e7ae'); star(x, R * 0.2, R * 0.63, R * 0.06, '#f9e7ae'); }
    text(x, String(n), 0, R * 0.03, R * 0.62, SLAB, ink, { max: R * 0.88 });
  },
  card(x, w, h, { img, images, name, number, line, color = RED, alt = YELLOW, bg = '#dfe9f2' }) {
    x.fillStyle = '#fdfcf8'; x.beginPath(); x.roundRect(0, 0, w, h, 1.6); x.fill();
    x.save(); x.beginPath(); x.roundRect(1.5, 1.5, w - 3, h - 3, 1); x.clip(); x.fillStyle = color; x.fillRect(0, 0, w, h);
    x.fillStyle = alt; for (let i = -h; i < w; i += 7) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + 3.2, h); x.lineTo(i + h + 3.2, 0); x.lineTo(i + h, 0); x.fill(); }
    x.restore();
    const px = 4.2, py = 4.2, pw = w - 8.4, ph = h - 17.5;
    x.save(); x.beginPath(); x.rect(px, py, pw, ph); x.clip(); x.fillStyle = bg; x.fillRect(px, py, pw, ph);
    x.translate(w / 2, h * 0.42); x.fillStyle = 'rgba(255,255,255,.42)'; for (let i = 0; i < 14; i++) { x.rotate((Math.PI * 2) / 14); x.beginPath(); x.moveTo(0, 0); x.lineTo(-w * 0.16, -h); x.lineTo(w * 0.16, -h); x.fill(); } x.restore();
    x.save(); x.beginPath(); x.rect(px, py, pw, ph); x.clip(); if (images[img]) { const i = images[img], k = (pw * 1.3) / i.width; x.drawImage(i, w / 2 - (i.width * k) / 2, py - 0.5, i.width * k, i.height * k); } x.restore();
    x.fillStyle = INK; x.fillRect(1.5, h - 14.6, w - 3, 13.1); text(x, name, 4.6, h - 9.4, 7.2, DISPLAY, '#fff', { align: 'left', max: w - 21 }); text(x, line, 4.6, h - 4, 2.5, SANS, '#e9ecef', { align: 'left', max: w - 18, weight: '700' });
    x.fillStyle = color; x.beginPath(); x.arc(w - 8.2, h - 10.4, 5.4, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 0.7; x.stroke(); text(x, String(number), w - 8.2, h - 10.1, 6, DISPLAY, '#fff');
    x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 1.6); x.clip(); x.restore();
  },
  shirt(x, w, h, { n, color = '#f7d117', trim = '#0b8a43', ink = trim, stripes }) {
    const b = 2, W = w - b * 2, H = h - b * 2; x.translate(b, b);
    const path = () => { x.beginPath(); x.moveTo(W * 0.34, 0); x.quadraticCurveTo(W * 0.5, H * 0.14, W * 0.66, 0); x.lineTo(W * 0.8, H * 0.05); x.lineTo(W, H * 0.3); x.lineTo(W * 0.84, H * 0.42); x.lineTo(W * 0.77, H * 0.34); x.lineTo(W * 0.78, H); x.lineTo(W * 0.22, H); x.lineTo(W * 0.23, H * 0.34); x.lineTo(W * 0.16, H * 0.42); x.lineTo(0, H * 0.3); x.lineTo(W * 0.2, H * 0.05); x.closePath(); };
    diecut(x, path); x.save(); path(); x.fillStyle = color; x.fill(); x.clip();
    if (stripes) { x.fillStyle = stripes; for (let i = 0; i < 4; i++) x.fillRect(W * (0.25 + i * 0.145), 0, W * 0.07, H); }
    x.strokeStyle = trim; x.lineWidth = 1.5; x.beginPath(); x.moveTo(W * 0.34, 0); x.quadraticCurveTo(W * 0.5, H * 0.14, W * 0.66, 0); x.stroke(); x.beginPath(); x.moveTo(0, H * 0.28); x.lineTo(W * 0.17, H * 0.42); x.moveTo(W, H * 0.28); x.lineTo(W * 0.83, H * 0.42); x.stroke();
    x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(W * 0.7, H * 0.3, W * 0.1, H * 0.7); x.restore();
    if (stripes) { font(x, H * 0.42, DISPLAY); x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeText(String(n), W / 2, H * 0.58); }
    text(x, String(n), W / 2, H * 0.58, H * 0.42, DISPLAY, ink);
  },
  number(x, w, h, { n, color = RED, edge = BLUE }) {
    font(x, h * 0.86, SLAB); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; const y = h * 0.54;
    x.strokeStyle = '#fff'; x.lineWidth = h * 0.24; x.strokeText(n, w / 2, y); x.strokeStyle = edge; x.lineWidth = h * 0.13; x.strokeText(n, w / 2, y); x.strokeStyle = '#fff'; x.lineWidth = h * 0.05; x.strokeText(n, w / 2, y); x.fillStyle = color; x.fillText(n, w / 2, y);
  },
  stamp(x, w, h, { year, line, color = GREEN }) {
    x.beginPath(); x.rect(0, 0, w, h); x.fillStyle = '#fdfcf6'; x.fill(); x.globalCompositeOperation = 'destination-out';
    for (let a = 0; a <= w + 0.1; a += w / 9) [0, h].forEach((q) => { x.beginPath(); x.arc(a, q, 0.8, 0, 7); x.fill(); }); for (let b = 0; b <= h + 0.1; b += h / 11) [0, w].forEach((q) => { x.beginPath(); x.arc(q, b, 0.8, 0, 7); x.fill(); }); x.globalCompositeOperation = 'source-over';
    x.fillStyle = color; x.fillRect(2.2, 2.2, w - 4.4, h - 4.4); PAINTERS.vball(x, w / 2, h * 0.37, w * 0.27); text(x, year, w / 2, h * 0.73, h * 0.2, DISPLAY, '#fff'); text(x, line, w / 2, h * 0.87, h * 0.075, SANS, '#fff', { max: w - 7, weight: '700' });
    x.strokeStyle = 'rgba(20,20,50,.4)'; x.lineWidth = 0.5; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(w * 1.02, h * 0.05, w * (0.32 + i * 0.1), 0, 7); x.stroke(); }
  },
  vball(x, cx, cy, r) { // flat football
    x.save(); x.translate(cx, cy); x.beginPath(); x.arc(0, 0, r, 0, 7); x.fillStyle = '#fff'; x.fill(); x.strokeStyle = INK; x.lineWidth = r * 0.07; x.stroke(); x.clip(); x.fillStyle = INK;
    const pent = (px, py, q, a) => { x.beginPath(); for (let i = 0; i < 5; i++) x.lineTo(px + Math.cos(a + i * 1.2566) * q, py + Math.sin(a + i * 1.2566) * q); x.closePath(); x.fill(); };
    pent(0, 0, r * 0.34, -Math.PI / 2); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566; x.beginPath(); x.moveTo(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3); x.lineTo(Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7); x.stroke(); pent(Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96, r * 0.33, a + Math.PI); }
    x.restore();
  },
  gingham(x, w, h, { a = '#59b83a', b = '#fff', size = 3.4, mix }) {
    pinked(x, w, h, 1.3); x.save(); x.fillStyle = b; x.fill(); x.clip(); x.globalAlpha = 0.55; x.fillStyle = a; for (let i = 0; i < w; i += size * 2) x.fillRect(i, 0, size, h); x.fillStyle = mix || a; for (let j = 0; j < h; j += size * 2) x.fillRect(0, j, w, size);
    x.globalAlpha = 0.12; x.fillStyle = '#000'; for (let i = 0; i < w; i += 0.7) x.fillRect(i, 0, 0.2, h); x.fillStyle = '#fff'; for (let j = 0; j < h; j += 0.7) x.fillRect(0, j, w, 0.25); x.restore();
  },
  sheet(x, w, h, { color = RED, id }) {
    const rnd = seeded(id); rough(x, w, h, 1.1, 2.2, rnd); x.fillStyle = color; x.fill(); x.save(); x.clip(); grain(x, w, h, 0.09, rnd, 2600);
    x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 0.6; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(rnd() * w, 0); x.lineTo(rnd() * w, h); x.stroke(); } x.restore();
  },
  envelope(x, w, h, { id }) {
    const rnd = seeded(id); x.fillStyle = '#c0925a'; x.beginPath(); x.roundRect(0, 0, w, h, 0.8); x.fill(); x.save(); x.clip();
    for (let i = 0; i < 1500; i++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,235,195' : '90,55,20'},.07)`; x.fillRect(rnd() * w, rnd() * h, 0.15 + rnd() * 0.2, 2 + rnd() * 9); } grain(x, w, h, 0.07, rnd, 1600);
    x.beginPath(); x.moveTo(w, 0); x.lineTo(w * 0.7, h * 0.13); x.lineTo(w * 0.7, h * 0.87); x.lineTo(w, h); x.closePath(); x.fillStyle = 'rgba(90,50,10,.12)'; x.fill(); x.strokeStyle = 'rgba(80,45,10,.45)'; x.lineWidth = 0.35; x.stroke(); x.restore();
  },
  tape(x, w, h, { label, color = YELLOW, ink = INK }) {
    pinked(x, w, h, 0.8); x.fillStyle = color; x.fill(); x.save(); x.clip(); x.restore(); x.fillStyle = ink; x.fillRect(0, h * 0.13, w, 0.5); x.fillRect(0, h * 0.84, w, 0.5);
    text(x, label, w / 2, h * 0.53, h * 0.56, DISPLAY, ink, { max: w - 16 }); star(x, 5, h / 2, h * 0.2, ink); star(x, w - 5, h / 2, h * 0.2, ink);
  },
  hazard(x, w, h) { pinked(x, w, h, 0.8); x.fillStyle = YELLOW; x.fill(); x.save(); x.clip(); x.fillStyle = INK; for (let i = -h; i < w; i += 6) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + 3, h); x.lineTo(i + h + 3, 0); x.lineTo(i + h, 0); x.fill(); } x.restore(); },
  label(x, w, h, { title, lines, color = '#f7d62b' }) {
    x.fillStyle = color; x.beginPath(); x.roundRect(0, 0, w, h, 1.2); x.fill(); x.save(); x.translate(w / 2, h / 2); x.rotate(Math.PI / 2);
    text(x, title, 0, -w * 0.24, w * 0.34, DISPLAY, INK, { max: h - 8 }); lines.forEach((l, i) => text(x, l, -h / 2 + 4, w * (0.06 + i * 0.13), w * 0.1, SANS, '#4b4210', { align: 'left', weight: '600', max: h - 8 })); x.restore(); x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 1.2); x.clip(); x.restore();
  },
  stub(x, w, h, { title, lines, tint = '#e6d79c', id }) {
    PAINTERS.sheet(x, w, h, { color: tint, id }); x.strokeStyle = '#5b4a1c'; x.lineWidth = 0.4; x.strokeRect(2.6, 2.6, w - 5.2, h - 5.2); x.setLineDash([1, 1]); x.beginPath(); x.moveTo(w * 0.8, 3); x.lineTo(w * 0.8, h - 3); x.stroke(); x.setLineDash([]);
    text(x, title, w * 0.41, h * 0.45, h * 0.36, DISPLAY, '#3c3112', { max: w * 0.68 }); text(x, lines[0], w * 0.41, h * 0.18, h * 0.1, SANS, '#5b4a1c', { weight: '700', max: w * 0.68 }); text(x, lines[1], w * 0.41, h * 0.78, h * 0.1, SANS, '#5b4a1c', { weight: '700', max: w * 0.68 });
    x.save(); x.translate(w * 0.89, h / 2); x.rotate(Math.PI / 2); text(x, lines[2], 0, 0, h * 0.15, DISPLAY, RED, { max: h - 9 }); x.restore();
  },
  bookings(x, w, h) {
    [[-0.2, YELLOW, 0.36], [0.16, RED, 0.62]].forEach(([r, c, px]) => { x.save(); x.translate(w * px, h * 0.5); x.rotate(r); const a = w * 0.42, b = h * 0.72, p = () => { x.beginPath(); x.roundRect(-a / 2, -b / 2, a, b, 1.2); }; diecut(x, p, 1.8); p(); x.fillStyle = c; x.fill(); x.clip(); x.translate(-a / 2, -b / 2); x.restore(); });
  },
  boot(x, w, h, { color = RED }) {
    const s = w / 100; x.scale(s, s); const p = () => { x.beginPath(); x.moveTo(8, 10); x.bezierCurveTo(16, 16, 28, 16, 38, 8); x.bezierCurveTo(48, 24, 62, 32, 80, 35); x.bezierCurveTo(94, 37, 97, 46, 94, 53); x.lineTo(6, 53); x.bezierCurveTo(1, 40, 10, 28, 8, 10); x.closePath(); };
    const studs = () => { x.beginPath(); [10, 21, 56, 68, 80].forEach((q) => { x.moveTo(q, 53); x.lineTo(q + 9, 53); x.lineTo(q + 7, 61); x.lineTo(q + 2, 61); x.closePath(); }); };
    diecut(x, p, 4); diecut(x, studs, 4); studs(); x.fillStyle = INK; x.fill(); p(); x.fillStyle = color; x.fill(); x.save(); x.clip(); x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(50, 58, 60, 14, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.ellipse(70, 38, 24, 4, 0.14, 0, 7); x.fill();
    x.fillStyle = '#fff'; [0, 1, 2].forEach((i) => { x.beginPath(); x.moveTo(24 + i * 8, 48); x.lineTo(28 + i * 8, 48); x.lineTo(37 + i * 7, 28 + i * 3); x.lineTo(34 + i * 7, 26 + i * 3); x.fill(); }); x.fillRect(0, 48.5, 100, 5); x.restore();
    x.strokeStyle = '#fff'; x.lineWidth = 2; x.lineCap = 'round'; [0, 1, 2, 3].forEach((i) => { x.beginPath(); x.moveTo(40 + i * 7, 15 + i * 5.2); x.lineTo(47 + i * 7, 12 + i * 6); x.stroke(); }); x.fillStyle = INK; x.beginPath(); x.ellipse(23, 12.5, 14, 3, 0.02, 0, 7); x.fill();
  },
  star(x, w, h, { color = YELLOW, edge = '#e8641b' }) { const p = (r) => () => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.52 : r; x.lineTo(w / 2 + Math.cos(a) * q, h * 0.53 + Math.sin(a) * q); } x.closePath(); }; diecut(x, p(w * 0.4), 2.4); x.lineJoin = 'round'; p(w * 0.4)(); x.strokeStyle = edge; x.lineWidth = 2; x.stroke(); x.fillStyle = color; x.fill(); x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(w * 0.4, h * 0.42, w * 0.06, h * 0.035, -0.6, 0, 7); x.fill(); },
  burst(x, w, h, { label, color = RED, ink = '#fff' }) { const rnd = seeded(label), pts = Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2, q = i % 2 ? 0.72 : 0.9 + rnd() * 0.08; return [w / 2 + (Math.cos(a) * q * w) / 2, h / 2 + (Math.sin(a) * q * h) / 2]; }); const p = () => { x.beginPath(); pts.forEach((q) => x.lineTo(...q)); x.closePath(); }; diecut(x, p, 1.7); p(); x.fillStyle = color; x.fill(); x.save(); x.translate(w / 2, h / 2); x.rotate(-0.08); text(x, label, 0, 0.6, h * 0.34, SLAB, ink, { max: w * 0.62 }); x.restore(); },
  heart(x, w, h, { color = RED }) { const p = () => { x.beginPath(); x.moveTo(w / 2, h * 0.86); x.bezierCurveTo(-w * 0.12, h * 0.5, w * 0.16, h * 0.02, w / 2, h * 0.3); x.bezierCurveTo(w * 0.84, h * 0.02, w * 1.12, h * 0.5, w / 2, h * 0.86); }; diecut(x, p, 2.2); p(); x.fillStyle = color; x.fill(); x.fillStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.ellipse(w * 0.32, h * 0.34, w * 0.08, h * 0.05, -0.7, 0, 7); x.fill(); },
  whistle(x, w, h, { color = '#f28c1b' }) { const s = w / 100; x.scale(s, s); const p = () => { x.beginPath(); x.moveTo(38, 16); x.lineTo(94, 16); x.lineTo(94, 34); x.lineTo(67, 36); x.arc(38, 44, 28, -0.2, -Math.PI / 2, false); x.closePath(); }; diecut(x, p, 5); p(); x.fillStyle = color; x.fill(); x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(58, 16, 14, 9); x.fillStyle = '#fff'; x.beginPath(); x.arc(38, 44, 13, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(38, 46, 7, 0, 7); x.fill(); },
  pennant(x, w, h, { flag }) { const p = () => { x.beginPath(); x.moveTo(3, 3); x.lineTo(w - 3, 3); x.lineTo(w - 3, h * 0.66); x.lineTo(w / 2, h - 3); x.lineTo(3, h * 0.66); x.closePath(); }; diecut(x, p, 2); x.save(); p(); x.clip(); FLAGS[flag](x, w, h * 0.92); x.restore(); x.save(); p(); x.clip(); x.restore(); },
  flag(x, w, h, { flag }) { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(0, 0, w, h, 1.4); x.fill(); x.save(); x.beginPath(); x.roundRect(1.6, 1.6, w - 3.2, h - 3.2, 0.6); x.clip(); x.translate(1.6, 1.6); FLAGS[flag](x, w - 3.2, h - 3.2); x.restore(); },
  note(x, w, h, { text: body, color = '#fff3a6', id = 'note' }) {
    const rnd = seeded(id); rough(x, w, h, 0.5, 2, rnd); x.fillStyle = color; x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(60,90,170,.2)'; x.lineWidth = 0.25; for (let q = 8; q < h; q += 6) { x.beginPath(); x.moveTo(0, q); x.lineTo(w, q); x.stroke(); }
    let size = 8.4; x.fillStyle = '#283156'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; font(x, size, HAND); wrap(x, body, 3.4, 7.2, w - 6.5, 6, Math.floor((h - 3) / 6)); x.restore();
  },
  tactic(x, w, h, { path, title, id }) {
    const rnd = seeded(id); rough(x, w, h, 0.7, 1.8, rnd); x.fillStyle = PAPER; x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(70,110,190,.22)'; x.lineWidth = 0.2; for (let a = 0; a < w; a += 3.2) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, h); x.stroke(); } for (let b = 0; b < h; b += 3.2) { x.beginPath(); x.moveTo(0, b); x.lineTo(w, b); x.stroke(); }
    x.strokeStyle = '#26304d'; x.lineWidth = 0.55; x.strokeRect(w * 0.08, h * 0.2, w * 0.84, h * 0.7); x.strokeRect(w * 0.3, h * 0.2, w * 0.4, h * 0.16); x.beginPath(); x.moveTo(w * 0.08, h * 0.9); x.stroke();
    text(x, title, w / 2, h * 0.11, h * 0.13, HAND, '#26304d', { max: w - 6 }); const P = path.map(([a, b]) => [w * (0.08 + a * 0.84), h * (0.2 + b * 0.7)]);
    P.slice(1, -1).forEach(([a, b], i) => { const d = i % 2 ? 4.2 : -4.2; x.strokeStyle = '#26304d'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(a + d - 1.3, b - 1.3); x.lineTo(a + d + 1.3, b + 1.3); x.moveTo(a + d + 1.3, b - 1.3); x.lineTo(a + d - 1.3, b + 1.3); x.stroke(); });
    x.strokeStyle = RED; x.lineWidth = 1; x.lineJoin = 'round'; x.lineCap = 'round'; x.setLineDash([2.2, 1.8]); x.beginPath(); x.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i++) x.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); x.lineTo(...P[P.length - 1]); x.stroke(); x.setLineDash([]); x.beginPath(); x.arc(...P[0], 1.6, 0, 7); x.fillStyle = RED; x.fill(); star(x, ...P[P.length - 1], 2.6, RED); x.restore();
  },
  scribble(x, w, h, { text: body, color = '#26304d', size = 9 }) { font(x, size, HAND); x.fillStyle = color; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; wrap(x, body, 0.5, size * 0.72, w - 1, size * 0.72); },
  render(x, w, h, { model, images }) { const i = images[`model:${model}`]; if (i) x.drawImage(i, 0, 0, w, h); },
  sheetText(x, w, h, { title, body, id }) {
    PAINTERS.sheet(x, w, h, { color: '#f4efe0', id }); text(x, title, 6, 12, 10, DISPLAY, INK, { align: 'left', max: w - 12 }); x.fillStyle = RED; x.fillRect(6, 19, 14, 0.9);
    font(x, 4.1, SERIF); x.fillStyle = '#3a372e'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; let y = 27; body.forEach((b) => { y += wrap(x, b, 6, y, w - 12, 5) * 5 + 3; });
  },
};
