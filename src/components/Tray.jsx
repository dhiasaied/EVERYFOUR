import { useRef, useState } from 'react';
import { sidesAt } from '../book/geometry.js';
import { stickerThumb } from '../book/textures.js';
import { PENS, STICKERS } from '../data/stickers.js';
import { SIDES } from '../data/album.js';
import { motion } from '../lib/motion.js';
import { paperSound } from '../lib/sound.js';
import { useStore } from '../lib/store.js';

const drop = (def, spot) => {
  const { name, ...look } = def, { spread, focus, portrait, addSticker } = useStore.getState(), { left, right } = sidesAt(spread);
  const side = portrait && focus < 0 ? left : right && right < SIDES.length ? right : left;
  const at = spot || (side && { side, px: 38 + Math.random() * 24, py: 45 + Math.random() * 30 });
  if (at) { addSticker(look, at.side, at.px, at.py); paperSound('stick'); }
};

function Sticker({ def }) {
  const ref = useRef();
  const down = (e) => {
    const x0 = e.clientX, y0 = e.clientY; let ghost = null;
    const move = (v) => {
      if (!ghost && (v.pointerType === 'touch' ? y0 - v.clientY > 12 : Math.hypot(v.clientX - x0, v.clientY - y0) > 6)) { ghost = ref.current.querySelector('img').cloneNode(); ghost.className = 'ghost'; document.body.append(ghost); }
      if (ghost) ghost.style.transform = `translate(${v.clientX}px,${v.clientY}px) translate(-50%,-50%)`;
    };
    const end = (v) => { removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); if (ghost) { ghost.remove(); ref.current.dataset.dragged = '1'; setTimeout(() => { if (ref.current) delete ref.current.dataset.dragged; }, 60); const spot = v.type === 'pointerup' && motion.pick?.(v); if (spot) drop(def, spot); } };
    addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  };
  return <button type="button" ref={ref} aria-label={`Add ${def.name}`} title={def.name} onPointerDown={down} onClick={() => { if (!ref.current.dataset.dragged) drop(def); }}><img src={stickerThumb(def)} alt="" draggable="false" /></button>;
}

export default function Tray() {
  const { tool, pen, spread, history, stickers, strokes, set, undo, clearPages } = useStore(), [text, setText] = useState(''), [sure, setSure] = useState(false);
  const note = (e) => { e.preventDefault(); const t = text.trim(); if (!t) return; drop({ type: 'note', text: t, id: undefined, w: 46, h: Math.min(60, 11 + Math.ceil(t.length / 17) * 6) }); setText(''); };
  const mine = stickers.length + strokes.length;
  return (
    <section className="tray" aria-label="Decorate">
      <div className="tools">
        <div className="group" role="group" aria-label="Tool">{[['sticker', 'Stickers'], ['pen', 'Pen'], ['note', 'Note']].map(([id, l]) => <button type="button" key={id} aria-pressed={tool === id} onClick={() => set({ tool: id, selected: null })}>{l}</button>)}</div>
        <div className="group right"><button type="button" disabled={!history.length} onClick={undo}>Undo</button>
          <button type="button" disabled={!mine} onBlur={() => setSure(false)} onClick={() => { if (sure) { clearPages(); setSure(false); } else setSure(true); }}>{sure ? 'Clear everything?' : 'Clear'}</button></div>
      </div>
      {spread === 0 && <p className="tip">Open the album to start sticking.</p>}
      {tool === 'sticker' && <div className="strip">{STICKERS.map((s) => <Sticker key={s.name} def={s} />)}</div>}
      {tool === 'pen' && <div className="strip pens">{PENS.map((p, i) => <button type="button" key={p.name} aria-label={`${p.name} pen`} aria-pressed={pen === i} style={{ '--c': p.color }} onClick={() => set({ pen: i })}><i /></button>)}<p className="tip">Draw anywhere on the open pages.</p></div>}
      {tool === 'note' && <form className="strip write" onSubmit={note}><label className="sr" htmlFor="note">Your note</label><input id="note" value={text} maxLength={110} placeholder="The match you would put on page one" onChange={(e) => setText(e.target.value)} /><button type="submit" className="solid" disabled={!text.trim() || spread === 0}>Stick it in</button></form>}
    </section>
  );
}
