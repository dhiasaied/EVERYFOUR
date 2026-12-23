// Every "photograph" in the album is a staged scene: players, kit colours, camera and film grade.
const c = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.pow(v / 255, 2.2)); };
export const hex = c;

export const KITS = {
  brazil: { shirt: '#f7d117', trim: '#0b8a43', shorts: '#1c4fa8', sock: '#ffffff', num: '#0b8a43' },
  brazil58: { shirt: '#1d55b5', trim: '#ffffff', shorts: '#ffffff', sock: '#e9e9e9', num: '#ffffff' },
  sweden: { shirt: '#f4c81c', trim: '#1d55b5', shorts: '#1d55b5', sock: '#f4c81c', num: '#1d55b5' },
  italy: { shirt: '#2262c4', trim: '#ffffff', shorts: '#ffffff', sock: '#2262c4', num: '#ffffff' },
  dutch: { shirt: '#f26a12', trim: '#111111', shorts: '#ffffff', sock: '#f26a12', num: '#111111', pattern: 'sleeve' },
  germany: { shirt: '#f4f4ef', trim: '#161616', shorts: '#161616', sock: '#f4f4ef', num: '#161616' },
  tunisia: { shirt: '#d3202c', trim: '#ffffff', shorts: '#ffffff', sock: '#d3202c', num: '#ffffff' },
  mexico: { shirt: '#0c7a4d', trim: '#ffffff', shorts: '#ffffff', sock: '#b3202a', num: '#ffffff' },
  argentina: { shirt: '#f6f8fa', trim: '#6db5e8', shorts: '#14171f', sock: '#f6f8fa', num: '#14171f', pattern: 'stripes' },
  argBlue: { shirt: '#21408f', trim: '#7fb8ea', shorts: '#14171f', sock: '#dfe8f2', num: '#dfe3ea', pattern: 'pin' },
  england: { shirt: '#f7f7f4', trim: '#c51f2c', shorts: '#f7f7f4', sock: '#f7f7f4', num: '#c51f2c' },
  france: { shirt: '#1d3a94', trim: '#d8283a', shorts: '#f6f6f6', sock: '#d8283a', num: '#ffffff', pattern: 'band' },
  france18: { shirt: '#1a2c63', trim: '#e8c25a', shorts: '#f6f6f6', sock: '#d8283a', num: '#ffffff' },
  portugal: { shirt: '#c21a2b', trim: '#0f7a46', shorts: '#c21a2b', sock: '#0f7a46', num: '#f3d36a' },
  white: { shirt: '#f7f7f8', trim: '#c9a24a', shorts: '#f7f7f8', sock: '#f7f7f8', num: '#23305f' },
  spain: { shirt: '#c91d2b', trim: '#f4c430', shorts: '#1c2c5c', sock: '#1c2c5c', num: '#f4c430' },
  keeper: { shirt: '#1fae7a', trim: '#0d4a36', shorts: '#0d4a36', sock: '#1fae7a', num: '#ffffff' },
  keeperGrey: { shirt: '#5a6470', trim: '#e9e9e9', shorts: '#23272e', sock: '#5a6470', num: '#ffffff' },
  dark: { shirt: '#22262f', trim: '#c9a24a', shorts: '#22262f', sock: '#22262f', num: '#c9a24a' },
};
const SKIN = { a: '#e9b48e', b: '#c98a60', c: '#8d5636', d: '#5f3a26', e: '#d79d74' };
const HAIR = { k: '#17110e', b: '#3b2417', l: '#8a5a2b', y: '#c99b4a', g: '#6d655c' };

