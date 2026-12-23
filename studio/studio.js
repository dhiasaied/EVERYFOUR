import { vert, frag } from './shader.js';
import { SCENES, KITS, hex, solve, RX } from './scenes.js';

const cv = document.getElementById('c');
const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, premultipliedAlpha: true, alpha: true });
const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
const pr = gl.createProgram();
gl.attachShader(pr, mk(gl.VERTEX_SHADER, vert)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(pr);
if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
const U = (n) => gl.getUniformLocation(pr, n);

function kitTexture(figs) {
  const k = document.createElement('canvas'); k.width = 6 * 256; k.height = 768; const x = k.getContext('2d');
  figs.forEach((g, i) => [0, 1].forEach((back) => {
    const K = KITS[g.kit]; x.save(); x.translate(i * 256, back ? 384 : 0); x.beginPath(); x.rect(0, 0, 256, 384); x.clip();
    x.fillStyle = K.shirt; x.fillRect(0, 0, 256, 384); x.fillStyle = K.trim;
    if (K.pattern === 'stripes') for (let s = -1; s < 6; s++) x.fillRect(128 - 22 + (s - 2) * 88 + 0, 0, 44, 384);
    if (K.pattern === 'pin') for (let s = 0; s < 9; s++) x.fillRect(s * 32 + 2, 0, 13, 384);
    if (K.pattern === 'band') { x.fillStyle = '#fff'; x.fillRect(0, 118, 256, 10); x.fillStyle = K.trim; x.fillRect(0, 132, 256, 30); x.fillStyle = '#fff'; x.fillRect(0, 166, 256, 10); }
    if (K.pattern === 'sleeve') { x.fillRect(10, 0, 9, 384); x.fillRect(237, 0, 9, 384); }
    x.fillStyle = K.trim; x.beginPath(); x.ellipse(128, back ? 18 : 22, 40, back ? 26 : 36, 0, 0, 7); x.fill();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (g.num) {
      x.font = `${back ? 168 : 74}px Anton`; x.fillStyle = K.pattern === 'stripes' || K.pattern === 'pin' ? K.num : K.num;
      if (K.pattern === 'stripes') { x.strokeStyle = '#fff'; x.lineWidth = 10; x.strokeText(g.num, 128, back ? 205 : 200); }
      x.fillText(g.num, 128, back ? 205 : 200);
      if (!back) { x.beginPath(); x.moveTo(168, 96); x.lineTo(196, 96); x.lineTo(194, 122); x.lineTo(182, 134); x.lineTo(170, 122); x.closePath(); x.fill(); }
    }
    x.restore();
  }));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}
const colMajor = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];

window.renderScene = async (name, ss = 2) => {
  await document.fonts.load('40px Anton');
  const S = SCENES[name], W = S.w * ss, H = S.h * ss; cv.width = W; cv.height = H; gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  const n = S.figs.length, J = new Float32Array(108 * 3), T = new Float32Array(54), HM = new Float32Array(54);
  const arr = (k) => new Float32Array(S.figs.flatMap((g) => k(g)).concat(new Array(18).fill(0)).slice(0, 18));
  S.figs.forEach((g, i) => { const r = solve(g); r.J.forEach((v, q) => J.set(v, (i * 18 + q) * 3)); T.set(colMajor(r.T), i * 9); HM.set(colMajor(r.H), i * 9); });
  gl.uniform3fv(U('J'), J); gl.uniformMatrix3fv(U('T'), false, T); gl.uniformMatrix3fv(U('H'), false, HM);
  gl.uniform1i(U('uN'), n);
  gl.uniform3fv(U('cShirt'), arr((g) => hex(KITS[g.kit].shirt))); gl.uniform3fv(U('cShort'), arr((g) => hex(KITS[g.kit].shorts))); gl.uniform3fv(U('cSock'), arr((g) => hex(KITS[g.kit].sock)));
  gl.uniform3fv(U('cSkin'), arr((g) => hex(g.skin))); gl.uniform3fv(U('cHair'), arr((g) => hex(g.hair))); gl.uniform3fv(U('cBoot'), arr((g) => hex(g.boot)));
  gl.uniform4fv(U('uOpt'), new Float32Array(S.figs.flatMap((g) => [g.style, g.gloves ? 1 : 0, g.long ? 1 : 0, g.scale]).concat(new Array(24).fill(1)).slice(0, 24)));
  kitTexture(S.figs);
  gl.uniform2f(U('uRes'), W, H); gl.uniform3fv(U('uCam'), S.cam); gl.uniform3fv(U('uTgt'), S.tgt); gl.uniform1f(U('uFov'), S.fov * (S.bg === 1 ? 1 : 1)); gl.uniform1f(U('uRoll'), S.roll || 0);
  gl.uniform4fv(U('uBall'), S.ball || [0, 0, 0, 0]); gl.uniform4fv(U('uCup'), S.cup || [0, 0, 0, 0]); gl.uniformMatrix3fv(U('uCupR'), false, new Float32Array(colMajor(RX(-.12))));
  const sl = Math.hypot(...S.sun); gl.uniform3fv(U('uSun'), S.sun.map((v) => v / sl)); gl.uniform3fv(U('uSunC'), hex(S.sunC)); gl.uniform3fv(U('uSky'), hex(S.sky)); gl.uniform3fv(U('uGrass'), hex(S.grass));
  const cr = S.crowd || ['#888888', '#888888', '#888888']; gl.uniform3fv(U('uCrowdA'), hex(cr[0])); gl.uniform3fv(U('uCrowdB'), hex(cr[1])); gl.uniform3fv(U('uBoard'), hex(cr[2]));
  gl.uniform1i(U('uBg'), S.bg); gl.uniform1f(U('uNight'), S.night || 0); gl.uniform1f(U('uNet'), S.net || 0); gl.uniform1f(U('uSeed'), name.length * 7 + name.charCodeAt(1)); gl.uniform1f(U('uConf'), S.conf || 0); gl.uniform1f(U('uLine'), S.line || 0);
  gl.enable(gl.SCISSOR_TEST); const t = 160 * ss; const px = new Uint8Array(4);
  for (let y = 0; y < H; y += t) for (let x = 0; x < W; x += t) { gl.scissor(x, y, t, t); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }
  gl.disable(gl.SCISSOR_TEST);
  const out = document.createElement('canvas'); out.width = S.w; out.height = S.h; const o = out.getContext('2d'); o.imageSmoothingQuality = 'high'; o.drawImage(cv, 0, 0, S.w, S.h);
  return out.toDataURL('image/webp', .86);
};
window.sceneNames = Object.keys(SCENES);
window.studioReady = true;
