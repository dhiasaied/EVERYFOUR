import { Suspense, lazy, useState } from 'react';
import { CUPS, ERAS, TITLES, perMatch } from '../data/cups.js';
import { NATIONS } from '../data/nations.js';
import { playerOf } from '../data/players.js';
import { Link, go } from '../lib/router.jsx';
import { CupCard, PlayerCard } from '../ui/Cards.jsx';
import { Shirt } from '../ui/Marks.jsx';
import { SLOTS } from '../world/slots.js';

const Touchline = lazy(() => import('../world/Touchline.jsx'));

function Hero() {
  const [i, setI] = useState(0), slot = SLOTS[i], cup = slot.cup;
  const step = (d) => setI((n) => Math.min(SLOTS.length - 1, Math.max(0, n + d)));
  const key = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } };
  return (
    <section className="hero" onKeyDown={key} aria-label="Every tournament along the touchline">
      <div className="hero-text"><h1>Every World Cup, in order</h1><p>Twenty-three tournaments between 1930 and 2026. Drag along the touchline, or pick a year.</p></div>
      <div className="hero-3d"><Suspense fallback={null}><Touchline index={i} onIndex={setI} onOpen={(n) => { if (SLOTS[n].cup) go(`tournaments/${SLOTS[n].year}`); }} /></Suspense></div>
      <div className="hero-bar">
        <div className="now" aria-live="polite">
          <button type="button" className="step" aria-label="Earlier tournament" disabled={i === 0} onClick={() => step(-1)}>←</button>
          <p>{cup ? <><b>{cup.year} {cup.host}</b><span>{NATIONS[cup.champion].name} {cup.score} {NATIONS[cup.runner].name}{cup.how && `, ${cup.how}`}</span></> : <><b>{slot.year}</b><span>Not played, because of the Second World War</span></>}</p>
          {cup && <Link to={`tournaments/${cup.year}`} className="btn yellow">Open {cup.year}</Link>}
          <button type="button" className="step" aria-label="Later tournament" disabled={i === SLOTS.length - 1} onClick={() => step(1)}>→</button>
        </div>
        <div className="years" role="group" aria-label="Year">{SLOTS.map((s, n) => <button type="button" key={s.year} aria-pressed={n === i} data-gap={!s.cup || undefined} aria-label={String(s.year)} onClick={() => setI(n)} ref={(el) => { if (el && n === i) el.parentNode.scrollTo?.({ left: el.offsetLeft - el.parentNode.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' }); }}><span className="long">{s.year}</span><span className="short">’{String(s.year).slice(2)}</span></button>)}</div>
      </div>
    </section>
  );
}

/** Goals per match for every edition. Columns link to the tournament. */
export function GoalsChart() {
  const [on, setOn] = useState(1954), cup = CUPS.find((c) => c.year === on), max = 5.6;
  return (
    <div className="goals">
      <p className="goals-now" aria-live="polite"><b>{perMatch(cup).toFixed(2)}</b><span>goals a match in {cup.year}<br />{cup.goals} goals in {cup.matches} matches</span></p>
      <div className="columns">{CUPS.map((c) => <Link key={c.year} to={`tournaments/${c.year}`} data-on={c.year === on || undefined} onPointerEnter={() => setOn(c.year)} onFocus={() => setOn(c.year)} aria-label={`${c.year}: ${perMatch(c).toFixed(2)} goals a match`}><i style={{ height: `${(perMatch(c) / max) * 100}%` }} /><span>{String(c.year).slice(2)}</span></Link>)}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      {ERAS.map((era, k) => (
        <section key={era.id} className={k % 2 ? 'section era tint' : 'section era'}>
          <div className="wrap split">
            <div className="split-text"><h2>{era.title}</h2><p className="span">{era.from} to {era.to}</p><p>{era.text}</p></div>
            <div className="row">{CUPS.filter((c) => c.year >= era.from && c.year <= era.to).map((c) => <CupCard key={c.year} cup={c} />)}</div>
          </div>
        </section>
      ))}
      <section className="section green"><div className="wrap">
        <div className="lead"><h2>Goals used to be cheaper</h2><p>In 1954 a match had more than five goals on average. By 1990 it had barely two. The 48-team World Cup of 2026 had the most since 1970.</p></div>
        <GoalsChart />
      </div></section>
      <section className="section"><div className="wrap">
        <div className="lead"><h2>Eight countries have won it</h2><Link to="champions" className="more">See all the finals</Link></div>
        <ul className="winners">{TITLES.map((t) => <li key={t.code} data-rise=""><Shirt code={t.code} no={t.years.length} size={104} /><b>{NATIONS[t.code].name}</b><span>{t.years.join(', ')}</span></li>)}</ul>
      </div></section>
      <section className="section tint"><div className="wrap">
        <div className="lead"><h2>Players who made it theirs</h2><Link to="players" className="more">See all the players</Link></div>
        <div className="grid players">{['pele', 'cruyff', 'maradona', 'zidane', 'messi', 'mbappe'].map((id) => <PlayerCard key={id} player={playerOf(id)} />)}</div>
      </div></section>
      <section className="section"><div className="wrap pair">
        <Link to="album" className="promo red" data-rise=""><h2>Open the album</h2><p>A 3D scrapbook with a turf cover. Turn its pages, lift the cuttings, and decorate two pages of your own.</p><span className="snaps"><img src="./photos/p70shoulders.webp" alt="" loading="lazy" /><img src="./photos/p86run.webp" alt="" loading="lazy" /><img src="./photos/p22cup.webp" alt="" loading="lazy" /></span></Link>
        <Link to="quiz" className="promo blue" data-rise=""><h2>Take the quiz</h2><p>Ten questions, new each time. Every answer tells you why and where to read more.</p><span className="big" aria-hidden="true">10</span></Link>
      </div></section>
    </>
  );
}
