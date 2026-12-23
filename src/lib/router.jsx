import { useSyncExternalStore } from 'react';

/* A small hash router, so the built site works from any folder on any static host. */
const read = () => (location.hash.startsWith('#/') ? decodeURI(location.hash.slice(2)).replace(/\/+$/, '') : '');
const subscribe = (fn) => { addEventListener('hashchange', fn); return () => removeEventListener('hashchange', fn); };

export const useRoute = () => useSyncExternalStore(subscribe, read, () => '');
export const href = (to) => `#/${to}`;
export const go = (to) => { clicked = true; location.hash = `/${to}`; };
export function Link({ to, children, ...rest }) { return <a href={href(to)} {...rest}>{children}</a>; }

/* Links start at the top of a page. Back and forward return to where the reader was. */
const places = new Map();
let current = read(), back = false, clicked = false;
if (typeof window !== 'undefined') {
  history.scrollRestoration = 'manual';
  addEventListener('popstate', () => { back = !clicked; clicked = false; });
  addEventListener('click', (e) => { if (e.target.closest?.('a[href^="#/"]')) { clicked = true; setTimeout(() => { clicked = false; }, 400); } }, true);
  addEventListener('scroll', () => { if (read() === current) places.set(current, scrollY); }, { passive: true });
}
export function placePage(route) { const y = back ? places.get(route) || 0 : 0; current = route; back = false; scrollTo({ top: y, behavior: 'instant' }); }
