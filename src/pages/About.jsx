import { Link } from '../lib/router.jsx';
import { NAME, PageHead } from '../ui/Layout.jsx';

const SOURCES = [['Results, hosts and award winners', 'https://en.wikipedia.org/wiki/FIFA_World_Cup'], ['Goalscoring records', 'https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_top_goalscorers'], ['Match balls', 'https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_official_match_balls'], ['The 2026 tournament', 'https://en.wikipedia.org/wiki/2026_FIFA_World_Cup']];
export default function About() {
  return (
    <>
      <PageHead title="About and sources">{NAME} tells the story of the men’s World Cup in the order it happened: once every four years, apart from the two the war took.</PageHead>
      <div className="wrap section prose wide">
        <h2>Where the facts come from</h2><p>Dates, scores, attendances, award winners and scoring records were checked in December 2026 against these pages. Early attendance figures are estimates, and historians still disagree about some goals from the 1930s and 1950s.</p>
        <ul>{SOURCES.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{t}</a> on Wikipedia</li>)}</ul>
        <h2>Where the pictures come from</h2><p>The 23 posters, the shirts and the pitch markings were drawn for this site. They are not official artwork. The photographs are staged scenes with clay-style figures, made for <Link to="album">the album</Link>. They show toy versions of real moments, so treat them as a tribute and not as a record.</p>
        <h2>Whose site it is</h2><p>Designed and built by Dhia Eddine Saied. It is independent and has no link to FIFA, any federation, club or player.</p>
        <h2>With thanks</h2><p>The idea of a football scrapbook you can open in the browser comes from a project by Nihal K. The country shapes on the globe are from Natural Earth, through the World Atlas package. Typefaces: Anton, Archivo, Alfa Slab One, Reenie Beanie and Old Standard TT, all under the SIL Open Font License.</p>
      </div>
    </>
  );
}
