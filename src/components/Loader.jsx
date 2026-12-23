import { useStore } from '../lib/store.js';

export default function Loader() {
  const ready = useStore((s) => s.ready), progress = useStore((s) => s.progress);
  return (
    <div className="loader" data-done={ready} role="status" aria-hidden={ready}>
      <div className="pitch" style={{ '--p': progress }}><b /><i /></div>
      <p>{progress < 1 ? 'Gluing in the photographs' : 'Mowing the cover'}<b>{Math.round(progress * 100)}%</b></p>
    </div>
  );
}
