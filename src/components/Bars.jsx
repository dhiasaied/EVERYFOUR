import { CHAPTERS, LAST_SPREAD } from '../data/album.js';
import { closeItem, goTo, motion, next, prev, resetZoom, zoomTo } from '../lib/motion.js';
import { isTouch } from '../lib/device.js';
import { useStore } from '../lib/store.js';

const MODES = [['flip', 'Flip'], ['decorate', 'Decorate'], ['look', 'Look']];

/** The four quiet corners of the interface. */
export default function Bars() {
  const { spread, mode, zoom, sound, panel, inspect, portrait, focus, set, setMode } = useStore();
  const chapter = CHAPTERS[spread];
  const pick = (m) => { closeItem(); setMode(m); if (m !== 'look') resetZoom(); if (m === 'decorate' && spread === 0) goTo(LAST_SPREAD - 1); };
  const page = portrait && spread > 1 ? `${spread} ${focus < 0 ? 'left' : 'right'}` : spread;
  return (
    <div className={inspect ? 'bars quiet' : 'bars'}>
      <header className="bar top">
        <button type="button" className="chapter" aria-expanded={panel === 'index'} onClick={() => set({ panel: panel === 'index' ? null : 'index' })}>{chapter.title}<span aria-hidden="true" className="caret" /></button>
        <span className="spring" />
        <button type="button" aria-pressed={sound} onClick={() => set({ sound: !sound })}>{sound ? 'Sound on' : 'Sound off'}</button>
        <button type="button" onClick={() => set({ panel: panel === 'credits' ? null : 'credits' })}>Credits</button>
      </header>

      <p className="hint" aria-hidden={spread !== 0} data-on={spread === 0 && mode === 'flip'}>{isTouch ? 'Swipe the cover open' : 'Drag the cover open, or scroll'}</p>

      <footer className="bar bottom">
        <div className="group" role="group" aria-label="Mode">
          {MODES.map(([id, label]) => <button type="button" key={id} aria-pressed={mode === id} onClick={() => pick(id)}>{label}</button>)}
        </div>
        <div className="group pager" role="group" aria-label="Pages">
          <button type="button" aria-label="Previous page" disabled={spread === 0} onClick={prev}>←</button>
          <span aria-live="polite"><span className="sr">{chapter.title}, spread </span>{page} / {LAST_SPREAD}</span>
          <button type="button" aria-label="Next page" disabled={spread === LAST_SPREAD && !(portrait && focus < 0)} onClick={next}>→</button>
        </div>
        <div className="group right" role="group" aria-label="View">
          <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => zoomTo(motion.zoom / 1.4)}>−</button>
          <button type="button" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => zoomTo(motion.zoom * 1.4)}>+</button>
          <button type="button" className="wide" onClick={() => resetZoom()}>Reset</button>
          <button type="button" disabled={spread === 0} onClick={() => { setMode('flip'); goTo(0); }}>Close</button>
        </div>
      </footer>
    </div>
  );
}
