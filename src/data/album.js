/*
 * The album. Every side of every leaf is a list of cut-outs, bottom one first.
 * x / y are the centre of the cut-out in page units (100 wide, 130 tall, y down), r is degrees.
 * Cut-outs that leave the page (x > 100 on a right-hand page) stick out of the book like tabs.
 */
const photo = (img, x, y, w, h, r, o = {}) => ({ type: 'photo', img, x, y, w, h, r, ...o });
const card = (img, name, number, x, y, r, o = {}) => ({ type: 'card', img, name, number, x, y, w: 34, h: 47, r, title: name, ...o });
const ticket = (a, b, score, title, place, x, y, r, o = {}) => ({ type: 'ticket', a, b, score, head: title, title, place, x, y, w: 50, h: 24, r, ...o });
const badge = (n, top, x, y, w, r, o = {}) => ({ type: 'badge', n, top, x, y, w, h: w, r, ...o });
const trophy = (x, y, w, r, o = {}) => ({ type: 'render', model: 'trophy', x, y, w, h: w * 1.35, r, title: 'The EVERYFOUR cup', note: 'Our own two-handled cup, modelled for this album. Drag to turn it.', ...o });

export const CHAPTERS = [
  { title: 'Kick-off', line: 'Pull the turf cover open' },
  { title: 'Title page', line: 'Football’s greatest matches' },
  { title: 'Pelé', line: 'Sweden 1958 to Mexico 1970' },
  { title: 'Cruyff and Beckenbauer', line: 'Munich, 1974' },
  { title: 'Tunisia', line: 'Rosario, 1978' },
  { title: 'Maradona', line: 'Mexico, 1986' },
  { title: 'Zidane and Ronaldo', line: 'Paris 1998, Yokohama 2002' },
  { title: 'Cristiano', line: 'Paris 2016, Turin 2018' },
  { title: 'Messi', line: 'Lusail, 2022' },
  { title: 'Mbappé and Bonmatí', line: 'Moscow 2018, Sydney 2023' },
  { title: 'World Cup 2026', line: 'New Jersey, 2026' },
  { title: 'Your pages', line: 'Two blank pages for your own matches' },
  { title: 'Full time', line: 'How the album was made' },
];