// limb directions in body space: x = the player's left, y = up, z = forward
const P = {
  stand: { aL: [[.35, -1, .02], [.12, -1, .25]], aR: [[-.35, -1, .02], [-.12, -1, .25]], lL: [[.13, -1, .02], [.05, -1, -.03]], lR: [[-.13, -1, .02], [-.05, -1, -.03]] },
  arms: { aL: [[.26, -1, .38], [-1, .22, .34]], aR: [[-.26, -1, .5], [1, .05, .5]], lL: [[.17, -1, 0], [.06, -1, 0]], lR: [[-.17, -1, 0], [-.06, -1, 0]] },
  hips: { aL: [[.9, -.8, -.25], [-.72, -.75, .35]], aR: [[-.9, -.8, -.25], [.72, -.75, .35]], lL: [[.17, -1, 0], [.06, -1, 0]], lR: [[-.17, -1, 0], [-.06, -1, 0]] },
  ballArm: { aL: [[.5, -1, .1], [.35, -.35, .8]], aR: [[-.9, -.8, -.25], [.72, -.75, .35]], lL: [[.15, -1, 0], [.05, -1, 0]], lR: [[-.15, -1, 0], [-.05, -1, 0]] },
  run: { lean: .2, aL: [[.35, -.75, -.75], [.05, -.35, .9]], aR: [[-.35, -.7, .65], [.1, .55, .85]], lL: [[.05, -.55, .85], [0, -1, -.25]], lR: [[-.06, -1, -.42], [0, -.35, -1]] },
  dribble: { lean: .28, roll: -.12, aL: [[1, -.35, .1], [.7, -.2, .5]], aR: [[-.9, -.55, -.35], [-.5, -.7, .4]], lL: [[.12, -.75, .75], [0, -1, -.15]], lR: [[-.12, -1, -.3], [0, -.65, -.85]] },
  tackle: { lean: .1, aL: [[.9, -.3, -.4], [.6, -.6, .1]], aR: [[-.9, -.1, .1], [-.6, .1, .4]], lL: [[.2, -.35, 1], [.02, -.3, 1]], lR: [[-.35, -.6, .4], [0, -.45, -1]] },
  shoot: { lean: -.12, roll: .12, aL: [[1, -.05, .35], [.8, .2, .4]], aR: [[-.9, -.5, -.6], [-.5, -.7, -.1]], lL: [[.1, -1, -.1], [.02, -1, -.16]], lR: [[-.1, -.45, .95], [.05, .05, 1]] },
  lift: { lean: -.08, head: .28, aL: [[.42, 1, .22], [-.32, 1, .1]], aR: [[-.42, 1, .22], [.32, 1, .1]], lL: [[.16, -1, .05], [.05, -1, -.05]], lR: [[-.16, -1, .05], [-.05, -1, -.05]] },
  arms_up: { lean: -.1, head: .3, aL: [[.8, .8, .1], [.35, 1, .1]], aR: [[-.8, .8, .1], [-.35, 1, .1]], lL: [[.18, -1, .05], [.05, -1, -.1]], lR: [[-.18, -1, .05], [-.05, -1, -.1]] },
  sit_up: { lean: -.05, head: .25, aL: [[.75, .9, .1], [.2, 1, .1]], aR: [[-.75, .8, .1], [-.3, 1, .15]], lL: [[.5, -.45, .85], [.02, -1, .05]], lR: [[-.5, -.45, .85], [-.02, -1, .05]] },
  carry: { lean: .02, aL: [[.35, .1, .9], [-.1, 1, .25]], aR: [[-.35, .1, .9], [.1, 1, .25]], lL: [[.16, -1, .05], [.05, -1, -.05]], lR: [[-.16, -1, .05], [-.05, -1, -.05]] },
  header: { lean: -.18, head: -.1, aL: [[.95, -.25, .1], [.45, .55, .6]], aR: [[-.95, -.25, .1], [-.45, .55, .6]], lL: [[.15, -.9, -.2], [.02, -.55, -.95]], lR: [[-.15, -.95, .15], [0, -.6, -.85]] },
  punch: { lean: -.08, roll: -.1, aL: [[.35, 1, .18], [.05, 1, .15]], aR: [[-.9, -.4, .1], [-.5, .2, .7]], lL: [[.12, -.9, -.3], [0, -.6, -.9]], lR: [[-.12, -1, .1], [0, -.7, -.7]] },
  keeperUp: { lean: .02, aL: [[.35, 1, .15], [.05, 1, .3]], aR: [[-.3, 1, .15], [0, 1, .3]], lL: [[.2, -.95, .15], [.05, -.9, -.5]], lR: [[-.2, -.7, .6], [0, -1, -.4]] },
  dive: { aL: [[.25, 1, .15], [.05, 1, .15]], aR: [[-.12, 1, .25], [.05, 1, .1]], lL: [[.12, -1, .1], [.05, -1, -.25]], lR: [[-.2, -.8, .55], [0, -1, -.35]] },
  overhead: { aL: [[1, -.1, -.3], [.8, -.5, .2]], aR: [[-1, -.2, -.3], [-.8, -.5, .2]], lL: [[.12, -.7, .75], [0, -.85, -.5]], lR: [[-.1, -.15, 1], [0, .12, 1]] },
  siu: { lean: -.12, head: .1, aL: [[.75, -.85, -.35], [.5, -1, -.2]], aR: [[-.75, -.85, -.35], [-.5, -1, -.2]], lL: [[.5, -1, .05], [.25, -1, -.12]], lR: [[-.5, -1, .05], [-.25, -1, -.12]] },
  hug: { lean: .12, headYaw: .5, aL: [[.75, .02, .8], [-.5, .1, .8]], aR: [[-.75, -.1, .8], [.5, 0, .8]], lL: [[.14, -1, .1], [.05, -1, -.1]], lR: [[-.14, -1, -.05], [-.05, -1, -.1]] },
  shake: { lean: .06, aL: [[.35, -1, 0], [.1, -1, .2]], aR: [[-.25, -.75, .55], [.12, -.1, 1]], lL: [[.13, -1, .05], [.05, -1, -.05]], lR: [[-.13, -1, 0], [-.05, -1, -.05]] },
  crouch: { lean: .12, aL: [[.35, -.75, .6], [-.1, -.45, .8]], aR: [[-.35, -.75, .6], [.1, -.45, .8]], lL: [[.35, -.2, 1], [.05, -1, -.25]], lR: [[-.28, -.55, .7], [0, -.42, -1]] },
  shoulder: { aL: [[1, .02, -.02], [.8, -.2, .3]], aR: [[-1, .02, -.02], [-.8, -.2, .3]], lL: [[.13, -1, .02], [.04, -1, 0]], lR: [[-.13, -1, .02], [-.04, -1, 0]] },
  juggle: { lean: .02, head: -.35, aL: [[.95, -.4, .1], [.6, -.2, .6]], aR: [[-.95, -.4, .1], [-.6, -.2, .6]], lL: [[.12, -1, .02], [.04, -1, -.1]], lR: [[-.1, -.35, .95], [0, -1, .15]] },
  cheer: { lean: -.03, head: .12, roll: .05, aL: [[.4, 1, .1], [.1, 1, .05]], aR: [[-1, .1, .1], [-.6, .3, .6]], lL: [[.2, -1, .15], [.05, -1, -.2]], lR: [[-.2, -1, .02], [-.05, -1, -.1]] },
};

