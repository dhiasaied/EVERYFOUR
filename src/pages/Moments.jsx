import { useState } from 'react';
import { cupOf } from '../data/cups.js';
import { KINDS, MOMENTS } from '../data/moments.js';
import { Link } from '../lib/router.jsx';
import { Picture } from '../ui/Cards.jsx';
import { Filters, PageHead } from '../ui/Layout.jsx';

const ONE = { goal: 'Goal', match: 'Match', shock: 'Shock', first: 'Milestone' };
export default function Moments() {
  const [kind, setKind] = useState('all'), list = MOMENTS.filter((m) => kind === 'all' || m.kind === kind), years = [...new Set(list.map((m) => m.year))];
  return (
    <>
      <PageHead title="Moments">Goals, shocks and turning points, from the first shot in Montevideo to the 106th minute in New Jersey.</PageHead>
      <div className="wrap section">
        <Filters label="Kind of moment" value={kind} onChange={setKind} options={[['all', 'All', MOMENTS.length], ...Object.entries(KINDS).map(([id, t]) => [id, t, MOMENTS.filter((m) => m.kind === id).length])]} />
        <div className="timeline">{years.map((y) => (
          <section key={y} aria-label={String(y)}>
            <h2>{cupOf(y) ? <Link to={`tournaments/${y}`}>{y}</Link> : y}</h2>
            <div>{list.filter((m) => m.year === y).map((m) => <article key={m.id} className={m.img ? 'moment has-img' : 'moment'} data-kind={m.kind} data-rise=""><div><span className="kind">{ONE[m.kind]}</span><h3>{m.title}</h3><p className="date">{m.date}</p><p>{m.text}</p></div>{m.img && <Picture img={m.img} caption={false} />}</article>)}</div>
          </section>
        ))}</div>
      </div>
    </>
  );
}
