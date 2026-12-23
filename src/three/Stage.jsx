import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { QUALITY } from '../lib/device.js';
import Scene from './Scene.jsx';

export default function Stage() {
  return (
    <div className="stage">
      <Canvas frameloop="demand" dpr={QUALITY.dpr} shadows={{ type: THREE.PCFShadowMap }} camera={{ fov: 26, near: 1, far: 40, position: [0, 0, 8] }}
        gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NoToneMapping }} aria-label="A 3D football scrapbook. Use the arrow keys to turn pages." role="img">
        <Scene />
      </Canvas>
    </div>
  );
}
