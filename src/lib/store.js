import { create } from 'zustand';

const KEY = 'footora:pages:v1';
const load = () => {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && Array.isArray(d.stickers) && Array.isArray(d.strokes)) return d;
  } catch { /* private mode or damaged data: start clean */ }
  return { stickers: [], strokes: [] };
};
const saved = typeof localStorage === 'undefined' ? { stickers: [], strokes: [] } : load();
const save = ({ stickers, strokes }) => { try { localStorage.setItem(KEY, JSON.stringify({ stickers, strokes })); } catch { /* full or blocked */ } };

let uid = Date.now();

export const useStore = create((set, get) => {
  const edit = (patch, undo = true) => {
    const { stickers, strokes, history } = get();
    set({ ...patch, history: undo ? [...history.slice(-29), { stickers, strokes }] : history });
    save(get());
  };
  return {
    ready: false, progress: 0,
    spread: 0, focus: 1, portrait: false, zoom: 1,
    mode: 'flip', // flip | decorate | look
    tool: 'sticker', pen: 0,
    inspect: null, panel: null, sound: true, lost: false,
    stickers: saved.stickers, strokes: saved.strokes, history: [], selected: null,

    set,
    setMode: (mode) => set({ mode, selected: null, inspect: null, panel: null }),
    addSticker: (def, side, x, y) => {
      const s = { ...def, id: `u${++uid}`, side, x, y, r: Math.round((Math.random() - 0.5) * 14), scale: 1, user: true };
      edit({ stickers: [...get().stickers, s], selected: s.id });
    },
    snapshot: () => { const { stickers, strokes, history } = get(); set({ history: [...history.slice(-29), { stickers, strokes }] }); },
    patchSticker: (id, p, undo = true) => edit({ stickers: get().stickers.map((s) => (s.id === id ? { ...s, ...p } : s)) }, undo),
    raise: (id) => { const list = get().stickers, s = list.find((q) => q.id === id); if (s && list[list.length - 1] !== s) edit({ stickers: [...list.filter((q) => q !== s), s] }, false); },
    removeSticker: (id) => edit({ stickers: get().stickers.filter((s) => s.id !== id), selected: null }),
    addStroke: (stroke) => edit({ strokes: [...get().strokes, stroke] }),
    undo: () => { const h = get().history; if (!h.length) return; set({ ...h[h.length - 1], history: h.slice(0, -1), selected: null }); save(get()); },
    clearPages: () => edit({ stickers: [], strokes: [], selected: null }),
  };
});
