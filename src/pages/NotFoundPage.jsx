import { Home, Map } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <span><Map size={34} /></span>
      <p>404</p>
      <h1>This page is not on the campus map</h1>
      <p>The link may be outdated or the page may have moved.</p>
      <Link className="button button--primary" to="/"><Home size={18} /> Return to dashboard</Link>
    </div>
  );
}
