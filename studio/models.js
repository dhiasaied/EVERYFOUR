// Photographs the solid models (cup, ball, medal) on a transparent background, for the printed stickers.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MODELS } from '../src/book/models.js';

let kit;
window.renderScene = async function renderModel(name) {
  const width = 520;
  if (!kit) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.95;
    const key = new THREE.DirectionalLight('#fff', 2.4); key.position.set(2, 3, 4); scene.add(key);
    kit = { renderer, scene };
  }
  const { renderer, scene } = kit, o = MODELS[name]();
  if (name === 'trophy') o.rotation.set(0.12, -0.1, 0);
  const tall = name === 'ball' ? 1 : name === 'trophy' ? 1.35 : 1.6, view = name === 'ball' ? 1.26 : 1.56;
  const cam = new THREE.PerspectiveCamera(20, 1 / tall, 0.1, 20); cam.position.set(0, name === 'trophy' ? 0.35 : 0, view / 2 / Math.tan((10 * Math.PI) / 180)); cam.lookAt(0, 0, 0);
  renderer.setSize(width, Math.round(width * tall), false); renderer.setClearAlpha(0);
  scene.add(o); renderer.render(scene, cam); scene.remove(o);
  return renderer.domElement.toDataURL('image/webp', 0.9);
};
window.sceneNames = Object.keys(MODELS);
window.studioReady = true;