const f = (kit, pose, x, z, yaw, o = {}) => ({ kit, pose, x, z, yaw, skin: SKIN[o.s || 'a'], hair: HAIR[o.h || 'k'], style: o.st ?? 1, num: o.n, y: o.y || 0, pitch: o.pitch || 0, bodyRoll: o.roll || 0, gloves: o.gl, long: o.long, scale: o.sc || 1, boot: o.b || '#15161a', yawHead: o.hy, headPitch: o.hp });
const DAY = { sun: [.45, .75, .5], sunC: '#fff3dc', sky: '#a9cdf2', grass: '#41752a', bg: 0 };
const NIGHT = { sun: [.35, .85, .45], sunC: '#f7f9ff', sky: '#7f98c4', grass: '#3a7a35', bg: 0, night: 1 };
const FILM = { sun: [-.5, .7, .5], sunC: '#ffedcb', sky: '#b9cfe0', grass: '#57883a', bg: 2 };
const STUDIO = { sun: [-.5, .6, .72], sunC: '#fff6ea', sky: '#c4d2e6', grass: '#8a8f96', bg: 1 };
const bust = (kit, pose, o, cam = {}) => ({ w: 520, h: 640, ...STUDIO, figs: [f(kit, pose, 0, 0, cam.yaw ?? -.18, o)], cam: [0, 1.5, 2.6], tgt: [0, 1.4, 0], fov: .44, ...cam });

