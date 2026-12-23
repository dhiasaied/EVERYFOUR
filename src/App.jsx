import { Component, Suspense, lazy, useEffect, useRef } from 'react';
import { placePage, useRoute } from './lib/router.jsx';
import { useRise } from './lib/reveal.js';
import { Footer, Header, NAME } from './ui/Layout.jsx';
import Home from './pages/Home.jsx';
import Tournaments from './pages/Tournaments.jsx';
import Tournament from './pages/Tournament.jsx';
import Champions from './pages/Champions.jsx';
import Players from './pages/Players.jsx';
import Player from './pages/Player.jsx';
import Moments from './pages/Moments.jsx';
import Hosts from './pages/Hosts.jsx';
import Quiz from './pages/Quiz.jsx';
import About from './pages/About.jsx';
import Missing from './pages/Missing.jsx';
import { cupOf } from './data/cups.js';
import { playerOf } from './data/players.js';

const Album = lazy(() => import('./pages/Album.jsx'));

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error(error); }
  render() { return this.state.failed ? <Missing title="This page could not be shown">Something went wrong while drawing it. Reload to try again.</Missing> : this.props.children; }
}

/** Turns an address into a page and its title. */
function resolve(route) {
  const [page, id, extra] = route.split('/'), cup = id && cupOf(id), player = id && playerOf(id);
  if (!route) return [<Home key="home" />, null];
  if (extra) return [<Missing key="missing" />, 'Page not found'];
  if (page === 'tournaments' && cup) return [<Tournament key={cup.year} cup={cup} />, `${cup.year} ${cup.host}`];
  if (page === 'players' && player) return [<Player key={player.id} player={player} />, player.name];
  const plain = { tournaments: [<Tournaments key="t" />, 'Tournaments'], champions: [<Champions key="c" />, 'Champions'], players: [<Players key="p" />, 'Players'], moments: [<Moments key="m" />, 'Moments'], hosts: [<Hosts key="h" />, 'Hosts'], quiz: [<Quiz key="q" />, 'Quiz'], album: [<Album key="a" />, 'Album'], about: [<About key="i" />, 'About and sources'] };
  return (!id && Object.hasOwn(plain, page) && plain[page]) || [<Missing key="missing" />, 'Page not found'];
}

export default function App() {
  const route = useRoute(), [page, title] = resolve(route), main = useRef(), first = useRef(true), full = route === 'album';
  useEffect(() => {
    document.title = title ? `${title} | ${NAME}` : `${NAME}, a history of the World Cup`;
    if (first.current) { first.current = false; return; }
    placePage(route); main.current?.focus({ preventScroll: true });
  }, [route, title]);
  useRise(main, route);
  return (
    <Boundary key={route}>
      <Header />
      <main id="main" ref={main} tabIndex={-1} className={full ? 'full' : undefined}><Suspense fallback={<p className="waiting">Opening the page</p>}>{page}</Suspense></main>
      {!full && <Footer />}
    </Boundary>
  );
}
