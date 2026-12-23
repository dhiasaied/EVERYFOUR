import { Suspense, lazy, useState } from 'react';
import { CUPS, SCORERS, TITLES } from '../data/cups.js';
import { NATIONS, family } from '../data/nations.js';
import { PLAYERS } from '../data/players.js';
import { Link } from '../lib/router.jsx';
import { PageHead } from '../ui/Layout.jsx';
import { Nation, Shirt } from '../ui/Marks.jsx';

const Titles = lazy(() => import('../world/Titles.jsx'));
const WORDS = ['', 'One title', 'Two titles', 'Three titles', 'Four titles', 'Five titles'];

export default function Champions() {
  const [code, setCode] = useState('BRA'), t = TITLES.find((x) => x.code === code);
  const lost = CUPS.filter((c) => family(c.runner) === code).map((c) => c.year);
  return (
    <>
      <PageHead title="Champions">Eight countries share 23 titles. Each block is one of them, with the oldest at the bottom.</PageHead>
      <section className="section night"><div className="wrap">
        <div className="titles-box"><Suspense fallback={null}><Titles code={code} onPick={setCode} /></Suspense></div>
        <div className="picker" role="group" aria-label="Country">{TITLES.map((x) => <button type="button" key={x.code} aria-pressed={x.code === code} onClick={() => setCode(x.code)}><Shirt code={x.code} no={x.years.length} size={44} />{NATIONS[x.code].name}</button>)}</div>
        <div className="titles-text" aria-live="polite"><h2>{NATIONS[code].name}</h2><p>{WORDS[t.years.length]}: {t.years.map((y, i) => <span key={y}>{i > 0 && ', '}<Link to={`tournaments/${y}`}>{y}</Link></span>)}.{' '}{lost.length ? <>Lost finals: {lost.map((y, i) => <span key={y}>{i > 0 && ', '}<Link to={`tournaments/${y}`}>{y}</Link></span>)}.</> : 'Never beaten in a deciding match.'}{code === 'GER' && ' The first three titles were won as West Germany.'}</p></div>
      </div></section>
      <section className="section"><div className="wrap"><h2>Every final</h2>
        <ol className="finals">{CUPS.map((c) => <li key={c.year}><Link to={`tournaments/${c.year}`}><b>{c.year}</b><Nation code={c.champion} size={30} /><strong>{c.score}</strong><Nation code={c.runner} size={30} /><span className="how">{c.how || ' '}</span></Link></li>)}</ol>
      </div></section>
      <section className="section tint"><div className="wrap"><div className="lead"><h2>Most World Cup goals</h2><p>Men’s tournaments only, up to the end of 2026.</p></div>
        <ol className="bars-list">{SCORERS.map(([name, nation, goals, matches]) => { const p = PLAYERS.find((x) => x.name === name); return <li key={name}><span className="who"><Shirt code={nation} size={26} />{p ? <Link to={`players/${p.id}`}>{name}</Link> : name}</span><span className="track"><i style={{ width: `${(goals / 22) * 100}%` }}><b>{goals}</b></i></span><span className="rate">{matches} matches</span></li>; })}</ol>
      </div></section>
    </>
  );
}