export const SCENES = {
  title: { w: 640, h: 860, ...DAY, crowd: ['#6db5e8', '#f4f6f8', '#27406e'], figs: [f('argentina', 'run', 0, 0, .5, { n: 10, h: 'b', s: 'a' })], ball: [.38, .11, .62, .11], cam: [.2, .75, 4.1], tgt: [.05, .92, 0], fov: .5 },
  p58news: { w: 860, h: 640, ...FILM, crowd: ['#777777', '#d8d2c6', '#8b8b8b'], figs: [f('brazil58', 'hug', -.17, .02, 1.35, { n: 10, s: 'd', h: 'k', st: 1, hp: -.25 }), f('brazil58', 'hug', .24, -.02, -1.5, { n: 1, s: 'b', h: 'k' }), f('brazil58', 'stand', 1.0, -.55, -.9, { n: 8, s: 'c' })], cam: [0, 1.45, 2.9], tgt: [.18, 1.33, 0], fov: .5 },
  p58volley: { w: 720, h: 720, ...FILM, crowd: ['#6f86a8', '#e8dcc0', '#7a6a58'], figs: [f('brazil58', 'shoot', -.2, .1, 1.1, { n: 10, s: 'd', y: .06 }), f('sweden', 'tackle', 1.15, -.35, -1.4, { n: 5, h: 'y', y: -.35 })], ball: [.72, .92, .55, .11], cam: [.3, .85, 4.3], tgt: [.3, .82, 0], fov: .5 },
  p70shoulders: { w: 900, h: 640, ...FILM, crowd: ['#d8a53a', '#e9e2d2', '#3f6fae'], sky: '#8fc1ea', figs: [f('brazil', 'sit_up', 0, -.02, .1, { n: 10, s: 'd', y: .74 }), f('brazil', 'carry', 0, -.16, .1, { n: 4, s: 'b' }), f('brazil', 'cheer', -.8, .1, .5, { n: 7, s: 'c', h: 'k' }), f('brazil', 'arms_up', .85, .05, -.5, { n: 11, s: 'e', h: 'b' }), f('brazil', 'cheer', 1.5, -.5, -.6, { n: 9, s: 'c' }), f('brazil', 'arms_up', -1.5, -.6, .4, { n: 5, s: 'd' })], cam: [0, 1.25, 4.4], tgt: [0, 1.52, 0], fov: .56 },
  p70team: { w: 900, h: 640, ...FILM, crowd: ['#c9a24a', '#d9d3c4', '#56799f'], figs: [f('brazil', 'shoulder', -.95, -.35, .1, { n: 4, s: 'c' }), f('brazil', 'shoulder', 0, -.4, 0, { n: 3, s: 'e', h: 'b' }), f('brazil', 'shoulder', .95, -.35, -.1, { n: 5, s: 'd' }), f('brazil', 'crouch', -.72, .45, .12, { n: 7, s: 'b', y: -.42 }), f('brazil', 'crouch', .02, .5, 0, { n: 10, s: 'd', y: -.42 }), f('brazil', 'crouch', .75, .45, -.12, { n: 11, s: 'e', h: 'l', y: -.42 })], ball: [.32, .11, 1.0, .11], cam: [0, 1.15, 4.6], tgt: [0, .92, 0], fov: .52 },
  p74news: { w: 860, h: 600, ...FILM, crowd: ['#8f8f8f', '#d0ccc2', '#6f6f6f'], figs: [f('dutch', 'shake', -.52, 0, 1.45, { n: 14, h: 'b', st: 3, s: 'a' }), f('germany', 'shake', .52, .0, -1.45, { n: 5, h: 'k', st: 2, s: 'a' }), f('dark', 'hips', .02, -.7, 0, { h: 'g', long: 1 })], cam: [0, 1.25, 3.5], tgt: [0, 1.05, 0], fov: .5 },
  p74turn: { w: 640, h: 800, ...DAY, ...FILM, crowd: ['#f08a3a', '#e8e2d2', '#5a6f8a'], figs: [f('dutch', 'dribble', 0, 0, .65, { n: 14, h: 'b', st: 3 })], ball: [.42, .11, .5, .11], cam: [0, .9, 3.9], tgt: [.05, .85, 0], fov: .52 },
  p78goal: { w: 900, h: 640, ...DAY, sky: '#a7c6e6', crowd: ['#d3202c', '#f2efe8', '#3f5f8f'], net: 2.2, figs: [f('tunisia', 'cheer', 0, .25, .15, { n: 9, h: 'k', st: 2, s: 'b' }), f('tunisia', 'arms_up', -.85, -.05, .5, { n: 14, h: 'k', st: 3, s: 'e' }), f('tunisia', 'run', .95, -.25, -.6, { n: 10, h: 'k', s: 'b', st: 2 })], cam: [0, 1.0, 4.2], tgt: [0, 1.08, 0], fov: .54 },
  p78duel: { w: 640, h: 800, ...DAY, sky: '#a7c6e6', crowd: ['#5a7a55', '#f2efe8', '#a83a3a'], figs: [f('tunisia', 'dribble', -.12, .3, .5, { n: 7, h: 'k', st: 2, s: 'b' }), f('mexico', 'run', .42, -.65, .1, { n: 5, h: 'k', s: 'e', st: 1 })], ball: [.2, .11, .85, .11], cam: [-.1, .9, 4.2], tgt: [.1, .9, 0], fov: .52 },
  p86run: { w: 640, h: 820, ...DAY, sky: '#b7d0e8', crowd: ['#6f9fd0', '#efe6d6', '#b8543c'], figs: [f('argBlue', 'dribble', -.05, .5, .15, { n: 10, h: 'k', st: 2, s: 'e' }), f('england', 'run', -.85, -.6, .5, { n: 4, h: 'l' }), f('england', 'tackle', .95, -.7, -.5, { n: 6, h: 'b', y: -.35 })], ball: [.2, .11, 1.0, .11], cam: [0, .95, 4.5], tgt: [0, .86, 0], fov: .54 },
  p86cup: { w: 720, h: 940, ...DAY, sky: '#c3d4e8', crowd: ['#7db8e6', '#f2f2ee', '#8f4a3c'], figs: [f('argentina', 'lift', 0, 0, .12, { n: 10, h: 'k', st: 2, s: 'e' }), f('argentina', 'cheer', -.95, -.75, .4, { n: 7, h: 'b', st: 3 }), f('argentina', 'arms_up', 1.0, -.8, -.4, { n: 9, h: 'k' })], cup: [0, 2.03, 0.02, 1.35], cam: [0, 1.25, 3.7], tgt: [0, 1.62, 0], fov: .56 },
  p86hand: { w: 860, h: 640, ...DAY, sky: '#b7d0e8', crowd: ['#7d8fb0', '#efe6d6', '#a8543c'], figs: [f('argBlue', 'punch', -.3, 0, 1.2, { n: 10, h: 'k', st: 2, s: 'e', y: .42 }), f('keeperGrey', 'punch', .5, .05, -1.3, { n: 1, h: 'b', gl: 1, long: 1, y: .22 })], ball: [.05, 2.42, .08, .11], cam: [0, 1.1, 4.4], tgt: [.05, 1.42, 0], fov: .56 },
  p98header: { w: 900, h: 660, ...NIGHT, crowd: ['#2f56c0', '#d8283a', '#f2f2f2'], net: 2.0, figs: [f('france', 'header', -.25, .1, .7, { n: 10, h: 'k', s: 'e', y: .62 }), f('brazil', 'header', .55, -.35, .9, { n: 3, s: 'c', y: .3 })], ball: [.32, 2.42, .62, .11], cam: [0, 1.15, 4.4], tgt: [.05, 1.45, 0], fov: .58 },
  p02finish: { w: 900, h: 660, ...NIGHT, crowd: ['#f3c623', '#e8e8e8', '#1f7a4a'], figs: [f('brazil', 'shoot', -.75, .1, .9, { n: 9, s: 'c', st: 0 }), f('keeperGrey', 'dive', 1.05, -.45, -.3, { n: 1, h: 'y', gl: 1, long: 1, y: -.42, roll: 1.15 })], ball: [.12, .32, .55, .11], cam: [.1, .85, 4.4], tgt: [.15, .85, 0], fov: .56 },
  p08bike: { w: 900, h: 700, ...NIGHT, crowd: ['#e8e8ee', '#7a3ca0', '#2a2f55'], figs: [f('white', 'overhead', -.1, 0, 1.75, { n: 7, h: 'k', s: 'a', y: .72, pitch: -1.35 }), f('dark', 'stand', 1.35, -.7, -.9, { n: 4, h: 'k', s: 'b' })], ball: [.62, 2.42, .05, .11], cam: [-.1, 1.0, 4.6], tgt: [.1, 1.35, 0], fov: .56 },
  p16cheer: { w: 640, h: 820, ...NIGHT, crowd: ['#c21a2b', '#0f7a46', '#f2f2f2'], conf: 1, figs: [f('portugal', 'lift', 0, 0, .1, { n: 7, h: 'k', s: 'a' })], cup: [0, 2.03, 0.02, 1.35], cam: [0, 1.2, 3.6], tgt: [0, 1.5, 0], fov: .58 },
  p16siu: { w: 620, h: 800, ...NIGHT, crowd: ['#c21a2b', '#0f7a46', '#f2f2f2'], figs: [f('portugal', 'siu', 0, 0, 3.0, { n: 7, h: 'k', s: 'a', y: .24 })], cam: [0, .85, 3.7], tgt: [0, 1.12, 0], fov: .56 },
  p22pen: { w: 900, h: 620, ...NIGHT, crowd: ['#6db5e8', '#f6f8fa', '#d6b04a'], net: 3.4, figs: [f('argentina', 'shoot', -.7, .5, 2.6, { n: 10, h: 'b', s: 'a' }), f('keeper', 'dive', .85, -2.4, .1, { n: 1, h: 'k', gl: 1, long: 1, y: -.1, roll: -1.0 })], ball: [-.02, .55, -1.1, .11], cam: [-.1, 1.15, 4.7], tgt: [0, .95, -.6], fov: .56 },
  p22cup: { w: 640, h: 840, ...NIGHT, conf: 1, crowd: ['#6db5e8', '#f6f8fa', '#d6b04a'], figs: [f('argentina', 'lift', 0, .1, -.08, { n: 10, h: 'b', s: 'a' }), f('argentina', 'arms_up', -.95, -.55, .3, { n: 11, h: 'k' }), f('argentina', 'cheer', .98, -.6, -.4, { n: 24, h: 'y' })], cup: [0, 2.03, 0.12, 1.35], cam: [0, 1.2, 3.8], tgt: [0, 1.55, 0], fov: .56 },
  p18run: { w: 900, h: 660, ...NIGHT, sky: '#8fa2c8', crowd: ['#1d3a94', '#f2f2f2', '#d8283a'], figs: [f('france18', 'run', -.3, .35, .95, { n: 10, s: 'd', b: '#e8e84a' }), f('argentina', 'run', -1.25, -.45, 1.0, { n: 3, h: 'b' })], ball: [.55, .11, .75, .11], cam: [0, .85, 4.2], tgt: [-.15, .9, 0], fov: .56 },
  p23team: { w: 900, h: 640, ...NIGHT, conf: 1, crowd: ['#c91d2b', '#f4c430', '#f2f2f2'], figs: [f('spain', 'lift', 0, .15, 0, { n: 9, h: 'b', st: 4, s: 'a', sc: .95 }), f('spain', 'arms_up', -.85, -.1, .3, { n: 6, h: 'k', st: 4, s: 'e', sc: .95 }), f('spain', 'cheer', .85, -.1, -.3, { n: 11, h: 'y', st: 4, s: 'a', sc: .95 }), f('spain', 'arms_up', -1.65, -.55, .4, { n: 2, h: 'l', st: 4, s: 'a', sc: .95 }), f('spain', 'cheer', 1.65, -.55, -.4, { n: 18, h: 'k', st: 4, s: 'd', sc: .95 })], cup: [0, 1.94, 0.16, 1.35], cam: [0, 1.15, 4.4], tgt: [0, 1.32, 0], fov: .56 },
  p26team: { w: 900, h: 640, ...NIGHT, conf: 1, crowd: ['#c91d2b', '#f4c430', '#3a4a86'], figs: [f('spain', 'lift', 0, .3, 0, { n: 16, h: 'k', s: 'a' }), f('spain', 'arms_up', -.82, .0, .3, { n: 19, h: 'k', st: 2, s: 'c' }), f('spain', 'cheer', .82, .0, -.3, { n: 7, h: 'b', s: 'a' }), f('spain', 'arms_up', -1.6, -.45, .3, { n: 8, h: 'l', s: 'a' }), f('spain', 'arms_up', 1.62, -.45, -.3, { n: 17, h: 'k', st: 2, s: 'd' }), f('spain', 'cheer', .42, -.8, 0, { n: 5, h: 'b', s: 'e' })], cup: [0, 2.03, 0.32, 1.35], cam: [0, 1.15, 4.6], tgt: [0, 1.36, 0], fov: .56 },
  p26strike: { w: 640, h: 820, ...NIGHT, crowd: ['#c91d2b', '#6db5e8', '#f2f2f2'], figs: [f('spain', 'shoot', -.15, .1, .75, { n: 7, h: 'b', s: 'a' })], ball: [.5, .75, .9, .11], cam: [0, .8, 4.0], tgt: [.08, .92, 0], fov: .54 },
  c_pele: bust('brazil', 'arms', { n: 10, s: 'd', h: 'k' }),
  c_cruyff: bust('dutch', 'hips', { n: 14, s: 'a', h: 'b', st: 3 }, { yaw: .3 }),
  c_kaabi: bust('tunisia', 'arms', { n: 3, s: 'b', h: 'k', st: 2 }, { yaw: .15 }),
  c_maradona: bust('argentina', 'hips', { n: 10, s: 'e', h: 'k', st: 2 }, { yaw: -.25 }),
  c_zidane: bust('france', 'arms', { n: 10, s: 'e', h: 'k', st: 1 }, { yaw: .2 }),
  c_ronaldo9: bust('brazil', 'hips', { n: 9, s: 'c', st: 0 }, { yaw: -.2 }),
  c_cristiano: bust('portugal', 'arms', { n: 7, s: 'a', h: 'k' }, { yaw: -.1 }),
  c_messi: bust('argentina', 'arms', { n: 10, s: 'a', h: 'b' }, { yaw: .22 }),
  c_mbappe: bust('france18', 'arms', { n: 10, s: 'd', h: 'k' }, { yaw: -.12 }),
  c_bonmati: bust('spain', 'hips', { n: 6, s: 'a', h: 'b', st: 4 }, { yaw: .3 }),
  c_yamal: bust('spain', 'hips', { n: 19, s: 'c', h: 'k', st: 2 }, { yaw: -.3 }),
  c_rodri: bust('spain', 'arms', { n: 16, s: 'a', h: 'k' }, { yaw: .18 }),
};

