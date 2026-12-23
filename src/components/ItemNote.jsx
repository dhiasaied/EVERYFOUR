import { useEffect, useRef, useState } from 'react';
import { closeItem } from '../lib/motion.js';
import { useStore } from '../lib/store.js';

const NAMES = { tactic: 'A sketch', stamp: 'A stamp', shirt: 'The shirt', number: 'The number', bookings: 'Red and yellow', boot: 'The boot', star: 'A star', flag: 'The flag', pennant: 'The pennant', envelope: 'The envelope', label: 'Return to sender', gingham: 'Tablecloth scrap', note: 'A note', burst: 'The score', whistle: 'The whistle', heart: 'A heart', ransom: 'Cut from headlines', stub: 'Match ticket', tape: 'Tape', hazard: 'Tape', scribble: 'In the margin', sheetText: 'Full time' };
const FALLBACK = { note: '', ransom: 'Scissors, old headlines and patience.', envelope: 'Empty. Whatever was inside is on these pages now.', label: 'From Rosario to Tunis, contents: one win.' };
export const titleOf = (i) => (i.type !== 'stub' && i.type !== 'tactic' && i.type !== 'label' && i.type !== 'sheetText' && i.title) || NAMES[i.type] || 'Cut-out';

/** The caption beside a lifted cut-out. */
export default function ItemNote() {
  const inspect = useStore((s) => s.inspect), [last, setLast] = useState(null), close = useRef(), back = useRef();
  useEffect(() => { if (inspect) { setLast(inspect.item); back.current = document.activeElement; close.current?.focus({ preventScroll: true }); } else back.current?.focus?.({ preventScroll: true }); }, [inspect]);
  const item = inspect?.item || last;
  return (
    <aside className="note" data-on={!!inspect} aria-hidden={!inspect} inert={!inspect}>
      {item && <><h2>{titleOf(item)}</h2><p>{item.note || item.text || FALLBACK[item.type] || item.caption || 'Glued in by hand.'}</p></>}
      <button type="button" ref={close} className="solid" onClick={closeItem}>Put it back</button>
    </aside>
  );
}
