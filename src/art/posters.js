/*
 * One flat poster per tournament, drawn for this site. No gradients, no photographs, no official artwork.
 * Each entry gives [background, band, band ink] and a function returning SVG shapes for a 300 × 420 sheet.
 * The band (y 336 to 420) carries the year, which is added by whoever draws the poster.
 */
const r = (x, y, w, h, c, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${o}/>`;
const c = (x, y, q, f, o = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
const p = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
const l = (d, s, w = 4, o = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const star = (x, y, q, f, rot = -90) => p(`M${times(10, (i) => { const a = ((rot + i * 36) * Math.PI) / 180, k = i % 2 ? q * 0.4 : q; return `${i ? 'L' : ''}${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`; })}Z`, f);

let clip = 0;
/** A flat football. style: laces | telstar | plain */
const ball = (x, y, q, a = '#fff', b = '#12211a', style = 'telstar') => {
  const id = `b${(clip += 1)}`, pent = (px, py, s, rot) => p(`M${times(5, (i) => { const t = ((rot + i * 72) * Math.PI) / 180; return `${i ? 'L' : ''}${(px + Math.cos(t) * s).toFixed(1)} ${(py + Math.sin(t) * s).toFixed(1)}`; })}Z`, b);
  const inside = style === 'telstar'
    ? pent(x, y, q * 0.34, -90) + times(5, (i) => { const t = ((-90 + i * 72) * Math.PI) / 180, X = x + Math.cos(t) * q * 0.95, Y = y + Math.sin(t) * q * 0.95; return l(`M${x + Math.cos(t) * q * 0.34} ${y + Math.sin(t) * q * 0.34}L${X} ${Y}`, b, q * 0.05) + pent(X, Y, q * 0.33, 90 + i * 72); })
    : style === 'laces' ? l(`M${x - q} ${y - q * 0.32}H${x + q}M${x - q} ${y + q * 0.32}H${x + q}M${x} ${y - q}V${y - q * 0.32}M${x} ${y + q * 0.32}V${y + q}M${x - q * 0.3} ${y - q * 0.12}h${q * 0.6}M${times(4, (i) => `${i ? 'M' : ''}${x - q * 0.24 + i * q * 0.16} ${y - q * 0.22}v${q * 0.2}`)}`, b, q * 0.055) : '';
  return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${q}"/></clipPath>${c(x, y, q, a)}<g clip-path="url(#${id})">${inside}</g>`;
};

const INK = '#12211a', W = '#ffffff', G = '#0f7b3e', Y = '#ffc928', R = '#e63b2e', B = '#2457d6', S = '#9fd3f2', C = '#f6e7c8';

