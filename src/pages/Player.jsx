import { cupOf } from '../data/cups.js';
import { NATIONS } from '../data/nations.js';
import { PLAYERS } from '../data/players.js';
import { Link } from '../lib/router.jsx';
import { Picture } from '../ui/Cards.jsx';
import { PageHead } from '../ui/Layout.jsx';
import { Shirt } from '../ui/Marks.jsx';

export default function Player({ player: p }) {
  const i = PLAYERS.indexOf(p), before = PLAYERS[i - 1], after = PLAYERS[i + 1], n = NATIONS[p.code];
  return (
    <>
      <PageHead title={p.name} aside={<div className="head-shirt"><Shirt code={p.code} no={p.no} size={280} /></div>}>{p.line}.</PageHead>
      <section className="section"><div className="wrap story">
        <div className="prose"><p>{p.text}</p></div>
        <dl className="facts"><div><dt>Country</dt><dd>{n.name}</dd></div><div><dt>Position</dt><dd>{p.role}</dd></div>{p.goals != null && <div><dt>World Cup goals</dt><dd>{p.goals}</dd></div>}<div><dt>Titles</dt><dd>{p.won.length ? p.won.join(', ') : 'None'}</dd></div></dl>
      </div></section>
      <section className="section tint"><div className="wrap"><h2>In the squad</h2><ul className="squads">{p.cups.map((y) => <li key={y}><Link to={`tournaments/${y}`} data-won={p.won.includes(y) || undefined}><b>{y}</b><span>{cupOf(y).host}</span>{p.won.includes(y) && <em>Champion</em>}</Link></li>)}</ul></div></section>
      {p.pics.length > 0 && <section className="section"><div className="wrap pictures">{p.pics.map((img) => <Picture key={img} img={img} />)}</div></section>}
      <nav className="prevnext" aria-label="Other players">
        {before ? <Link to={`players/${before.id}`}><span>← Before</span><b>{before.name}</b></Link> : <Link to="players"><span>← Back to</span><b>All players</b></Link>}
        {after ? <Link to={`players/${after.id}`}><span>After →</span><b>{after.name}</b></Link> : <Link to="players"><span>Back to →</span><b>All players</b></Link>}
      </nav>
    </>
  );
}
