import { Link } from '../lib/router.jsx';
import { PageHead } from '../ui/Layout.jsx';

export default function Missing({ title = 'Out of play', children = 'There is no page at this address.' }) {
  return <><PageHead title={title}>{children}</PageHead><div className="wrap section"><Link to="tournaments" className="btn">See all 23 tournaments</Link></div></>;
}
