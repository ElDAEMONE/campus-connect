import { Sparkles } from 'lucide-react';

export default function Logo({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`} aria-label="CampusConnect home">
      <span className="brand__mark" aria-hidden="true">
        <Sparkles size={20} strokeWidth={2.3} />
      </span>
      {!compact && (
        <span className="brand__text">
          Campus<span>Connect</span>
        </span>
      )}
    </div>
  );
}
