import { Component, Suspense, lazy, useEffect } from 'react';
import '@fontsource/alfa-slab-one/latin-400.css';
import '@fontsource/reenie-beanie/latin-400.css';
import '@fontsource/old-standard-tt/latin-400.css';
import '@fontsource/old-standard-tt/latin-700.css';
import '../styles/album.css';
import { resetAlbum } from '../lib/motion.js';
import { useStore } from '../lib/store.js';
import useKeyboard from '../lib/useKeyboard.js';
import Bars from '../components/Bars.jsx';
import Handles from '../components/Handles.jsx';
import ItemNote from '../components/ItemNote.jsx';
import Loader from '../components/Loader.jsx';
import Panels from '../components/Panels.jsx';
import Stage from '../three/Stage.jsx';

const Tray = lazy(() => import('../components/Tray.jsx'));

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error(error); }
  render() { return this.state.failed ? <Trouble /> : this.props.children; }
}
function Trouble() {
  return <div className="trouble" role="alert"><h1>The album could not be drawn</h1><p>Your browser stopped or blocked 3D graphics. Reload the page. If that does not help, turn on hardware acceleration in the browser settings.</p><button type="button" className="btn" onClick={() => location.reload()}>Reload</button></div>;
}
/** The 3D scrapbook, under the same header as every other page. */
export default function Album() {
  useKeyboard();
  const lost = useStore((s) => s.lost), ready = useStore((s) => s.ready), decorating = useStore((s) => s.mode === 'decorate');
  useEffect(() => { document.documentElement.classList.add('locked'); return () => { document.documentElement.classList.remove('locked'); resetAlbum(); }; }, []);
  if (lost) return <Trouble />;
  return (
    <Boundary>
      <div className={ready ? 'app ready' : 'app'}>
        <h1 className="sr">The album</h1>
        <Stage /><Handles /><Bars />
        <Suspense fallback={null}>{decorating && <Tray />}</Suspense>
        <ItemNote /><Panels /><Loader />
      </div>
    </Boundary>
  );
}
