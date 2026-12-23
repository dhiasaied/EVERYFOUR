import { Link } from '../lib/router.jsx';
import { SIDES } from '../data/album.js';
import { NATIONS } from '../data/nations.js';
import { Poster, Shirt } from './Marks.jsx';

/* Titles and captions for the project's pictures come from the album they were made for. */
const PICTURES = Object.fromEntries(SIDES.flatMap((s) => s || []).filter((i) => i.img).map((i) => [i.img, { title: i.title, note: i.note }]));

export function CupCard({ cup, small }) {
  return (
    <Link to={`tournaments/${cup.year}`} className={small ? 'cup-card small' : 'cup-card'} data-rise="" aria-label={`${cup.year}, ${cup.host}. Champions: ${NATIONS[cup.champion].name}`}>
      <Poster year={cup.year} />
      <span className="cup-text"><b>{cup.host}</b><span><Shirt code={cup.champion} size={22} />{NATIONS[cup.champion].name}</span></span>
    </Link>
  );
}
export function Picture({ img, caption = true, eager }) {
  const { title, note } = PICTURES[img] || {};
  return <figure className="picture" data-rise=""><img src={`./photos/${img}.webp`} alt={title || ''} loading={eager ? 'eager' : 'lazy'} />{caption && <figcaption><b>{title}</b> {note}</figcaption>}</figure>;
}
export function PlayerCard({ player }) {
  const face = player.pics.find((p) => p.startsWith('c_'));
  return (
    <Link to={`players/${player.id}`} className="player-card" data-rise="">
      <span className="face" style={{ background: NATIONS[player.code].shirt === '#ffffff' ? '#dfe8dc' : NATIONS[player.code].shirt }}>{face ? <img src={`./photos/${face}.webp`} alt="" loading="lazy" /> : <Shirt code={player.code} no={player.no} size={150} />}</span>
      <span className="player-text"><b>{player.name}</b><span>{NATIONS[player.code].name}, {player.cups[0]}{player.cups.length > 1 ? `–${player.cups.at(-1)}` : ''}</span></span>
    </Link>
  );
}
