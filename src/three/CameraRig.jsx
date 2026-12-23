import { useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { H, W } from '../book/geometry.js';
import { motion, wake } from '../lib/motion.js';
import { useStore } from '../lib/store.js';

const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

/** Frames the closed book, the open spread or (in portrait) a single page, then adds zoom, tilt and orbit. */
export default function CameraRig() {
  const { camera, size } = useThree(), portrait = size.width / size.height < 0.95, mode = useStore((s) => s.mode);
  useEffect(() => { useStore.getState().set({ portrait }); wake(500); }, [portrait, size]);
  useEffect(() => { motion.tray = mode === 'decorate' ? 1 : 0; wake(1200); }, [mode]);
  useFrame((_, dt) => {
    const aspect = size.width / size.height, tan = Math.tan((camera.fov * Math.PI) / 360), open = smooth(Math.min(1, motion.p));
    motion.trayNow = mix(motion.trayNow ?? 0, motion.tray ?? 0, 1 - Math.exp(-dt * 6));
    const closedX = W / 2 + 0.12;
    const width = portrait ? mix(W + 0.85, W + 0.34, open) : mix(W + 1.1, W * 2 + 1.25, open);
    // reserve the bars, and the sticker tray when it is open, as a share of the screen height
    const bars = Math.min(0.3, 96 / size.height), tray = Math.min(0.46, (portrait ? 215 : size.height < 520 ? 112 : 175) / size.height) * motion.trayNow;
    const height = (H + mix(0.72, 0.5, open)) / (1 - bars - tray);
    const focus = motion.p < 1.5 && motion.p > 0 ? Math.max(0, motion.side) : motion.side;
    let x = mix(closedX, portrait ? focus * (W / 2 + 0.03) : 0.06, open), y = 0;
    const dist = (Math.max(height / (2 * tan), width / (2 * tan * aspect)) / motion.zoom) * (1 + (1 - motion.intro) * 0.5);
    x += motion.cx; y += motion.cy - tray * dist * tan;
    const ax = motion.orbitX + motion.tiltX, ay = 0.1 + motion.orbitY + motion.tiltY;
    camera.position.set(x + Math.sin(ax) * Math.cos(ay) * dist, y - Math.sin(ay) * dist, Math.cos(ax) * Math.cos(ay) * dist);
    camera.up.set(0, 1, 0); camera.lookAt(x, y, 0.08); camera.updateMatrixWorld();
    if (Math.abs(motion.trayNow - (motion.tray ?? 0)) > 0.002) wake(200);
  }, -2);
  return null;
}