/* ---- forward kinematics ---- */
const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const mul = (A, B) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]); return r; }; // row-major
const ap = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
export const RX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; };
const RY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; };
const RZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);

export function solve(g) {
  const p = P[g.pose], s = g.scale;
  const base = mul(RY(g.yaw), mul(RX(g.pitch), RZ(g.bodyRoll)));
  const tor = mul(base, mul(RZ(p.roll || 0), RX(p.lean || 0)));
  const headM = mul(tor, mul(RY(g.yawHead ?? p.headYaw ?? 0), RX(-(g.headPitch ?? p.head ?? 0))));
  const pel = [g.x, .93 * s + g.y, g.z];
  const chest = add(pel, ap(tor, [0, .33 * s, 0]));
  const neck = add(pel, ap(tor, [0, .55 * s, 0]));
  const head = add(neck, ap(headM, [0, .165 * s, .015 * s]));
  const J = new Array(18);
  J[0] = pel; J[1] = chest; J[2] = neck; J[3] = head;
  const arm = (i, side, a) => { const sh = add(chest, ap(tor, [side * .2 * s, .14 * s, 0])); const el = add(sh, ap(tor, norm(a[0])), .28 * s); J[i] = sh; J[i + 1] = el; J[i + 2] = add(el, ap(tor, norm(a[1])), .24 * s); };
  arm(4, 1, p.aL); arm(7, -1, p.aR);
  const leg = (i, side, l) => { const hi = add(pel, ap(base, [side * .09 * s, -.03 * s, 0])); const kn = add(hi, ap(base, norm(l[0])), .43 * s); const d = norm(l[1]); const an = add(kn, ap(base, d), .41 * s); J[i] = hi; J[i + 1] = kn; J[i + 2] = an; const toe = norm([side * .15, -d[2] * -.9 * 0 + (d[2] < -.3 ? -.75 : -.12), d[2] < -.3 ? .45 : 1]); J[i + 3] = add(an, ap(base, toe), .15 * s); };
  leg(10, 1, p.lL); leg(14, -1, p.lR);
  return { J, T: tor, H: headM };
}