const POSTERS = {
  // the tower of the Centenario over the stands
  1930: [S, INK, W, () => c(232, 78, 44, Y) + r(128, 40, 44, 236, W) + r(138, 20, 24, 24, W) + l('M150 20V2', INK, 4) + p('M150 2h34l-10 9 10 9h-34z', B) + times(7, (i) => r(138, 58 + i * 28, 24, 12, B)) + p('M98 150h30v14H98zM172 150h30v14h-30z', W) + p('M0 262Q150 204 300 262V336H0Z', INK) + times(3, (j) => times(16, (i) => c(12 + i * 18.4, 282 + j * 17 - Math.sin((i / 15) * 3.14) * 24, 5, [Y, W, B, S][(i + j * 3) % 4]))) + ball(56, 206, 26, '#c07a3a', '#5e3414', 'laces')],
  // arches, with a ball in one of them
  1934: [C, R, W, () => p('M22 336V150Q150 70 278 150V336Z', '#d98242') + r(22, 214, 256, 8, '#8d4218') + r(22, 146, 256, 8, '#8d4218', 'opacity="0"') + times(2, (j) => times(5, (i) => p(`M${40 + i * 46} ${336 - j * 122}v-54a18 18 0 0 1 36 0v54z`, j ? '#8d4218' : INK))) + p('M150 14l14 34h-28z', G) + r(146, 46, 8, 58, INK) + ball(150, 316, 17, '#c98645', '#5e3414', 'laces')],
  // the Eiffel Tower standing on the ball
  1938: [B, W, B, () => p('M150 14L160 96L176 168L214 254H180Q150 214 120 254H86L124 168L140 96Z', W) + r(112, 164, 76, 9, B) + r(130, 96, 40, 7, B) + l('M133 168L160 104M167 168L140 104M110 246L172 176M190 246L128 176', B, 4) + r(147, 4, 6, 16, R) + ball(150, 338, 88, '#c98645', '#5e3414', 'laces')],
  // Sugarloaf, cable car, full stadium
  1950: [Y, G, W, () => c(74, 74, 36, R) + p('M150 262C156 170 178 84 214 84S266 170 300 236V262Z', INK) + p('M0 262C20 196 52 170 86 170S140 222 152 262Z', '#1d6b43') + l('M86 170L214 86', INK, 3) + r(136, 128, 30, 18, R, 'rx="4"') + l('M151 128V119', INK, 3) + p('M0 252Q150 226 300 252V336H0Z', S) + p('M18 300Q150 250 282 300V336H18Z', W) + p('M42 312Q150 278 258 312V336H42Z', G) + ball(150, 312, 15, W, INK, 'plain')],
  // the Matterhorn in the rain at Bern
  1954: [R, INK, W, () => p('M8 336L118 116L146 60L170 92L190 84L292 336Z', W) + p('M146 60L170 92L190 84L292 336H182L156 214L172 150Z', '#c9d3cf') + times(26, (i) => { const x = (i * 47) % 300, y = (i * 83) % 300; return l(`M${x} ${y}l-7 20`, S, 3.4); }) + ball(94, 284, 34, '#d98b35', '#5e3414', 'laces')],
  // a painted wooden horse
  1958: [B, Y, INK, () => p('M66 300V196Q60 150 104 146H176L188 92Q194 62 224 58L230 44L240 62Q268 78 270 112L240 124L230 118Q226 176 236 200V300H200V236Q152 222 104 236V300Z', R) + p('M112 146h54v40q-27 22-54 0z', Y) + p('M122 150h34v28q-17 14-34 0z', B) + l('M190 100Q212 108 228 118M196 78Q220 84 250 80M184 128Q206 138 230 138', Y, 6) + c(236, 82, 5, INK) + times(5, (i) => c(76 + i * 7, 210 + (i % 2) * 16, 5, W)) + times(4, (i) => c(210 + (i % 2) * 14, 196 + i * 18, 5, W)) + l('M66 196Q44 210 46 246', Y, 9) + ball(150, 296, 30, '#d98b35', '#5e3414', 'laces')],
  // the ball rising over the Andes
  1962: [INK, R, W, () => ball(196, 104, 62, '#e7b650', '#7a4d14', 'laces') + times(20, (i) => c((i * 71) % 300, (i * 37) % 170, i % 3 ? 1.8 : 3, W)) + p('M0 336V240L58 158L104 218L156 128L212 224L250 180L300 246V336Z', B) + p('M58 158L78 184L62 192L48 182L38 186ZM156 128L182 172L164 164L152 180L134 166ZM250 180L268 204L252 200L238 208L232 200Z', W) + p('M0 336V290Q70 262 150 288T300 280V336Z', G)],
  // Wembley's twin towers
  1966: [W, R, W, () => r(0, 0, 300, 100, B) + times(2, (i) => { const x = 30 + i * 166; return r(x, 130, 74, 206, '#e6e2d6') + p(`M${x} 130a37 40 0 0 1 74 0z`, '#c9c3b1') + l(`M${x + 37} 90V40`, INK, 4) + r(x + 37, 40, 42, 26, W) + r(x + 37, 49, 42, 8, R) + r(x + 52, 40, 8, 26, R) + times(3, (j) => p(`M${x + 24} ${206 + j * 48}v-22a13 13 0 0 1 26 0v22z`, INK)); }) + r(104, 226, 92, 110, '#d6d0be') + times(3, (i) => p(`M${112 + i * 28} 336v-50a10 10 0 0 1 20 0v50z`, INK)) + ball(150, 176, 30, '#f0801f', '#7a3506', 'laces')],
  // rings spreading from the Telstar
  1970: ['#f2609e', INK, W, () => times(7, (i) => c(150, 170, 232 - i * 28, i % 2 ? '#f2609e' : i % 4 ? '#ffc928' : W)) + ball(150, 170, 62)],
  // the tent roof and television tower in Munich
  1974: [G, INK, Y, () => r(222, 34, 9, 250, W) + p('M206 112h41l-7 22h-27z', W) + r(212, 94, 29, 10, W) + l('M226 34V8', R, 5) + times(4, (i) => { const x = -30 + i * 84; return l(`M${x + 46} ${156 + (i % 2) * 22}V336`, INK, 5) + p(`M${x} 262Q${x + 36} 226 ${x + 46} ${156 + (i % 2) * 22}Q${x + 60} 226 ${x + 104} 262Q${x + 52} 246 ${x} 262Z`, i % 2 ? '#e9efe2' : W); }) + p('M0 280Q150 250 300 280V336H0Z', '#0a5a2d') + ball(82, 74, 40)],
  // ticker tape and raised arms
  1978: [S, W, INK, () => r(0, 0, 60, 336, W) + r(120, 0, 60, 336, W) + r(240, 0, 60, 336, W) + times(44, (i) => { const x = (i * 67) % 296, y = (i * 41) % 230; return r(x, y, 12, 5, [INK, Y, B][i % 3], `transform="rotate(${(i * 47) % 180} ${x} ${y})"`); }) + p('M96 336V244L48 150L70 138L122 206H178L230 138L252 150L204 244V336Z', B) + r(138, 206, 24, 130, W) + c(150, 176, 30, '#c98a5b') + p('M118 180Q112 134 150 134T182 180Q176 154 150 156T118 180Z', INK) + p('M48 150l-10-22 14-8 18 18zM252 150l10-22-14-8-18 18z', '#c98a5b')],
  // a windmill in La Mancha
  1982: [Y, R, W, () => c(224, 84, 48, R) + p('M106 336L122 152H190L206 336Z', W) + p('M114 156L156 104L198 156Z', INK) + p('M142 336V288a14 14 0 0 1 28 0V336Z', B) + r(146, 196, 20, 24, B) + `<g transform="rotate(24 156 146)">${times(4, (i) => `<g transform="rotate(${i * 90} 156 146)">${l('M156 146V34', INK, 5)}${r(156, 40, 28, 84, '#f6e7c8')}${l('M156 61h28M156 82h28M156 103h28M184 40v84', INK, 2.5)}</g>`)}</g>` + c(156, 146, 8, INK) + p('M0 336V314Q70 296 150 316T300 306V336Z', '#d98242') + ball(54, 298, 25)],
  // a stepped pyramid and the noon sun
  1986: [G, R, W, () => c(150, 88, 62, Y) + times(12, (i) => `<g transform="rotate(${i * 30} 150 88)">${p('M150 8l8 14h-16z', Y)}</g>`) + times(6, (i) => r(22 + i * 22, 304 - i * 32, 256 - i * 44, 33, i % 2 ? '#f0803a' : '#f7a04b')) + r(128, 130, 44, 24, R) + r(143, 136, 14, 18, INK) + times(12, (i) => r(134, 156 + i * 15, 32, 7, i % 2 ? W : R)) + ball(60, 206, 25, W, '#1c6a4a')],
  // Pisa, leaning on the ball
  1990: ['#dfeee0', G, W, () => `<g transform="rotate(9 150 336)">${times(6, (i) => r(104, 78 + i * 44, 96, 44, W) + r(98, 74 + i * 44, 108, 7, R) + times(5, (j) => p(`M${110 + j * 18} ${118 + i * 44}v-18a6 6 0 0 1 12 0v18z`, INK)))}${r(118, 40, 68, 36, W)}${r(112, 34, 80, 7, R)}${times(3, (j) => p(`M${128 + j * 18} 76v-16a6 6 0 0 1 12 0v16z`, INK))}</g>` + p('M0 336V320H300V336Z', G) + ball(256, 288, 34)],
  // a palm-lined stadium at noon
  1994: [B, R, W, () => times(7, (i) => r(0, 196 + i * 20, 300, 10, i % 2 ? W : R)) + c(150, 196, 84, Y) + times(2, (k) => { const x = k ? 250 : 48, y = k ? 104 : 74; return p(`M${x - 5} 336L${x - 3} ${y}h6L${x + 7} 336Z`, INK) + times(6, (i) => { const a = -200 + i * 44, dx = Math.cos((a * Math.PI) / 180) * 52, dy = Math.sin((a * Math.PI) / 180) * 34; return p(`M${x} ${y}Q${x + dx * 0.6} ${y + dy - 22} ${x + dx} ${y + dy + 14}Q${x + dx * 0.5} ${y + dy * 0.6} ${x} ${y}Z`, INK); }); }) + star(150, 60, 26, W) + star(108, 40, 11, W) + star(192, 40, 11, W) + p('M0 336V302Q150 258 300 302V336Z', G) + ball(150, 290, 32, W, '#1a2c63')],
  // a rooster keeping goal
  1998: [W, B, W, () => c(150, 168, 128, B) + p('M92 276Q56 196 112 168Q126 160 132 128Q138 92 172 92Q206 94 206 130Q236 170 214 222Q200 262 160 276Z', W) + p('M96 258Q34 250 26 170Q52 196 70 186Q40 160 56 118Q74 156 96 160Q84 128 104 108Q124 146 118 176Z', R) + p('M142 96Q132 66 152 72Q156 50 170 66Q186 48 188 72Q206 70 198 98Z', R) + p('M204 122L236 132L204 142Z', Y) + p('M196 144Q212 160 200 174Q186 164 190 146Z', R) + c(184, 118, 6, INK) + l('M150 276V314M182 270V314M138 316H160M170 316H194', Y, 8) + ball(244, 292, 28, W, B)],
  // Mount Fuji, a red sun, a hanok roof
  2002: [C, R, W, () => c(202, 102, 66, R) + p('M20 336L122 142Q150 126 178 142L290 336Z', B) + p('M96 192L122 142Q150 126 178 142L206 192L186 184L170 204L150 186L130 204L114 184Z', W) + p('M8 254Q60 246 76 214Q92 246 144 254L136 266H16Z', INK) + r(28, 266, 96, 44, W) + times(4, (i) => r(28 + i * 29, 266, 9, 44, R)) + p('M0 336V312Q75 296 150 312T300 312V336Z', G) + ball(224, 292, 26, W, '#c99a35')],
  // the Brandenburg Gate
  2006: [Y, INK, Y, () => r(36, 128, 228, 26, W) + r(30, 116, 240, 12, INK) + r(84, 92, 132, 24, W) + r(24, 304, 252, 32, INK) + times(6, (i) => r(42 + i * 40.4, 158, 16, 146, W) + r(38 + i * 40.4, 152, 24, 8, INK)) + ball(150, 58, 34, W, INK) + times(5, (i) => c(66 + i * 42, 292, 9, [R, INK, B, R, G][i]) + r(57 + i * 42, 300, 18, 26, [R, INK, B, R, G][i], 'rx="5"')) + r(0, 326, 300, 10, R)],
  // a giraffe at sunset
  2010: ['#f0803a', G, Y, () => c(92, 122, 70, Y) + p('M0 336V286Q150 262 300 286V336Z', INK) + l('M60 288V226', INK, 9) + p('M4 226Q18 194 62 200Q108 192 120 226Z', INK) + p('M206 336V262Q196 236 200 206L206 92Q194 78 170 82L168 70Q190 54 212 56L216 42L222 56Q236 62 232 86L246 214Q286 232 282 336H262V270H226V336Z', C) + times(11, (i) => r([212, 222, 210, 224, 212, 226, 214, 232, 250, 262, 222][i], [98, 116, 136, 154, 176, 192, 214, 224, 244, 268, 246][i], 13, 12, '#b5562a', 'rx="3"')) + c(210, 68, 4, INK) + ball(70, 300, 28, W, '#c99a35')],
  // a toucan
  2014: [G, Y, INK, () => p('M-10 60Q70 40 90 130Q30 130 -10 60ZM310 200Q220 190 214 290Q280 280 310 200ZM20 336Q30 230 110 250Q100 320 20 336Z', '#0a5a2d') + p('M118 306Q72 236 100 160Q116 102 168 100Q214 104 212 150Q216 238 160 306Z', INK) + p('M146 118Q196 108 206 148Q208 192 172 206Q136 190 138 148Z', W) + p('M196 112Q280 92 290 164Q286 186 268 192Q262 156 202 158Z', '#f57c1f') + p('M268 192Q262 156 244 150L282 128Q296 160 290 178Z', INK) + c(182, 136, 12, B) + c(182, 136, 5, INK) + l('M20 312Q150 292 284 314', '#7a4d14', 13) + l('M128 300v18M150 300v18', Y, 7) + p('M118 306L96 336H140Z', R) + ball(62, 90, 32, W, '#1f8a5b')],
  // domes against a night sky
  2018: [B, R, W, () => [[150, 84, 30, R, W], [78, 146, 24, G, Y], [222, 146, 24, Y, R], [36, 204, 19, W, B], [264, 204, 19, W, R]].map(([x, y, q, a, b]) => r(x - q * 0.72, y + q, q * 1.44, 336 - y - q, C) + p(`M${x} ${y - q * 1.7}Q${x + q * 0.2} ${y - q} ${x + q} ${y - q * 0.2}Q${x + q * 1.25} ${y + q * 0.7} ${x + q * 0.7} ${y + q}H${x - q * 0.7}Q${x - q * 1.25} ${y + q * 0.7} ${x - q} ${y - q * 0.2}Q${x - q * 0.2} ${y - q} ${x} ${y - q * 1.7}Z`, a) + l(`M${x} ${y - q * 1.1}Q${x + q * 0.5} ${y} ${x + q * 0.2} ${y + q * 0.8}M${x - q * 0.6} ${y - q * 0.3}Q${x - q * 0.4} ${y + q * 0.3} ${x - q * 0.5} ${y + q * 0.8}`, b, 5) + l(`M${x} ${y - q * 1.7}v-12`, Y, 4) + p(`M${x - 7} ${y + q * 2.6}v-14a7 7 0 0 1 14 0v14z`, INK)).join('') + r(0, 300, 300, 36, R) + times(8, (i) => p(`M${8 + i * 38} 336v-16a10 10 0 0 1 20 0v16z`, INK)) + ball(150, 296, 30, W, '#3a3f47')],
  // a dhow under the moon
  2022: ['#7d1f3f', C, '#7d1f3f', () => c(216, 88, 48, C) + c(236, 76, 42, '#7d1f3f') + times(12, (i) => star((i * 83 + 20) % 180, (i * 47 + 20) % 170, 4 + (i % 3) * 2, C)) + l('M126 262V96', C, 6) + p('M130 92Q226 160 220 238H130Z', W) + p('M120 118Q58 176 66 238H120Z', Y) + p('M34 250H262Q250 300 206 304H88Q50 300 34 250Z', INK) + r(44, 262, 206, 7, R) + p('M0 336V300Q38 284 75 300T150 300T225 300T300 300V336Z', '#3b8fb8') + ball(262, 226, 24, W, B)],
  // a maple leaf, an eagle's sun and a star, one for each host
  2026: [INK, W, INK, () => p('M0 0H100V336H0Z', R) + p('M100 0H200V336H100Z', G) + p('M200 0H300V336H200Z', B) + p('M50 52L60 74L74 66L70 96L88 82L92 94L104 92L98 110L104 116L76 138L80 148L54 144V172H46V144L20 148L24 138L-4 116L2 110L-4 92L8 94L12 82L30 96L26 66L40 74Z', W, 'transform="translate(8 26) scale(.84)"') + r(140, 82, 20, 110, W, 'rx="10"') + l('M150 160H124Q116 160 116 150V126M150 144H176Q184 144 184 134V112', W, 15) + star(250, 128, 44, W) + ball(150, 268, 52, W, INK)],
};

