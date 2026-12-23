import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { pitchTexture, strandTexture } from '../book/textures.js';
import { QUALITY } from '../lib/device.js';
import { motion } from '../lib/motion.js';

const LENGTH = 0.034, MARGIN = 0.022;
let maps;
const shared = () => (maps ??= { pitch: pitchTexture(), strand: strandTexture() });

/** Grass made of stacked transparent shells. The pointer combs it. */
export default function Turf({ width, height, base, plain }) {
  const ref = useRef(), layers = plain ? 3 : QUALITY.turf;
  const { geometry, material, uniforms } = useMemo(() => {
    const { pitch, strand } = shared();
    const w = width + MARGIN * 2, h = height + MARGIN * 2, g = new THREE.PlaneGeometry(w, h);
    g.translate(width / 2, 0, 0);
    g.setAttribute('aShell', new THREE.InstancedBufferAttribute(new Float32Array(layers).map((_, i) => i / Math.max(1, layers - 1)), 1));
    const u = { uStrand: { value: strand }, uComb: { value: new THREE.Vector4(-9, -9, 0, 0) }, uSize: { value: new THREE.Vector2(w, h) }, uFringe: { value: MARGIN }, uBase: { value: base } };
    const m = new THREE.MeshLambertMaterial({ map: pitch, side: THREE.DoubleSide });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aShell; uniform float uBase; varying float vShell;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvShell = aShell; transformed.z += uBase + aShell * ${LENGTH.toFixed(4)};`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vShell; uniform sampler2D uStrand; uniform vec4 uComb; uniform vec2 uSize; uniform float uFringe;').replace('#include <map_fragment>', `
        vec2 at = vMapUv * uSize;
        vec2 away = at - uComb.xy; float near = exp(-dot(away, away) * 26.);
        vec2 lean = vec2(.010, -.012) + (texture2D(uStrand, vMapUv * .9).rg - .5) * .03 + uComb.zw * near;
        vec2 root = at - lean * vShell * vShell;
        vec4 st = texture2D(uStrand, root * .62);
        vec4 tuft = texture2D(uStrand, root * .055 + .3);
        float tall = st.r * (.72 + .5 * tuft.g);
        vec2 e2 = min(root, uSize - root); float edge = min(e2.x, e2.y);
        if (edge < uFringe * (.25 + 1.1 * texture2D(uStrand, root * .21).g)) discard;
        if (vShell > .02 && tall < vShell) discard;
        vec4 pitch = texture2D(map, clamp(root / uSize, 0., 1.));
        diffuseColor.rgb *= pitch.rgb * mix(.42, 1.18, vShell) * (.8 + .42 * st.g);
      `);
    };
    m.customProgramCacheKey = () => 'turf';
    return { geometry: g, material: m, uniforms: u };
  }, [width, height, base, layers, plain]);
  useEffect(() => { const id = new THREE.Matrix4(); for (let i = 0; i < layers; i++) ref.current.setMatrixAt(i, id); ref.current.instanceMatrix.needsUpdate = true; }, [layers]);
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  useFrame((_, dt) => {
    if (plain) return;
    const { x, y, vx, vy } = motion.mouse, c = uniforms.uComb.value, k = 1 - Math.exp(-dt * 9);
    ref.current.visible = motion.p < 0.62;
    c.x += (x + MARGIN - c.x) * k; c.y += (y + height / 2 + MARGIN - c.y) * k;
    c.z += (THREE.MathUtils.clamp(vx * 0.05, -0.06, 0.06) - c.z) * k; c.w += (THREE.MathUtils.clamp(vy * 0.05, -0.06, 0.06) - c.w) * k;
    motion.mouse.vx *= 0.9; motion.mouse.vy *= 0.9;
  });
  return <instancedMesh ref={ref} args={[geometry, material, layers]} receiveShadow frustumCulled={false} />;
}
