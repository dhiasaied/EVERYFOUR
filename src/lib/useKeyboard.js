import { useEffect } from 'react';
import { LAST_SPREAD } from '../data/album.js';
import { closeItem, goTo, motion, next, prev, resetZoom, zoomTo } from './motion.js';
import { useStore } from './store.js';

export default function useKeyboard() {
  useEffect(() => {
    const key = (e) => {
      const s = useStore.getState();
      if (!s.ready || e.altKey || e.metaKey || e.target.closest?.('input, textarea')) return;
      if ((e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); s.undo(); return; }
      if (e.ctrlKey) return;
      if (e.key === 'Escape') { if (s.inspect) closeItem(); else if (s.panel) s.set({ panel: null }); else if (s.selected) s.set({ selected: null }); else if (s.mode !== 'flip') s.setMode('flip'); return; }
      if (s.panel || s.inspect) return;
      const own = s.stickers.find((k) => k.id === s.selected);
      if (own) {
        const step = e.shiftKey ? 5 : 1, d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
        if (d) { e.preventDefault(); s.patchSticker(own.id, { x: Math.min(98, Math.max(2, own.x + d[0])), y: Math.min(128, Math.max(2, own.y + d[1])) }); return; }
        if (e.key === 'Delete' || e.key === 'Backspace') { s.removeSticker(own.id); return; }
      }
      const act = { ArrowRight: next, PageDown: next, ArrowLeft: prev, PageUp: prev, Home: () => goTo(0), End: () => goTo(LAST_SPREAD), '+': () => zoomTo(motion.zoom * 1.35), '=': () => zoomTo(motion.zoom * 1.35), '-': () => zoomTo(motion.zoom / 1.35), 0: () => resetZoom() }[e.key];
      if (act) { e.preventDefault(); act(); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
}
