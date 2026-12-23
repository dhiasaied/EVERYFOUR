import { Fragment, useState } from 'react';
import { CUPS, ERAS, resultOf } from '../data/cups.js';
import { NATIONS } from '../data/nations.js';
import { Link, go } from '../lib/router.jsx';
import { CupCard } from '../ui/Cards.jsx';
import { Filters, PageHead } from '../ui/Layout.jsx';
import { Nation } from '../ui/Marks.jsx';

const num = (n) => n.toLocaleString('en-GB');
export default function Tournaments() {
  const [era, setEra] = useState('all'), [view, setView] = useState('posters'), e = ERAS.find((x) => x.id === era), list = CUPS.filter((c) => !e || (c.year >= e.from && c.year <= e.to));
  return (
    <>
      <PageHead title="Tournaments">All 23 editions in the order they were played. Open one for its story, its final, its ball and the people who mattered.</PageHead>
      <div className="wrap section">
        <div className="tools-row"><Filters label="Period" value={era} onChange={setEra} options={[['all', 'All'], ...ERAS.map((x) => [x.id, `${x.from}–${x.to}`])]} /><Filters label="View" value={view} onChange={setView} options={[['posters', 'Posters'], ['table', 'Table']]} /></div>
        {view === 'posters' ? (
          <div className="grid cups">{list.map((c) => <Fragment key={c.year}><CupCard cup={c} />{c.year === 1938 && <div className="gap-card" data-rise=""><b>1942</b><b>1946</b><p>Not played. The world was at war, and then recovering from it.</p></div>}</Fragment>)}</div>
        ) : (
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Table of tournaments"><table>
            <thead><tr><th>Year</th><th>Host</th><th>Champions</th><th>Final</th><th>Runners-up</th><th className="n">Teams</th><th className="n">Matches</th><th className="n">Goals</th><th className="n">Spectators</th></tr></thead>
            <tbody>{list.map((c) => <tr key={c.year} onClick={() => go(`tournaments/${c.year}`)}><th scope="row"><Link to={`tournaments/${c.year}`}>{c.year}</Link></th><td>{c.host}</td><td><Nation code={c.champion} /></td><td>{resultOf(c)}</td><td><Nation code={c.runner}>{NATIONS[c.runner].name}</Nation></td><td className="n">{c.teams}</td><td className="n">{c.matches}</td><td className="n">{c.goals}</td><td className="n">{num(c.crowd)}</td></tr>)}</tbody>
          </table></div>
        )}
      </div>
    </>
  );
}
