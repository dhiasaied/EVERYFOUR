/*
 * All 23 tournaments, oldest first.
 * Dates, results, attendances and award winners were checked against Wikipedia's tournament tables in December 2026.
 */
const cup = (year, host, hosts, dates, teams, matches, goals, crowd, champion, runner, score, how, third, fourth, venue, city, finalCrowd, boot, ball, best, title, story, more = {}) =>
  ({ year, id: String(year), host, hosts, dates, teams, matches, goals, crowd, champion, runner, score, how, third, fourth, venue, city, finalCrowd, boot, ball, best, title, story, ...more });

export const CUPS = [
  cup(1930, 'Uruguay', ['Uruguay'], '13–30 July', 13, 18, 70, 590549, 'URU', 'ARG', '4–2', '', 'USA', 'YUG', 'Estadio Centenario', 'Montevideo', 68346,
    [['Guillermo Stábile', 'ARG'], 8], { name: 'Tiento and T-Model', style: 'leather', color: '#a8652d', text: 'Two balls were used in the final. Argentina supplied the first and led 2–1 with it. Uruguay supplied the second and won 4–2.' }, null,
    'Thirteen teams and one city', [
      'Uruguay had won the last two Olympic football tournaments and was marking a hundred years of its constitution. It offered to pay the visitors’ travel and hotels, and still only four European teams made the two-week voyage.',
      'Every match was played in Montevideo. The Centenario was finished so late that it opened five days into the tournament. The hosts beat Argentina there in the first final, coming from behind at half-time.']),
  cup(1934, 'Italy', ['Italy'], '27 May – 10 June', 16, 17, 70, 363000, 'ITA', 'TCH', '2–1', 'after extra time', 'GER', 'AUT', 'Stadio Nazionale PNF', 'Rome', 55000,
    [['Oldřich Nejedlý', 'TCH'], 5], { name: 'Federale 102', style: 'leather', color: '#b97a3c', text: 'Made in Rome for the tournament, with cotton laces in place of leather ones, which were kinder to anyone heading it.' }, null,
    'A tournament used as theatre', [
      'So many countries entered that teams had to qualify, even the hosts. Uruguay stayed at home, the only champions never to defend their title. It was a straight knockout from the first round, so eight teams travelled for a single match.',
      'Mussolini’s government turned the event into propaganda. On the pitch Italy trailed Czechoslovakia with ten minutes left, equalised through Raimundo Orsi and won in extra time through Angelo Schiavio.']),
  cup(1938, 'France', ['France'], '4–19 June', 15, 18, 84, 375700, 'ITA', 'HUN', '4–2', '', 'BRA', 'SWE', 'Stade Olympique de Colombes', 'Colombes', 45000,
    [['Leônidas', 'BRA'], 7], { name: 'Allen', style: 'leather', color: '#96592a', text: 'Thirteen leather panels, made in Paris, with the laces on a thin strip of their own.' }, null,
    'The last one before the war', [
      'Austria had qualified, then ceased to exist as a country when Germany annexed it in March. Fifteen teams played instead of sixteen. Cuba and the Dutch East Indies made their only appearances.',
      'Italy kept the trophy under the same coach, Vittorio Pozzo, who is still the only man to coach two World Cup winners. Nobody would play for it again for twelve years.']),
  cup(1950, 'Brazil', ['Brazil'], '24 June – 16 July', 13, 22, 88, 1045246, 'URU', 'BRA', '2–1', 'deciding match', 'SWE', 'ESP', 'Maracanã', 'Rio de Janeiro', 173850,
    [['Ademir', 'BRA'], 9], { name: 'Duplo T', style: 'leather', color: '#c08a4a', text: 'The first World Cup ball without laces. It was inflated through a valve.' }, null,
    'The day the Maracanã went quiet', [
      'This is the only World Cup without a final. Four group winners played a small league, and it happened that the last match decided it: Brazil needed a draw against Uruguay.',
      'Brazil scored first. Juan Alberto Schiaffino equalised, and with eleven minutes left Alcides Ghiggia shot inside the near post. The official crowd was 173,850. Brazil gave up its white shirts afterwards and changed to yellow.']),
  cup(1954, 'Switzerland', ['Switzerland'], '16 June – 4 July', 16, 26, 140, 768607, 'FRG', 'HUN', '3–2', '', 'AUT', 'URU', 'Wankdorfstadion', 'Bern', 62500,
    [['Sándor Kocsis', 'HUN'], 11], { name: 'Swiss World Champion', style: 'leather', color: '#e0a640', text: 'The first ball with 18 panels, in a pattern that lasted for years.' }, null,
    'The miracle of Bern', [
      'Goals came at 5.38 a match, a rate no World Cup has touched since. Austria beat Switzerland 7–5 in a quarter-final. Hungary, unbeaten in four years, put eight past West Germany in the group stage.',
      'They met again in the final, in the rain. Hungary led 2–0 after eight minutes. West Germany were level ten minutes later, and Helmut Rahn scored the winner with six minutes to play.']),
  cup(1958, 'Sweden', ['Sweden'], '8–29 June', 16, 35, 126, 819810, 'BRA', 'SWE', '5–2', '', 'FRA', 'FRG', 'Råsunda Stadium', 'Solna', 49737,
    [['Just Fontaine', 'FRA'], 13], { name: 'Top Star', style: 'leather', color: '#cf8f3e', text: 'Chosen from 102 unmarked balls in a blind test by four FIFA officials.' }, null,
    'A seventeen-year-old arrives', [
      'All four British nations qualified, for the only time. Just Fontaine scored thirteen goals for France in six matches, and nobody has come near that in one tournament since.',
      'Brazil brought Garrincha on the right and Pelé, aged 17, through the middle. Pelé scored a hat-trick in the semi-final and two more in the final. No other team from outside Europe has won a World Cup in Europe.'], { images: ['p58news', 'p58volley'] }),
  cup(1962, 'Chile', ['Chile'], '30 May – 17 June', 16, 32, 89, 893172, 'BRA', 'TCH', '3–1', '', 'CHI', 'YUG', 'Estadio Nacional', 'Santiago', 68679,
    [['Garrincha and five others', 'BRA'], 4], { name: 'Crack', style: 'leather', color: '#e7b650', text: 'Eighteen panels, made in Chile. European teams distrusted it, and some matches used a different ball.' }, null,
    'Garrincha takes over', [
      'Two years earlier the strongest earthquake ever recorded had struck southern Chile. The country rebuilt and hosted the tournament in four cities.',
      'Pelé was injured in Brazil’s second match and played no further part. Garrincha carried the team instead, with two goals in the quarter-final and two in the semi-final. Brazil became the second country to win twice in a row.']),
  cup(1966, 'England', ['England'], '11–30 July', 16, 32, 89, 1563135, 'ENG', 'FRG', '4–2', 'after extra time', 'POR', 'URS', 'Wembley Stadium', 'London', 96924,
    [['Eusébio', 'POR'], 9], { name: 'Challenge 4-Star', style: 'leather', color: '#f0801f', text: 'Slazenger made it with 25 panels, in orange or yellow. Orange was used in the final.' }, null,
    'Off the bar and down', [
      'The trophy was stolen from an exhibition in March and found a week later by a dog called Pickles. North Korea beat Italy, then led Portugal 3–0 before Eusébio scored four.',
      'In the final, West Germany equalised in the last minute of normal time. Geoff Hurst’s second goal hit the bar and bounced down near the line. The linesman gave it. Hurst added a third in the last minute, the first hat-trick in a final.']),
  cup(1970, 'Mexico', ['Mexico'], '31 May – 21 June', 16, 32, 95, 1603975, 'BRA', 'ITA', '4–1', '', 'FRG', 'URU', 'Estadio Azteca', 'Mexico City', 107412,
    [['Gerd Müller', 'FRG'], 10], { name: 'Telstar', style: 'telstar', color: '#12211a', text: 'Thirty-two panels in black and white, easier to follow on a black-and-white television. Many people still draw a football this way.' }, null,
    'Football in colour', [
      'Red and yellow cards, substitutes and live colour television all reached the World Cup together. Italy beat West Germany 4–3 in a semi-final with five goals in extra time.',
      'Brazil won all six of their matches. The fourth goal of the final passed through almost the whole team before Carlos Alberto hit it. A third title meant they kept the Jules Rimet Trophy for good.'], { images: ['p70shoulders', 'p70team'] }),
  cup(1974, 'West Germany', ['Germany'], '13 June – 7 July', 16, 38, 97, 1865753, 'FRG', 'NED', '2–1', '', 'POL', 'BRA', 'Olympiastadion', 'Munich', 78200,
    [['Grzegorz Lato', 'POL'], 7], { name: 'Telstar Durlast', style: 'telstar', color: '#12211a', text: 'The same pattern with a polyurethane coat, so it no longer soaked up the rain.' }, null,
    'Total football, and an answer to it', [
      'A new trophy, by the sculptor Silvio Gazzaniga, was awarded for the first time. The Netherlands played a game in which anyone could turn up anywhere, led by Johan Cruyff.',
      'The Dutch kicked off the final and scored from a penalty before a German player had touched the ball. Paul Breitner levelled with a penalty at the other end, and Gerd Müller turned in the winner before half-time.'], { images: ['p74news', 'p74turn'] }),
  cup(1978, 'Argentina', ['Argentina'], '1–25 June', 16, 38, 102, 1545791, 'ARG', 'NED', '3–1', 'after extra time', 'BRA', 'ITA', 'Estadio Monumental', 'Buenos Aires', 71483,
    [['Mario Kempes', 'ARG'], 6], { name: 'Tango', style: 'tango', color: '#12211a', text: 'Black triads leave twelve white circles that seem to spin. The idea lasted twenty years.' }, null,
    'Ticker tape in Buenos Aires', [
      'Argentina was under a military dictatorship, and the tournament was played in its shadow. In Rosario, Tunisia came back to beat Mexico 3–1, the first win by an African team at a World Cup.',
      'The Dutch reached the final again, this time without Cruyff. Rob Rensenbrink hit the post in the last minute of normal time. Mario Kempes scored his second in extra time and Argentina had a first title.'], { images: ['p78goal', 'p78duel'] }),
  cup(1982, 'Spain', ['Spain'], '13 June – 11 July', 24, 52, 146, 2109723, 'ITA', 'FRG', '3–1', '', 'POL', 'FRA', 'Santiago Bernabéu', 'Madrid', 90089,
    [['Paolo Rossi', 'ITA'], 6], { name: 'Tango España', style: 'tango', color: '#12211a', text: 'The last World Cup ball made of leather, with rubber laid over the seams.' }, ['Paolo Rossi', 'ITA'],
    'Rossi wakes up', [
      'The field grew to 24 teams. Algeria beat West Germany, then went out after the Germans and Austrians played out a result that suited both. Since then the last group matches have kicked off together.',
      'Italy drew all three group matches. Then Paolo Rossi scored three against Brazil, two in the semi-final and one in the final. The other semi-final, West Germany against France, was the first World Cup match settled by a shoot-out.']),
  cup(1986, 'Mexico', ['Mexico'], '31 May – 29 June', 24, 52, 132, 2394031, 'ARG', 'FRG', '3–2', '', 'FRA', 'BEL', 'Estadio Azteca', 'Mexico City', 114600,
    [['Gary Lineker', 'ENG'], 6], { name: 'Azteca', style: 'tango', color: '#1c6a4a', text: 'The first fully synthetic World Cup ball, decorated with patterns from Aztec architecture.' }, ['Diego Maradona', 'ARG'],
    'Maradona, on his own terms', [
      'Colombia had withdrawn as host, so Mexico stepped in and became the first country to stage the tournament twice. An earthquake struck the capital eight months before kick-off.',
      'Diego Maradona scored five and made five. Two of the goals came four minutes apart against England: one with his hand, and one after a run from his own half. Morocco became the first African team to win a group.'], { images: ['p86run', 'p86cup'] }),
  cup(1990, 'Italy', ['Italy'], '8 June – 8 July', 24, 52, 115, 2516215, 'FRG', 'ARG', '1–0', '', 'ITA', 'ENG', 'Stadio Olimpico', 'Rome', 73603,
    [['Salvatore Schillaci', 'ITA'], 6], { name: 'Etrusco Unico', style: 'tango', color: '#3a3f47', text: 'Three Etruscan lion heads sit inside each triad.' }, ['Salvatore Schillaci', 'ITA'],
    'Few goals, long nights', [
      'Cameroon beat the champions, Argentina, in the opening match with nine men. Roger Milla, 38, scored four times and danced at the corner flag as they reached the quarter-finals, further than any African team before.',
      'Goals dried up at 2.21 a match, the lowest rate on record. Both semi-finals went to penalties. A late penalty from Andreas Brehme decided the final, and Franz Beckenbauer had won the cup as captain and as coach.']),
  cup(1994, 'United States', ['United States of America'], '17 June – 17 July', 24, 52, 141, 3587538, 'BRA', 'ITA', '0–0', '3–2 on penalties', 'SWE', 'BUL', 'Rose Bowl', 'Pasadena', 94194,
    [['Hristo Stoichkov and Oleg Salenko', 'BUL'], 6], { name: 'Questra', style: 'tango', color: '#1a2c63', text: 'A layer of foam made it softer to touch and faster off the boot. The triads are filled with stars.' }, ['Romário', 'BRA'],
    'A summer in the heat', [
      'The United States had no top-level professional league at the time, yet drew almost 69,000 people to each match. That average has never been beaten. Bulgaria, without a win in five previous World Cups, reached the semi-finals.',
      'Romário and Bebeto took Brazil to a final that stayed goalless, the first decided on penalties. Roberto Baggio, who had carried Italy there, sent the last kick over the bar. Brazil had a fourth title after 24 years.']),
  cup(1998, 'France', ['France'], '10 June – 12 July', 32, 64, 171, 2785100, 'FRA', 'BRA', '3–0', '', 'CRO', 'NED', 'Stade de France', 'Saint-Denis', 80000,
    [['Davor Šuker', 'CRO'], 6], { name: 'Tricolore', style: 'tango', color: '#2457d6', text: 'The first World Cup ball in several colours. Its blue, white and red come from the French flag.' }, ['Ronaldo', 'BRA'],
    'Two headers from Zidane', [
      'The tournament grew to 32 teams. Croatia, playing its first World Cup as an independent country, finished third. Laurent Blanc’s winner against Paraguay was the first golden goal at a World Cup.',
      'Ronaldo was taken ill hours before the final, left off the team sheet, then put back on it. Zinedine Zidane headed in two corners before half-time, and France became world champions for the first time.'], { images: ['p98header'] }),
  cup(2002, 'South Korea and Japan', ['South Korea', 'Japan'], '31 May – 30 June', 32, 64, 161, 2705197, 'BRA', 'GER', '2–0', '', 'TUR', 'KOR', 'International Stadium', 'Yokohama', 69029,
    [['Ronaldo', 'BRA'], 8], { name: 'Fevernova', style: 'fevernova', color: '#c99a35', text: 'It dropped the Tango pattern after 24 years for four large gold and red shapes.' }, ['Oliver Kahn', 'GER'],
    'Asia’s first, shared by two', [
      'Two countries hosted together for the first time. Senegal beat France, the champions, in the opening match. South Korea knocked out Italy and Spain and became the first Asian team to reach a semi-final.',
      'Ronaldo had barely played for two years because of his knees. He scored eight times, including both goals in the final, and Brazil won a fifth title. No country has won more.'], { images: ['p02finish'] }),
  cup(2006, 'Germany', ['Germany'], '9 June – 9 July', 32, 64, 147, 3359439, 'ITA', 'FRA', '1–1', '5–3 on penalties', 'GER', 'POR', 'Olympiastadion', 'Berlin', 69000,
    [['Miroslav Klose', 'GER'], 5], { name: 'Teamgeist', style: 'propeller', color: '#12211a', text: 'Fourteen bonded panels, a break from the thirty-two stitched ones used since 1970.' }, ['Zinedine Zidane', 'FRA'],
    'Zidane walks past the cup', [
      'The hosts called it a summer fairy tale and packed public squares to watch. Italy conceded two goals in seven matches: an own goal and a penalty.',
      'That penalty was Zidane’s, seven minutes into the final. Marco Materazzi equalised. In extra time, in the last match of his career, Zidane headbutted Materazzi in the chest and was sent off. Italy scored all five of their penalties.']),
  cup(2010, 'South Africa', ['South Africa'], '11 June – 11 July', 32, 64, 145, 3178856, 'ESP', 'NED', '1–0', 'after extra time', 'GER', 'URU', 'Soccer City', 'Johannesburg', 84490,
    [['Thomas Müller', 'GER'], 5], { name: 'Jabulani', style: 'rounds', color: '#e0a32e', text: 'Eight moulded panels, and a flight that goalkeepers complained about for a month.' }, ['Diego Forlán', 'URU'],
    'Africa hosts', [
      'The first World Cup in Africa opened with Siphiwe Tshabalala’s goal for South Africa and the drone of vuvuzelas. Ghana were a missed penalty away from a semi-final.',
      'Spain lost their first match to Switzerland, then won every knockout match 1–0. Andrés Iniesta scored the last of those goals four minutes before the final would have gone to penalties.']),
  cup(2014, 'Brazil', ['Brazil'], '12 June – 13 July', 32, 64, 171, 3429873, 'GER', 'ARG', '1–0', 'after extra time', 'NED', 'BRA', 'Maracanã', 'Rio de Janeiro', 74738,
    [['James Rodríguez', 'COL'], 6], { name: 'Brazuca', style: 'ribbons', color: '#1f8a5b', text: 'Six identical panels shaped like propellers. Brazilian fans voted for the name.' }, ['Lionel Messi', 'ARG'],
    'Seven–one', [
      'Goal-line technology made its first World Cup appearance. Costa Rica topped a group containing Uruguay, Italy and England, all former champions.',
      'In the semi-final in Belo Horizonte, Germany scored four times in six minutes against the hosts and won 7–1. Mario Götze came off the bench to win the final in the 113th minute. No European team had won in the Americas before.']),
  cup(2018, 'Russia', ['Russia'], '14 June – 15 July', 32, 64, 169, 3031768, 'FRA', 'CRO', '4–2', '', 'BEL', 'ENG', 'Luzhniki Stadium', 'Moscow', 78012,
    [['Harry Kane', 'ENG'], 6], { name: 'Telstar 18', style: 'telstar', color: '#3a3f47', text: 'A tribute to the 1970 ball, with its black panels broken into pixels and a chip inside.' }, ['Luka Modrić', 'CRO'],
    'A teenager in a final', [
      'Video assistant referees were used for the first time, and there were more penalties than ever. Germany, the champions, went out in the group stage. Croatia played extra time in three knockout matches in a row and still reached the final.',
      'Kylian Mbappé was 19. He scored twice against Argentina, then once in the final, the first teenager to do so since Pelé. Didier Deschamps became the third man to win as a player and as a coach.'], { images: ['p18run'] }),
  cup(2022, 'Qatar', ['Qatar'], '20 November – 18 December', 32, 64, 172, 3404252, 'ARG', 'FRA', '3–3', '4–2 on penalties', 'CRO', 'MAR', 'Lusail Stadium', 'Lusail', 88966,
    [['Kylian Mbappé', 'FRA'], 8], { name: 'Al Rihla', style: 'shards', color: '#2457d6', text: 'Twenty panels, printed with water-based inks. The name means “the journey” in Arabic.' }, ['Lionel Messi', 'ARG'],
    'The final that would not end', [
      'It was the first World Cup in the Middle East, and the first held in November and December. The treatment of migrant workers overshadowed the preparations. Morocco beat Spain and Portugal to become the first African semi-finalists.',
      'Argentina lost to Saudi Arabia, then never lost again. They led France 2–0 and 3–2 in the final and were pulled back each time by Mbappé, who scored three. Argentina won the shoot-out, and Lionel Messi had the one trophy he was missing.'], { images: ['p22pen', 'p22cup'] }),
  cup(2026, 'Canada, Mexico and the United States', ['Canada', 'Mexico', 'United States of America'], '11 June – 19 July', 48, 104, 308, 6810966, 'ESP', 'ARG', '1–0', 'after extra time', 'ENG', 'FRA', 'MetLife Stadium', 'East Rutherford', 80663,
    [['Kylian Mbappé', 'FRA'], 10], { name: 'Trionda', style: 'waves', color: '#e63b2e', text: 'Four panels, and three waves of colour for the three host countries.' }, ['Rodri', 'ESP'],
    'Forty-eight teams, three hosts', [
      'The field grew by half and the matches from 64 to 104. Mexico became the first country to host three times. Cape Verde, Curaçao, Jordan and Uzbekistan played their first World Cup, and Cape Verde opened with a goalless draw against Spain.',
      'Mbappé scored ten and passed Messi and Miroslav Klose to become the leading scorer in World Cup history, with 22. Spain conceded once in eight matches. Ferran Torres scored the only goal of the final in the 106th minute.'], { images: ['p26strike', 'p26team'] }),
];
export const cupOf = (year) => CUPS.find((c) => c.year === Number(year));
export const resultOf = (c) => `${c.score}${c.how ? `, ${c.how}` : ''}`;
export const perMatch = (c) => c.goals / c.matches;

