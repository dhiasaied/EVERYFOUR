import { useState } from 'react';
import { ERAS } from '../data/cups.js';
import { NATIONS } from '../data/nations.js';
import { PLAYERS } from '../data/players.js';
import { PlayerCard } from '../ui/Cards.jsx';
import { Filters, PageHead } from '../ui/Layout.jsx';

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export default function Players() {
  const [era, setEra] = useState('all'), [q, setQ] = useState(''), e = ERAS.find((x) => x.id === era);
  const list = PLAYERS.filter((p) => (!e || p.cups.some((y) => y >= e.from && y <= e.to)) && plain(`${p.name} ${NATIONS[p.code].name}`).includes(plain(q.trim())));
  return (
    <>
      <PageHead title="Players">{PLAYERS.length} footballers the World Cup would be poorer without, in the order they first appeared.</PageHead>
      <div className="wrap section">
        <div className="tools-row"><Filters label="Period" value={era} onChange={setEra} options={[['all', 'All'], ...ERAS.map((x) => [x.id, `${x.from}–${x.to}`])]} /><label className="search"><span className="sr">Search players</span><input type="search" value={q} placeholder="Name or country" onChange={(ev) => setQ(ev.target.value)} /></label></div>
        {list.length ? <div className="grid players">{list.map((p) => <PlayerCard key={p.id} player={p} />)}</div> : <div className="empty"><p>Nobody here matches “{q}”{e && ` between ${e.from} and ${e.to}`}.</p><button type="button" className="btn" onClick={() => { setQ(''); setEra('all'); }}>Show everyone</button></div>}
      </div>
    </>
  );
}
