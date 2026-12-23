import { useEffect, useRef } from 'react';
import { H, PAGE_W, UNIT, sidesAt } from '../book/geometry.js';
import { CHAPTERS, SIDES } from '../data/album.js';
import { goTo, openItem } from '../lib/motion.js';
import { useStore } from '../lib/store.js';
import { titleOf } from './ItemNote.jsx';

function Index() {
  const spread = useStore((s) => s.spread), set = useStore((s) => s.set), setMode = useStore((s) => s.setMode), { left, right } = sidesAt(spread);
  const here = [[left, -PAGE_W], [right, 0]].flatMap(([side, off]) => (SIDES[side] || []).filter((i) => i.note).map((i) => [i, off]));
  const lift = (item, off) => { setMode('flip'); openItem(item, { x: (item.x + off) * UNIT, y: H / 2 - item.y * UNIT }); };
  return (
    <>
      <h2>Contents</h2>
      <ol className="chapters">
        {CHAPTERS.map((c, i) => <li key={c.title}><button type="button" aria-current={i === spread ? 'page' : undefined} onClick={() => { set({ panel: null }); goTo(i); }}><b>{c.title}</b><span>{c.line}</span></button></li>)}
      </ol>
      {here.length > 0 && <><h3>On these pages</h3><ul className="here">{here.map(([i, off]) => <li key={i.id}><button type="button" onClick={() => lift(i, off)}>{titleOf(i)}</button></li>)}</ul></>}
    </>
  );
}
function Credits() {
  return (
    <>
      <h2>Credits</h2>
      <p>The album is EVERYFOUR’s football scrapbook in 3D, designed and built by Dhia Eddine Saied.</p>
      <p>The idea of a football scrapbook you can open in the browser comes from a project by Nihal K, itself inspired by nono’s journal book. This is a separate build with its own code, pages and artwork.</p>
      <p>All photographs are staged with digital clay figures. It is a tribute and has no link to any player, club or federation.</p>
      <p>Typefaces: Anton, Alfa Slab One, Reenie Beanie, Old Standard TT and Archivo, all under the SIL Open Font License.</p>
    </>
  );
}
export default function Panels() {
  const panel = useStore((s) => s.panel), set = useStore((s) => s.set), ref = useRef();
  useEffect(() => { if (panel) ref.current?.querySelector('button, h2')?.focus?.({ preventScroll: true }); }, [panel]);
  if (!panel) return null;
  return (
    <div className="scrim" onPointerDown={(e) => { if (e.target === e.currentTarget) set({ panel: null }); }}>
      <section ref={ref} className={`panel ${panel}`} role="dialog" aria-label={panel === 'index' ? 'Contents' : 'Credits'}>
        <button type="button" className="x" aria-label="Close panel" onClick={() => set({ panel: null })}>×</button>
        {panel === 'index' ? <Index /> : <Credits />}
      </section>
    </div>
  );
}
