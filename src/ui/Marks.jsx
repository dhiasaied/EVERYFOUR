import { NATIONS } from '../data/nations.js';
import { posterArt, posterInk } from '../art/posters.js';

/** Three strokes for the years between, and a ball for the fourth. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 44 32" aria-hidden="true">
      <rect x="1" y="2" width="6" height="28" fill="currentColor" /><rect x="11" y="2" width="6" height="28" fill="currentColor" /><rect x="21" y="2" width="6" height="28" fill="currentColor" />
      <circle cx="37" cy="23" r="7" fill="#ffc928" />
    </svg>
  );
}

/** A nation, drawn as its shirt. Decorative: always set next to the name. */
export function Shirt({ code, no, size = 28 }) {
  const n = NATIONS[code]; if (!n) return null;
  return (
    <svg className="shirt" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M30 8L4 26l12 24 12-6v50h44V44l12 6 12-24L70 8Q50 24 30 8Z" fill={n.shirt} stroke="#12211a" strokeWidth={size > 60 ? 2.4 : 5} strokeLinejoin="round" />
      <path d="M30 8Q50 24 70 8L63 5Q50 15 37 5Z" fill={n.trim} /><path d="M7 31l12 -7l6 12l-9 14zM93 31l-12 -7l-6 12l9 14z" fill={n.trim} opacity={size > 60 ? 1 : 0} />
      {no != null && <text x="50" y="72" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="38" fill={n.ink}>{no}</text>}
    </svg>
  );
}
export function Nation({ code, size = 26, children }) { return <span className="nation"><Shirt code={code} size={size} /><span>{children || NATIONS[code]?.name}</span></span>; }

export function Poster({ year, title }) {
  return (
    <svg className="poster" viewBox="0 0 300 420" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g dangerouslySetInnerHTML={{ __html: posterArt(year) }} />
      <text x="150" y="403" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="62" fill={posterInk(year).ink}>{year}</text>
    </svg>
  );
}
/** The same poster with its year covered, for the quiz. */
export function PosterRiddle({ year }) {
  return <svg className="poster" viewBox="0 0 300 336" role="img" aria-label="An illustrated poster with the year hidden"><g dangerouslySetInnerHTML={{ __html: posterArt(year) }} /></svg>;
}
