import { Suspense, lazy } from 'react';
import { CUPS, perMatch } from '../data/cups.js';
import { MOMENTS } from '../data/moments.js';
import { NATIONS } from '../data/nations.js';
import { PLAYERS } from '../data/players.js';
import { Link } from '../lib/router.jsx';
import { Picture, PlayerCard } from '../ui/Cards.jsx';
import { PageHead } from '../ui/Layout.jsx';
import { Nation, Poster, Shirt } from '../ui/Marks.jsx';

const MatchBall = lazy(() => import('../world/MatchBall.jsx')), num = (n) => n.toLocaleString('en-GB');

export default function Tournament({ cup }) {
  const i = CUPS.indexOf(cup), before = CUPS[i - 1], after = CUPS[i + 1], moments = MOMENTS.filter((m) => m.year === cup.year), [boot, goals] = cup.boot;
  const people = PLAYERS.filter((p) => p.cups.includes(cup.year)).sort((a, b) => b.won.includes(cup.year) - a.won.includes(cup.year)).slice(0, 6);
  const facts = [['Dates', cup.dates], ['Teams', cup.teams], ['Matches', cup.matches], ['Goals', `${cup.goals} (${perMatch(cup).toFixed(2)} a match)`], ['Spectators', num(cup.crowd)], ['Top scorer', `${boot[0]}, ${goals} goals`], ['Best player', cup.best ? cup.best[0] : 'Not awarded until 1982']];
  return (
    <>
      <PageHead title={`${cup.year} ${cup.host}`} aside={<div className="head-poster"><Poster year={cup.year} title={`Illustrated poster for ${cup.host} ${cup.year}`} /></div>}>{cup.title}.</PageHead>
      <section className="section"><div className="wrap">
        <div className="score" data-rise="">
          <div><Shirt code={cup.champion} size={120} /><b>{NATIONS[cup.champion].name}</b><span>Champions</span></div>
          <p><strong>{cup.score}</strong>{cup.how && <span>{cup.how}</span>}<span>{cup.venue}, {cup.city}</span><span>{num(cup.finalCrowd)} spectators</span></p>
          <div><Shirt code={cup.runner} size={120} /><b>{NATIONS[cup.runner].name}</b><span>Runners-up</span></div>
        </div>
        <p className="places">Third place: <Nation code={cup.third} /> Fourth place: <Nation code={cup.fourth} /></p>
      </div></section>
      <section className="section tint"><div className="wrap story">
        <div className="prose">{cup.story.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}</div>
        <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div></section>
      {cup.images && <section className="section"><div className="wrap pictures">{cup.images.map((img) => <Picture key={img} img={img} />)}</div></section>}
      <section className="section blue-band"><div className="wrap ball-row">
        <div className="ball-box"><Suspense fallback={null}><MatchBall look={cup.ball} year={cup.year} /></Suspense></div>
        <div><h2>The ball: {cup.ball.name}</h2><p>{cup.ball.text}</p><p className="quiet">Drag to turn it. The model shows the idea of the design, not every panel.</p></div>
      </div></section>
      {moments.length > 0 && <section className="section"><div className="wrap"><h2>What people remember</h2><ol className="mini">{moments.map((m) => <li key={m.id} data-rise=""><b>{m.title}</b><span>{m.date}</span><p>{m.text}</p></li>)}</ol></div></section>}
      {people.length > 0 && <section className="section tint"><div className="wrap"><h2>In the squads</h2><div className="grid players">{people.map((p) => <PlayerCard key={p.id} player={p} />)}</div></div></section>}
      <nav className="prevnext" aria-label="Other tournaments">
        {before ? <Link to={`tournaments/${before.year}`}><span>← Earlier</span><b>{before.year} {before.host}</b></Link> : <Link to="tournaments"><span>← Back to</span><b>All tournaments</b></Link>}
        {after ? <Link to={`tournaments/${after.year}`}><span>Later →</span><b>{after.year} {after.host}</b></Link> : <Link to="quiz"><span>You have reached the end →</span><b>Take the quiz</b></Link>}
      </nav>
    </>
  );
}