export const SIDES = [
  null, // side 0 is the corduroy lining

  /* 1 — title page */
  [
    { type: 'ransom', lines: ["FOOTBALL'S", 'GREATEST', 'MATCHES'], x: 50, y: 25, w: 90, h: 44, r: -1 },
    { type: 'stub', title: 'MATCH TICKET', lines: ['SECTION F · ROW 1', 'KEEP THIS HALF', 'ADMIT ONE'], x: 27, y: 116, w: 44, h: 20, r: -7, title2: 1, note: 'Good for every match in this album.' },
    trophy(28, 80, 45, -3),
    photo('title', 73, 84, 42, 58, 3, { title: 'The number ten', note: 'Six of the matches in this book turned on a player wearing it.' }),
    { type: 'hazard', x: 72, y: 54.5, w: 36, h: 7, r: -2 },
  ],

  /* 2, 3 — Pelé */
  [
    { type: 'news', img: 'p58news', paper: 'THE EVERYFOUR POST', date: 'SOLNA, 29 JUNE 1958', headline: 'PELÉ, 17, IS KING OF THE WORLD', body: 'Two goals in the final from a boy who was not yet eighteen. Brazil came from behind to beat the hosts and win the World Cup for the first time, and the youngest player on the pitch wept on the shoulders of his team-mates.', x: 37, y: 34, w: 66, h: 58, r: -1.2, title: 'Pelé, 17, is king of the world', note: 'Pelé scored twice in the 1958 final. He is still the youngest player to score in one.' },
    ticket('SWE', 'BRA', '2–5', 'WORLD CUP FINAL 1958', 'RÅSUNDA, SOLNA', 33, 80, -2, { title: 'Sweden 2–5 Brazil', note: 'Brazil played in blue that day: Sweden had the right to wear yellow.' }),
    photo('p58volley', 80, 78, 33, 33, 4, { grade: 'film', title: 'The final, 1958', note: 'He flicked the ball over a defender and volleyed it in before it landed.' }),
    { type: 'shirt', n: 10, x: 22, y: 109, w: 30, h: 32, r: -4 },
    badge(3, 'WORLD CHAMPION', 56, 107, 33, 6, { bottom: '1958 1962 1970', title: 'Three World Cups', note: 'Pelé is the only player to have won three.' }),
    { type: 'render', model: 'ball', x: 86, y: 112, w: 22, h: 22, r: 0, title: 'The match ball', note: 'Twelve pentagons, twenty hexagons. Drag to spin it.' },
  ],
  [
    photo('p70shoulders', 47, 29, 76, 50, 1, { grade: 'film', caption: 'Pelé, on their shoulders', sub: 'Azteca, Mexico City, 21 June 1970', title: 'On their shoulders', note: 'Carried off the pitch at the Azteca after his third World Cup.' }),
    ticket('BRA', 'ITA', '4–1', 'WORLD CUP FINAL 1970', 'AZTECA, MEXICO CITY', 29, 68, -3, { tint: '#d5e3b2', color: '#0d7a46', title: 'Brazil 4–1 Italy', note: 'Pelé headed the first goal and rolled the pass for the last, by Carlos Alberto.' }),
    photo('p70team', 78, 76, 56, 41, 3, { grade: 'film', title: 'Brazil, 1970', note: 'Six matches, six wins.' }),
    { type: 'stamp', year: '1970', line: 'MEXICO', x: 17, y: 104, w: 23, h: 30, r: -4 },
    { type: 'number', n: '10', x: 50, y: 107, w: 40, h: 31, r: 2 },
    { type: 'bookings', x: 84, y: 113, w: 22, h: 22, r: 6, title: 'Red and yellow', note: 'Cards were used at a World Cup for the first time in 1970.' },
  ],

  /* 4, 5 — 1974 */
  [
    { type: 'news', img: 'p74news', paper: 'THE EVERYFOUR POST', date: 'MUNICH, 7 JULY 1974', headline: 'CRUYFF MEETS BECKENBAUER', body: 'The Dutch scored from the spot before a German player had touched the ball. The hosts answered with a penalty of their own, then Müller turned and shot low to win the cup before half-time.', x: 38, y: 33, w: 68, h: 56, r: 1, title: 'Cruyff meets Beckenbauer', note: 'Two captains, two ideas of how to play, one final.' },
    photo('p74turn', 23, 94, 36, 48, -3, { grade: 'film', title: 'The turn', note: 'A fake cross, a drag behind the standing leg, and the defender was facing the wrong way.' }),
    { type: 'tactic', title: 'the turn', path: [[0.2, 0.9], [0.35, 0.6], [0.62, 0.55], [0.4, 0.4], [0.5, 0.08]], x: 82, y: 72, w: 31, h: 36, r: 4, note: 'Traced from the Netherlands v Sweden group match, 1974.' },
    badge(3, "BALLON D'OR", 60, 108, 34, -5, { color: '#d9641c', bottom: '1971 1973 1974', title: 'Three Ballons d’Or', note: 'Cruyff won in 1971, 1973 and 1974.' }),
  ],
  [
    { type: 'envelope', x: 84, y: 66, w: 62, h: 122, r: 0, layer: 'under' },
    ticket('GER', 'NED', '2–1', 'WORLD CUP FINAL 1974', 'OLYMPIASTADION, MUNICH', 27, 18, 2, { w: 46, tint: '#f0d6b6', title: 'West Germany 2–1 Netherlands', note: 'Neeskens, then Breitner, both from penalties, then Müller.' }),
    { type: 'bookings', x: 25, y: 46, w: 27, h: 27, r: 3 },
    { type: 'boot', x: 26, y: 78, w: 42, h: 27, r: -3, title: 'Size 42, left foot' },
    { type: 'star', x: 24, y: 109, w: 26, h: 26, r: 8 },
    { type: 'tape', label: 'CAPTAIN', x: 78, y: 37, w: 54, h: 14, r: -7, title: 'Two captains', note: 'Cruyff wore one armband that day, Beckenbauer the other.' },
    card('c_cruyff', 'CRUYFF', 14, 76, 85, 5, { line: 'NETHERLANDS', color: '#e8691b', alt: '#ffd9b0', note: 'He wore 14 when starting players still wore 1 to 11.' }),
  ],

  /* 6, 7 — Tunisia 1978 */
  [
    { type: 'gingham', a: '#d8232f', b: '#fff', x: 50, y: 126, w: 96, h: 18, r: 0, size: 3 },
    photo('p78goal', 45, 32, 74, 58, -1.5, { focus: 0.1, grade: 'eighties', caption: 'Three goals after the break', sub: 'Rosario, 2 June 1978', title: 'Three goals after the break', note: 'Kaabi, Ghommidh and Dhouieb scored in the second half.' }),
    ticket('TUN', 'MEX', '3–1', 'WORLD CUP GROUP 2, 1978', 'ARROYITO, ROSARIO', 32, 76, 2, { tint: '#f3ddd2', title: 'Tunisia 3–1 Mexico', note: 'Mexico led at half-time from a penalty.' }),
    badge(1, 'FIRST AFRICAN WIN', 80, 78, 35, 7, { color: '#c91d2b', bottom: 'WORLD CUP', title: 'The first', note: 'No African team had won a World Cup match before this one.' }),
    { type: 'flag', flag: 'TUN', x: 27, y: 105, w: 34, h: 23, r: -5 },
    { type: 'shirt', n: 9, color: '#d3202c', trim: '#fff', x: 66, y: 110, w: 27, h: 29, r: 5 },
  ],
  [
    { type: 'label', title: 'RETURN TO SENDER', lines: ['FROM: ROSARIO, ARGENTINA', 'TO: TUNIS, TUNISIA', 'CONTENTS: ONE WIN'], x: 103, y: 96, w: 26, h: 60, r: 1, layer: 'under' },
    photo('p78duel', 31, 41, 46, 62, 2, { grade: 'eighties', title: 'Down the left', note: 'Tunisia went on to hold West Germany, the champions, to 0–0.' }),
    card('c_kaabi', 'KAABI', 3, 77, 34, -4, { line: 'TUNISIA', color: '#c91d2b', alt: '#fff', bg: '#f7e6d8', note: 'Ali Kaabi, a defender, scored the equaliser.' }),
    { type: 'note', id: 'tun', text: '1–0 down at the break. Then three goals, and a whole continent on its feet.', x: 32, y: 97, w: 50, h: 40, r: -3 },
    { type: 'burst', label: '3–1', x: 73, y: 80, w: 30, h: 28, r: 6 },
    { type: 'stamp', year: '1978', line: 'ARGENTINA', color: '#3b82c4', x: 72, y: 113, w: 21, h: 27, r: 5 },
  ],

  /* 8, 9 — Maradona */
  [
    { type: 'news', img: 'p86hand', paper: 'THE EVERYFOUR POST', date: 'MEXICO CITY, 22 JUNE 1986', headline: 'THE HAND OF GOD', body: 'He is a head shorter than the goalkeeper and still reached it first. The referee gave the goal. Four minutes later came another, and nobody argued with that one: from his own half, past half the England side and in.', x: 38, y: 34, w: 68, h: 58, r: -1.5, title: 'The hand of God', note: 'The first of his two goals against England in the quarter-final.' },
    photo('p86run', 29, 95, 40, 52, 3, { grade: 'eighties', title: 'The other one', note: 'Four minutes after the hand. Voted goal of the century by FIFA’s readers in 2002.' }),
    { type: 'tactic', title: 'the other one', path: [[0.55, 0.96], [0.72, 0.8], [0.85, 0.55], [0.78, 0.38], [0.66, 0.24], [0.6, 0.06]], x: 73, y: 86, w: 34, h: 42, r: -3 },
    ticket('ARG', 'ENG', '2–1', 'QUARTER-FINAL 1986', 'AZTECA, MEXICO CITY', 70, 118, 3, { w: 44, h: 21, tint: '#d9e6f2', title: 'Argentina 2–1 England', note: 'Lineker pulled one back with ten minutes left.' }),
  ],
  [
    { type: 'sheet', color: '#d2202d', x: 51, y: 61, w: 98, h: 136, r: 0, layer: 'under' },
    photo('p86cup', 47, 53, 64, 84, -2, { grade: 'eighties', title: 'Champion', note: 'Five goals and five assists in seven matches.' }),
    { type: 'stamp', year: '1986', line: 'MEXICO', color: '#c91d5b', x: 86, y: 16, w: 22, h: 28, r: 6 },
    ticket('ARG', 'GER', '3–2', 'WORLD CUP FINAL 1986', 'AZTECA, MEXICO CITY', 66, 107, 4, { w: 54, title: 'Argentina 3–2 West Germany', note: 'Germany came back from two down. Maradona’s pass sent Burruchaga through to win it.' }),
    badge(10, 'EL DIEZ', 23, 107, 36, -8, { color: '#2b78c2', bottom: 'ARGENTINA', title: 'El Diez', note: 'The ten.' }),
  ],

  /* 10, 11 — Zidane, Ronaldo */
  [
    photo('p98header', 43, 32, 74, 58, 1.5, { focus: 0, caption: 'Twice, from corners', sub: 'Stade de France, 12 July 1998', title: 'Twice, from corners', note: 'Zidane scored two headers before half-time in the 1998 final.' }),
    card('c_zidane', 'ZIDANE', 10, 25, 90, -4, { line: 'FRANCE', color: '#2446a0', alt: '#fff', note: 'He scored in two World Cup finals, 1998 and 2006.' }),
    ticket('FRA', 'BRA', '3–0', 'WORLD CUP FINAL 1998', 'STADE DE FRANCE', 72, 71, 3, { tint: '#d6e2f4', color: '#2456b8', title: 'France 3–0 Brazil', note: 'Petit ran through to score the third in stoppage time.' }),
    { type: 'pennant', flag: 'FRA', x: 59, y: 105, w: 24, h: 34, r: -5 },
    { type: 'render', model: 'medal', x: 86, y: 103, w: 25, h: 40, r: 5, title: 'Winner’s medal', note: 'Drag to turn it over.' },
  ],
  [
    { type: 'gingham', a: '#62b93c', x: 104, y: 9, w: 34, h: 20, r: 1, size: 3, layer: 'under' },
    photo('p02finish', 45, 32, 74, 58, -1.5, { caption: 'Ronaldo, back from two knee injuries', sub: 'Yokohama, 30 June 2002', title: 'Back from the injuries', note: 'He scored both goals in the final, and eight in the tournament.' }),
    ticket('GER', 'BRA', '0–2', 'WORLD CUP FINAL 2002', 'YOKOHAMA', 30, 72, -3, { tint: '#d5e3b2', color: '#0d7a46', title: 'Germany 0–2 Brazil', note: 'Brazil’s fifth World Cup.' }),
    card('c_ronaldo9', 'RONALDO', 9, 78, 84, 4, { line: 'BRAZIL', color: '#0d8a48', alt: '#f7d117', bg: '#fbeea2', note: 'Ronaldo Nazário, the number nine.' }),
    badge(8, 'GOALS IN 2002', 36, 104, 36, -6, { color: '#1c4fa8', bottom: 'GOLDEN BOOT', title: 'Eight goals', note: 'The most by one player at a World Cup since 1970, until Mbappé’s ten in 2026.' }),
  ],

  /* 12, 13 — Cristiano */
  [
    photo('p16cheer', 29, 40, 48, 64, -2, { title: 'Portugal’s first', note: 'Injured after 25 minutes of the Euro 2016 final, he spent extra time shouting from the touchline.' }),
    badge(5, "BALLON D'OR", 77, 24, 36, 6, { color: '#0d6b3f', bottom: '2008 TO 2017', title: 'Five Ballons d’Or', note: '2008, 2013, 2014, 2016 and 2017.' }),
    card('c_cristiano', 'CRISTIANO', 7, 76, 73, 4, { line: 'PORTUGAL', color: '#c21a2b', alt: '#0f7a46', bg: '#f3e2c8', note: 'He captained Portugal to their first major title.' }),
    { type: 'number', n: '7', x: 24, y: 100, w: 26, h: 36, r: -6, color: '#c21a2b', edge: '#0f7a46' },
    { type: 'boot', color: '#1e9e63', x: 61, y: 113, w: 38, h: 25, r: -5 },
  ],
  [
    { type: 'render', model: 'ball', x: 101, y: 45, w: 30, h: 30, r: 0, layer: 'under', title: 'The match ball', note: 'Drag to spin it.' },
    photo('p08bike', 44, 33, 72, 62, 1.5, { focus: 0, caption: 'Overhead, and the away fans clapped', sub: 'Turin, 3 April 2018', title: 'The overhead kick', note: 'For Real Madrid at Juventus, in the Champions League quarter-final.' }),
    ticket('POR', 'FRA', '1–0', 'EURO 2016 FINAL', 'STADE DE FRANCE · AFTER EXTRA TIME', 31, 75, -3, { tint: '#d8ead6', color: '#0d7a46', title: 'Portugal 1–0 France', note: 'Eder, a substitute, scored in the 109th minute.' }),
    photo('p16siu', 78, 92, 37, 49, 4, { title: 'Turn, jump, land', note: 'You know the shout that goes with it.' }),
    { type: 'whistle', x: 30, y: 105, w: 36, h: 27, r: -6 },
  ],

  /* 14, 15 — Messi */
  [
    photo('p22cup', 30, 42, 50, 66, -2, { title: 'The one he was missing', note: 'His fifth World Cup, at 35.' }),
    card('c_messi', 'MESSI', 10, 78, 33, 4, { line: 'ARGENTINA', color: '#5aa7dc', alt: '#fff', bg: '#eaf4fb', note: 'He scored in every knockout round in 2022.' }),
    badge(8, "BALLON D'OR", 77, 80, 34, 5, { color: '#2456b8', bottom: '2009 TO 2023', title: 'Eight Ballons d’Or', note: 'Nobody has won more.' }),
    { type: 'scribble', text: 'Messi two, Mbappé three, then penalties.', x: 35, y: 91, w: 54, h: 17, r: -3 },
    { type: 'flag', flag: 'ARG', x: 31, y: 113, w: 32, h: 22, r: 4 },
    { type: 'star', x: 66, y: 113, w: 22, h: 22, r: -8 }, 
  ],
  [
    photo('p22pen', 46, 31, 76, 56, 1.5, { caption: 'The shoot-out', sub: 'Lusail, 18 December 2022', title: 'The shoot-out', note: 'Messi took the first and rolled it in.' }),
    ticket('ARG', 'FRA', '3–3', 'WORLD CUP FINAL 2022', 'LUSAIL · ARGENTINA WON 4–2 ON PENALTIES', 31, 72, -2, { tint: '#d9e8f5', color: '#2456b8', title: 'Argentina 3–3 France', note: 'Argentina led 2–0 and 3–2. France drew level both times.' }),
    trophy(71, 88, 43, 4),
    { type: 'shirt', n: 10, color: '#fdfdfd', stripes: '#74b8e8', trim: '#74b8e8', ink: '#1b1d22', x: 26, y: 106, w: 33, h: 35, r: -4 },
  ],

  /* 16, 17 — Mbappé, Bonmatí */
  [
    photo('p18run', 44, 32, 74, 58, -1.5, { caption: 'Sixty metres, nobody near him', sub: 'Kazan, 30 June 2018', title: 'Sixty metres', note: 'The run against Argentina that won a penalty. He scored twice later on.' }),
    card('c_mbappe', 'MBAPPÉ', 10, 25, 90, 3, { line: 'FRANCE', color: '#1a2c63', alt: '#e8c25a', bg: '#dfe6f5', note: 'At 19, the second teenager to score in a World Cup final. The first is on page two.' }),
    ticket('FRA', 'CRO', '4–2', 'WORLD CUP FINAL 2018', 'LUZHNIKI, MOSCOW', 71, 74, -3, { tint: '#d6e2f4', color: '#c91d2b', title: 'France 4–2 Croatia', note: 'Six goals, the most in a final since 1966.' }),
    badge(19, 'YEARS OLD', 72, 107, 34, 6, { color: '#1a2c63', bottom: 'CHAMPION', title: 'Nineteen', note: 'His age when he lifted the cup.' }),
  ],
  [
    { type: 'gingham', a: '#3f7fd0', mix: '#d8232f', x: 92, y: 122, w: 58, h: 36, r: -4, size: 3.2, layer: 'under' },
    photo('p23team', 45, 32, 74, 58, 1.5, { focus: 0.05, caption: 'Campeonas', sub: 'Sydney, 20 August 2023', title: 'Campeonas', note: 'Spain’s first Women’s World Cup.' }),
    ticket('ESP', 'ENG', '1–0', "WOMEN'S WORLD CUP FINAL 2023", 'STADIUM AUSTRALIA, SYDNEY', 32, 75, -2, { tint: '#f6e3b4', title: 'Spain 1–0 England', note: 'Olga Carmona, the captain, scored after 29 minutes.' }),
    card('c_bonmati', 'BONMATÍ', 6, 78, 84, 4, { line: 'SPAIN', color: '#c91d2b', alt: '#f4c430', bg: '#fbe9c4', note: 'Aitana Bonmatí won the Golden Ball for best player.' }),
    { type: 'heart', x: 25, y: 107, w: 26, h: 26, r: -10 },
    { type: 'burst', label: 'GOL!', x: 51, y: 107, w: 28, h: 27, r: 6, color: '#f5cf1f', ink: '#c91d2b' },
  ],

  /* 18, 19 — 2026 */
  [
    photo('p26strike', 28, 38, 46, 60, -2, { title: 'Ferran Torres, 106 minutes', note: 'The only goal of the final, in the second half of extra time.' }),
    card('c_yamal', 'YAMAL', 19, 77, 32, 4, { line: 'SPAIN', color: '#c91d2b', alt: '#f4c430', bg: '#fbe9c4', note: 'Lamine Yamal, a world champion at 19.' }),
    card('c_rodri', 'RODRI', 16, 27, 96, 3, { line: 'SPAIN', color: '#1c2c5c', alt: '#f4c430', bg: '#fbe9c4', note: 'Rodri, in the middle of everything.' }),
    { type: 'pennant', flag: 'ESP', x: 63, y: 80, w: 26, h: 36, r: -5 },
    { type: 'render', model: 'ball', x: 82, y: 107, w: 28, h: 28, r: 0, title: 'The match ball', note: 'Drag to spin it.' },
  ],
  [
    photo('p26team', 48, 35, 82, 64, 1, { focus: 0.05, caption: 'Spain again, champions 2026', sub: 'New Jersey, 19 July 2026', title: 'Spain again', note: 'Sixteen years after their first.' }),
    ticket('ESP', 'ARG', '1–0', 'WORLD CUP FINAL 2026', 'NEW JERSEY · AFTER EXTRA TIME', 31, 79, -3, { tint: '#f6e3b4', title: 'Spain 1–0 Argentina', note: 'Decided in the 106th minute.' }),
    badge(2, 'WORLD CHAMPION', 82, 91, 32, 6, { color: '#9c1626', bottom: '2010 AND 2026', title: 'Two stars', note: 'Spain won in 2010 and 2026.' }),
    trophy(55, 109, 27, 4),
    { type: 'shirt', n: 7, color: '#c91d2b', trim: '#f4c430', x: 22, y: 111, w: 26, h: 28, r: -5 },
  ],

  /* 20, 21 — the reader's own pages */
  [],
  [],

  /* 22 — colophon */
  [
    { type: 'sheetText', title: 'FULL TIME', x: 50, y: 56, w: 80, h: 90, r: -1.5, body: [
      'Every photograph here is staged. The players are digital clay figures, posed and lit in a small studio that ships with the project. No press photo, crest or sponsor was used.',
      'Kits and faces are toy versions, so treat them as a tribute rather than a record. Scores, dates and places are real.',
      'The matches belong to the players. The glue stains are ours.',
    ], note: 'EVERYFOUR is an independent project with no link to any player, club or federation.' },
    { type: 'tape', label: 'THE END', color: '#d8232f', ink: '#fff', x: 50, y: 12, w: 40, h: 11, r: 2 },
    { type: 'boot', x: 30, y: 116, w: 36, h: 23, r: -5 },
    { type: 'render', model: 'ball', x: 70, y: 115, w: 24, h: 25, r: 0, title: 'The match ball', note: 'Drag to spin it.' },
  ],
];

export const LEAVES = (SIDES.length - 1) / 2; // paper leaves, the cover is separate
export const LAST_SPREAD = LEAVES + 1;

SIDES.forEach((items, side) => items?.forEach((item, i) => { item.id = `${side}-${i}`; }));
