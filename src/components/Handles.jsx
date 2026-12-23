import { useStore } from '../lib/store.js';

/** Turn, resize and remove controls around the selected sticker. The scene moves the box. */
export default function Handles() {
  const { selected, stickers, mode, snapshot, patchSticker, removeSticker } = useStore();
  const s = stickers.find((k) => k.id === selected);
  const grab = (e) => {
    e.preventDefault(); e.stopPropagation(); snapshot();
    const b = document.getElementById('handles').getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const read = (v) => [Math.hypot(v.clientX - cx, v.clientY - cy), Math.atan2(v.clientY - cy, v.clientX - cx)];
    const [d0, a0] = read(e), { r, scale } = s, id = s.id;
    const move = (v) => { const [d, a] = read(v); let q = r + ((a - a0) * 180) / Math.PI; if (v.shiftKey) q = Math.round(q / 15) * 15; patchSticker(id, { r: q, scale: Math.min(3, Math.max(0.35, (scale * d) / d0)) }, false); };
    const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  };
  return (
    <div id="handles" className="handles" data-on={!!s && mode === 'decorate'}>
      <button type="button" className="grab" aria-label="Turn and resize sticker" onPointerDown={grab} onKeyDown={(e) => { const d = { ArrowLeft: { r: s.r - 5 }, ArrowRight: { r: s.r + 5 }, ArrowUp: { scale: Math.min(3, s.scale * 1.08) }, ArrowDown: { scale: Math.max(0.35, s.scale / 1.08) } }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); patchSticker(s.id, d); } }}>↻</button>
      <button type="button" className="bin" aria-label="Remove sticker" onClick={() => removeSticker(s.id)}>×</button>
    </div>
  );
}
