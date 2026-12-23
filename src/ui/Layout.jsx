import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Link, useRoute } from '../lib/router.jsx';
import { reducedMotion } from '../lib/reveal.js';
import { Logo } from './Marks.jsx';

export const NAME = 'EVERYFOUR';
export const NAV = [['tournaments', 'Tournaments'], ['champions', 'Champions'], ['players', 'Players'], ['moments', 'Moments'], ['hosts', 'Hosts'], ['quiz', 'Quiz'], ['album', 'Album']];

export function Header() {
  const route = useRoute(), here = route.split('/')[0], [open, setOpen] = useState(false), button = useRef();
  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    if (!open) return undefined;
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [open]);
  return (
    <header className="site-head">
      <button type="button" className="skip" onClick={() => document.getElementById('main')?.focus()}>Skip to the page</button>
      <Link to="" className="brand" aria-label={`${NAME}, home`}><Logo />{NAME}</Link>
      <button type="button" ref={button} className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" data-open={open} aria-label="Main">
        {NAV.map(([to, label]) => <Link key={to} to={to} aria-current={here === to ? 'page' : undefined}>{label}</Link>)}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div><Link to="" className="brand"><Logo />{NAME}</Link><p>The history of the men’s FIFA World Cup, from 1930 to 2026. An independent educational project with no link to FIFA, any federation, club or player.</p></div>
        <nav aria-label="Footer">{NAV.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}<Link to="about">About and sources</Link></nav>
        <p className="made">Designed and built by Dhia Eddine Saied</p>
      </div>
    </footer>
  );
}

/** The same heading on every page: a strip of pitch with its markings, the title and one line of text. */
export function PageHead({ title, children, aside }) {
  const ref = useRef();
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.marks [data-draw]', { strokeDashoffset: 1.02, duration: 1.3, ease: 'power2.inOut', stagger: 0.12 });
      gsap.from('h1', { yPercent: 18, duration: 0.7, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, [title]);
  return (
    <div className="page-head" ref={ref}>
      <svg className="marks" viewBox="0 0 600 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <g fill="none" stroke="#fff" strokeWidth="3">
          <path data-draw="" pathLength="1" strokeDasharray="1.02" d="M420 0V300" /><circle data-draw="" pathLength="1" strokeDasharray="1.02" cx="420" cy="150" r="92" />
          <path data-draw="" pathLength="1" strokeDasharray="1.02" d="M600 40H540V260H600" /><path data-draw="" pathLength="1" strokeDasharray="1.02" d="M540 112a48 48 0 0 0 0 76" />
        </g><circle cx="420" cy="150" r="5" fill="#fff" />
      </svg>
      <div className="wrap"><div><h1>{title}</h1>{children && <p>{children}</p>}</div>{aside}</div>
    </div>
  );
}

/** Buttons that narrow a list. */
export function Filters({ label, options, value, onChange }) {
  return <div className="filters" role="group" aria-label={label}>{options.map(([id, text, n]) => <button type="button" key={id} aria-pressed={value === id} onClick={() => onChange(id)}>{text}{n != null && <span>{n}</span>}</button>)}</div>;
}
