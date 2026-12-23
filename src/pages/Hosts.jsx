import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { CUPS } from '../data/cups.js';
import { NATIONS } from '../data/nations.js';
import { Link } from '../lib/router.jsx';
import { PageHead } from '../ui/Layout.jsx';
import { Poster } from '../ui/Marks.jsx';

const Globe = lazy(() => import('../world/Globe.jsx'));
const REGIONS = [['Europe', [1934, 1938, 1954, 1958, 1966, 1974, 1982, 1990, 1998, 2006, 2018]], ['South America', [1930, 1950, 1962, 1978, 2014]], ['North America', [1970, 1986, 1994, 2026]], ['Asia', [2002, 2022]], ['Africa', [2010]]];
export default function Hosts() {
  const [year, setYear] = useState(1930), list = useRef(), i = CUPS.findIndex((c) => c.year === year), cup = CUPS[i], home = ['URU', 'ITA', 'ENG', 'FRG', 'ARG', 'FRA'].includes(cup.champion) && [1930, 1934, 1966, 1974, 1978, 1998].includes(year);
  useEffect(() => { const el = list.current?.querySelector('[aria-pressed=true]'), box = list.current; if (el) box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' }); }, [year]);
  return (
    <>
      <PageHead title="Hosts">Follow the World Cup from country to country. The ball travels from the last host city of the final to the next.</PageHead>
      <section className="section sky"><div className="wrap hosts">
        <ol className="host-list" ref={list}>{CUPS.map((c) => <li key={c.year}><button type="button" aria-pressed={c.year === year} onClick={() => setYear(c.year)}><b>{c.year}</b>{c.host}</button></li>)}</ol>
        <div className="globe-box"><Suspense fallback={null}><Globe year={year} onPick={setYear} /></Suspense></div>
        <div className="host-card" aria-live="polite">
          <Poster year={year} /><div><h2>{cup.host}</h2><p>The final was played at the {cup.venue.replace(/^The /, '')} in {cup.city}.{home && ` ${NATIONS[cup.champion].name} won it at home.`}</p>
            <div className="btns"><button type="button" className="btn line" disabled={i === 0} onClick={() => setYear(CUPS[i - 1].year)}>Earlier</button><button type="button" className="btn line" disabled={i === CUPS.length - 1} onClick={() => setYear(CUPS[i + 1].year)}>Later</button><Link to={`tournaments/${year}`} className="btn">Open {year}</Link></div></div>
        </div>
      </div></section>
      <section className="section"><div className="wrap"><div className="lead"><h2>Five continents so far</h2><p>Europe has hosted eleven times. Oceania is still waiting. Six hosts have won at home, most recently France in 1998.</p></div>
        <dl className="regions">{REGIONS.map(([r, ys]) => <div key={r}><dt>{r} <b>{ys.length}</b></dt><dd>{ys.map((y) => <button type="button" key={y} aria-pressed={y === year} aria-label={`Show ${y} on the globe`} onClick={() => { setYear(y); document.querySelector('.hosts')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{y}</button>)}</dd></div>)}</dl>
      </div></section>
    </>
  );
}