/** Five chapters used to walk through the century. */
export const ERAS = [
  { id: 'first', title: 'Three tournaments and a war', from: 1930, to: 1938, text: 'It starts with thirteen teams, one city and a sea voyage. Two European tournaments follow. Then the world stops, and an Italian official hides the trophy in a shoebox under his bed.' },
  { id: 'return', title: 'The crowds come back', from: 1950, to: 1966, text: 'Football returns to the biggest stadium ever built. Television arrives, Hungary dazzle and lose, and a boy from Brazil becomes the most famous player alive.' },
  { id: 'colour', title: 'Football in colour', from: 1970, to: 1990, text: 'The game gets cards, substitutes and bright shirts. Cruyff, Kempes, Rossi and Maradona each own a summer. The field grows to 24.' },
  { id: 'world', title: 'The whole world plays', from: 1994, to: 2010, text: 'The United States, Asia and Africa host for the first time. Thirty-two teams qualify, and Ronaldo, Zidane and Iniesta write the endings.' },
  { id: 'now', title: 'Records fall', from: 2014, to: 2026, text: 'Referees get cameras. Messi waits sixteen years for one trophy, Mbappé passes everyone on the scoring list, and the tournament grows to 48 teams.' },
];
export const eraOf = (year) => ERAS.find((e) => year >= e.from && year <= e.to);

/** Men with the most World Cup goals, after the 2026 tournament. */
export const SCORERS = [['Kylian Mbappé', 'FRA', 22, 22], ['Lionel Messi', 'ARG', 21, 34], ['Miroslav Klose', 'GER', 16, 24], ['Ronaldo', 'BRA', 15, 19], ['Gerd Müller', 'FRG', 14, 13], ['Harry Kane', 'ENG', 14, 18], ['Just Fontaine', 'FRA', 13, 6], ['Pelé', 'BRA', 12, 14], ['Sándor Kocsis', 'HUN', 11, 5], ['Jürgen Klinsmann', 'GER', 11, 17], ['Cristiano Ronaldo', 'POR', 11, 27]];

/** Titles per nation, most first, then by first title. */
export const TITLES = Object.values(CUPS.reduce((all, c) => { const k = c.champion === 'FRG' ? 'GER' : c.champion; (all[k] ??= { code: k, years: [] }).years.push(c.year); return all; }, {})).sort((a, b) => b.years.length - a.years.length || a.years[0] - b.years[0]);
