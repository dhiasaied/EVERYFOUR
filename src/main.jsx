import { createRoot } from 'react-dom/client';
import '@fontsource/anton/latin-400.css';
import '@fontsource-variable/archivo/index.css';
import './styles/site.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);

if (import.meta.env.DEV) {
  // A handle on the album's store and motion values, for debugging in the console.
  Promise.all([import('./lib/store.js'), import('./lib/motion.js')]).then(([store, motion]) => { window.__album = { ...store, ...motion }; });
}