/** Poster colours, for pages that echo them. */
export const posterInk = (year) => ({ bg: POSTERS[year][0], band: POSTERS[year][1], ink: POSTERS[year][2] });
/** Art and band as SVG markup, without lettering. */
const sheets = new Map();
export const posterArt = (year) => { if (!sheets.has(year)) sheets.set(year, sheet(year)); return sheets.get(year); };
const sheet = (year) => { const [bg, band, , draw] = POSTERS[year]; return `<rect width="300" height="420" fill="${bg}"/><g clip-path="url(#sheet${year})">${draw()}</g><clipPath id="sheet${year}"><rect width="300" height="336"/></clipPath><rect y="336" width="300" height="84" fill="${band}"/>`; };
export const POSTER_YEARS = Object.keys(POSTERS).map(Number);

const cache = new Map();
/** The finished poster, year included, as a canvas for the 3D boards. */
export function posterCanvas(year, label, width = 384) {
  const key = `${year}-${width}`;
  if (!cache.has(key)) cache.set(key, (async () => {
    const k = width / 300, el = document.createElement('canvas'); el.width = width; el.height = 420 * k;
    const img = new Image(); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${420 * k}" viewBox="0 0 300 420">${posterArt(year)}</svg>`)}`;
    await img.decode(); await document.fonts.load('60px Anton');
    const x = el.getContext('2d'); x.drawImage(img, 0, 0); x.scale(k, k); x.fillStyle = POSTERS[year][2]; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '62px Anton'; x.fillText(String(year), 150, 381);
    return el;
  })());
  return cache.get(key);
}
