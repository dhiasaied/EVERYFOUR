import { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';

class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error(error); }
  render() { return this.state.failed ? <p className="no3d">This 3D view could not be drawn on your device. Everything it shows is also written on this page.</p> : this.props.children; }
}
/** Shared canvas for the site's 3D scenes. It starts when it comes near the screen and draws only when something changes. */
export default function View({ label, camera, children, className = '' }) {
  const box = useRef(), [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((list) => { if (list.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '250px 0px' });
    io.observe(box.current); return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className="view-box"><Guard>
      {near && <Canvas className={`view ${className}`} flat frameloop="demand" dpr={[1, 1.75]} camera={{ fov: 32, near: 0.1, far: 80, ...camera }} gl={{ antialias: true, alpha: true, toneMapping: THREE.NoToneMapping }} role="img" aria-label={label}>
        {children}
      </Canvas>}
    </Guard></div>
  );
}
/** Even light with one clear direction, so solid colours stay solid. */
export function Daylight() { return <><ambientLight intensity={1.9} /><directionalLight position={[4, 7, 6]} intensity={1.7} /></>; }
