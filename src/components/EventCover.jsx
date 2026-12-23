import { CalendarDays, Image as ImageIcon } from 'lucide-react';

export default function EventCover({ event, compact = false }) {
  if (event.imageData) {
    return (
      <div className={`event-cover event-cover--image ${compact ? 'event-cover--compact' : ''}`}>
        <img src={event.imageData} alt="" />
      </div>
    );
  }

  return (
    <div className={`event-cover event-cover--${event.theme || 'indigo'} ${compact ? 'event-cover--compact' : ''}`}>
      <span className="event-cover__orb event-cover__orb--one" />
      <span className="event-cover__orb event-cover__orb--two" />
      <div className="event-cover__content">
        <span className="event-cover__icon" aria-hidden="true">
          {event.category === 'Workshop' ? <ImageIcon size={22} /> : <CalendarDays size={22} />}
        </span>
        <span>{event.category}</span>
      </div>
    </div>
  );
}
