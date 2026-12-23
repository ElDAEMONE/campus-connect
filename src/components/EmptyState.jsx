import { CalendarX2 } from 'lucide-react';

export default function EmptyState({ title = 'No events found', description, action }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon"><CalendarX2 size={28} /></span>
      <h2>{title}</h2>
      <p>{description || 'Try changing your search or filters.'}</p>
      {action}
    </div>
  );
}
