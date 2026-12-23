import { useEffect, useRef, useState } from 'react';
import { ROUND, newRound } from '../data/quiz.js';
import { Link } from '../lib/router.jsx';
import { PageHead } from '../ui/Layout.jsx';
import { PosterRiddle } from '../ui/Marks.jsx';

const KEY = 'everyfour:quiz:best';
const best = () => { try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; } };
const words = (n) => (n === ROUND ? 'A perfect round. Take the captain’s armband.' : n >= 8 ? 'You clearly watch the group stage too.' : n >= 5 ? 'Solid. One more read of the seventies would help.' : 'Everyone starts in 1930. Have another go.');

export default function Quiz() {
  const [round, setRound] = useState(newRound), [i, setI] = useState(0), [picks, setPicks] = useState([]), [top, setTop] = useState(best), head = useRef(), next = useRef(), done = i >= ROUND, q = round[i], pick = picks[i];
  const score = picks.filter((p, k) => p === round[k].right).length;
  useEffect(() => { if (i) head.current?.focus({ preventScroll: true }); }, [i]);
  useEffect(() => { if (pick) next.current?.focus({ preventScroll: true }); }, [pick]);
  useEffect(() => { if (done && score > top) { setTop(score); try { localStorage.setItem(KEY, String(score)); } catch { /* private mode */ } } }, [done, score, top]);
  const again = () => { setRound(newRound()); setPicks([]); setI(0); };
  return (
    <>
      <PageHead title="Quiz">Ten questions about ninety-six years. {top > 0 && `Your best so far is ${top} out of ${ROUND}.`}</PageHead>
      <div className="wrap section quiz">
        <ol className="tally" aria-label="Progress">{round.map((x, k) => <li key={k} data-state={picks[k] ? (picks[k] === x.right ? 'right' : 'wrong') : k === i ? 'now' : undefined}><span className="sr">Question {k + 1}{picks[k] ? (picks[k] === x.right ? ', right' : ', wrong') : ''}</span></li>)}</ol>
        {done ? (
          <div className="result"><h2 tabIndex={-1} ref={head}>{score} out of {ROUND}</h2><p>{words(score)}</p><button type="button" className="btn" onClick={again}>Play again</button>
            {score < ROUND && <><h3>Worth another look</h3><ul>{round.map((x, k) => picks[k] !== x.right && <li key={k}><Link to={`tournaments/${x.year}`}>{x.year}</Link> {x.right}. {x.why}</li>)}</ul></>}</div>
        ) : (
          <div className={q.poster ? 'question with-poster' : 'question'}>
            {q.poster && <PosterRiddle year={q.poster} />}
            <div><h2 tabIndex={-1} ref={head}>{q.q}</h2>
              <div className="options">{q.options.map((o) => <button type="button" key={o} disabled={!!pick} data-state={pick && (o === q.right ? 'right' : o === pick ? 'wrong' : 'other')} onClick={() => setPicks([...picks, o])}>{o}{pick && o === q.right && <span>Right answer</span>}{pick === o && o !== q.right && <span>Your answer</span>}</button>)}</div>
              <div className="why" role="status">{pick && <p><b>{pick === q.right ? 'Right.' : 'Not this time.'}</b> {q.why} <Link to={`tournaments/${q.year}`}>Read about {q.year}</Link></p>}</div>
              {pick && <button type="button" ref={next} className="btn" onClick={() => setI(i + 1)}>{i === ROUND - 1 ? 'See your score' : 'Next question'}</button>}</div>
          </div>
        )}
      </div>
    </>
  );
}
