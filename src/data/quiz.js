import { CUPS, TITLES, cupOf } from './cups.js';
import { NATIONS } from './nations.js';

/** Written questions: q, right answer, wrong answers, the edition to read next, and why. */
const WRITTEN = [
  ['Who scored the first World Cup goal?', 'Lucien Laurent', ['Guillermo Stábile', 'Héctor Castro', 'Bert Patenaude'], 1930, 'He scored for France against Mexico on 13 July 1930.'],
  ['Why were there two balls in the 1930 final?', 'The teams could not agree on one', ['The first one burst', 'It was in the rules', 'One was lost in the crowd'], 1930, 'Argentina’s ball was used before half-time and Uruguay’s after it.'],
  ['Where was the trophy hidden during the war?', 'In a shoebox under a bed', ['In a church tower', 'In a Swiss bank', 'On a ship to Brazil'], 1938, 'Ottorino Barassi, an Italian football official, kept it at home.'],
  ['Which World Cup had no final?', '1950', ['1930', '1938', '1962'], 1950, 'Four teams played a final group. Uruguay against Brazil happened to be the match that decided it.'],
  ['Which tournament had the most goals per match?', '1954', ['1938', '1970', '2026'], 1954, 'There were 140 goals in 26 matches, or 5.38 a match.'],
  ['How many goals did Just Fontaine score in 1958?', '13', ['9', '10', '11'], 1958, 'He scored them in six matches. It is still the record for one tournament.'],
  ['Who found the stolen trophy in 1966?', 'A dog called Pickles', ['A Wembley groundsman', 'A taxi driver', 'Two schoolboys'], 1966, 'He sniffed it out under a hedge in south London.'],
  ['What appeared at a World Cup for the first time in 1970?', 'Red and yellow cards', ['Penalty shoot-outs', 'Goal nets', 'Shirt numbers'], 1970, 'Substitutes were new as well. Shoot-outs followed in 1982.'],
  ['Which team was the first from Africa to win a World Cup match?', 'Tunisia', ['Egypt', 'Zaire', 'Cameroon'], 1978, 'They beat Mexico 3–1 in Rosario in 1978.'],
  ['Which match had the first World Cup shoot-out?', 'West Germany v France, 1982', ['Brazil v Italy, 1994', 'Argentina v Italy, 1990', 'Brazil v France, 1986'], 1982, 'It finished 3–3 in Seville and West Germany went through.'],
  ['Against whom did Maradona score the “hand of God” goal?', 'England', ['Belgium', 'Italy', 'West Germany'], 1986, 'It was the quarter-final at the Azteca. The goal of the century came four minutes later.'],
  ['Which final was the first decided on penalties?', '1994', ['1990', '2006', '1978'], 1994, 'Brazil and Italy drew 0–0 in Pasadena.'],
  ['In which year did the World Cup grow to 32 teams?', '1998', ['1982', '1994', '2002'], 1998, 'It went from 16 to 24 in 1982, to 32 in 1998 and to 48 in 2026.'],
  ['Which two countries were the first to share a World Cup?', 'South Korea and Japan', ['Canada and Mexico', 'Spain and Portugal', 'Belgium and the Netherlands'], 2002, 'They hosted it in 2002, the first in Asia.'],
  ['Who scored the winning goal of the 2010 final?', 'Andrés Iniesta', ['David Villa', 'Cesc Fàbregas', 'Fernando Torres'], 2010, 'He scored in the 116th minute against the Netherlands.'],
  ['What was the score when Germany met Brazil in the 2014 semi-final?', '7–1', ['5–0', '4–1', '6–2'], 2014, 'Four of the goals came in six minutes.'],
  ['Which was the first African team in a semi-final?', 'Morocco', ['Cameroon', 'Senegal', 'Ghana'], 2022, 'The other three all stopped at the quarter-finals.'],
  ['Who has scored the most World Cup goals?', 'Kylian Mbappé', ['Lionel Messi', 'Miroslav Klose', 'Pelé'], 2026, 'He finished 2026 with 22, one more than Messi.'],
  ['How many matches were played in 2026?', '104', ['64', '80', '96'], 2026, 'Forty-eight teams played, up from thirty-two.'],
  ['Which country has hosted three times?', 'Mexico', ['Brazil', 'Italy', 'France'], 2026, 'Mexico hosted in 1970 and 1986, and shared the 2026 tournament.'],
  ['Who is the only player with three winner’s titles?', 'Pelé', ['Cafu', 'Ronaldo', 'Franz Beckenbauer'], 1970, 'He won in 1958, 1962 and 1970.'],
].map(([q, right, wrong, year, why]) => ({ q, right, wrong, year, why }));

const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const champion = (c) => ({ q: `Who won the World Cup in ${c.year}?`, right: NATIONS[c.champion].name, wrong: shuffle([...new Set([NATIONS[c.runner].name, ...shuffle(TITLES.filter((t) => t.code !== 'GER' && !NATIONS[c.champion].name.includes(NATIONS[t.code].name)).map((t) => NATIONS[t.code].name))])].filter((n) => n !== NATIONS[c.champion].name)).slice(0, 3), year: c.year, why: `They ${c.how.includes('penalties') ? 'drew' : 'won'} ${c.score}${c.how ? ` ${c.how.includes('penalties') ? `and won ${c.how}` : c.how === 'deciding match' ? 'in the deciding match' : c.how}` : ''} against ${NATIONS[c.runner].name}.` });
const poster = (c) => ({ q: 'Which tournament is this poster for?', poster: c.year, right: `${c.host}, ${c.year}`, wrong: shuffle(CUPS.filter((o) => o.host !== c.host)).slice(0, 3).map((o) => `${o.host}, ${o.year}`), year: c.year, why: c.title + '.' });

export const ROUND = 10;
/** Ten questions: six written, two about champions, two about posters. Never the same tournament twice in a type. */
export function newRound() {
  const cups = shuffle(CUPS);
  return shuffle([...shuffle(WRITTEN).slice(0, 6), ...cups.slice(0, 2).map(champion), ...cups.slice(2, 4).map(poster)]).map((x) => ({ ...x, options: shuffle([x.right, ...x.wrong]) }));
}
export { WRITTEN, cupOf };
