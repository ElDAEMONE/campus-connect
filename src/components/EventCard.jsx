import { ArrowUpRight, Clock3, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge';
import EventCover from './EventCover';
import { formatDate, formatTime, getOccupancy } from '../utils/format';

const categoryTone = {
  Technology: 'indigo',
  Career: 'emerald',
  Workshop: 'amber',
  Academic: 'blue',
  Wellbeing: 'cyan',
  Culture: 'violet',
  Sports: 'orange',
};

export default function EventCard({ event }) {
  const occupancy = getOccupancy(event);
  return (
    <article className="event-card">
      <EventCover event={event} />
      <div className="event-card__content">
        <div className="event-card__badges">
          <Badge tone={categoryTone[event.category] || 'neutral'}>{event.category}</Badge>
          <Badge tone={event.status === 'Published' ? 'success' : 'neutral'} dot>
            {event.status}
          </Badge>
        </div>
        <div>
          <p className="event-card__date">{formatDate(event.date)}</p>
          <h3>{event.title}</h3>
        </div>
        <div className="event-card__meta">
          <span><Clock3 size={15} /> {formatTime(event.startTime)}</span>
          <span><MapPin size={15} /> {event.venue}</span>
          <span><Users size={15} /> {event.registrations} registered</span>
        </div>
        <div className="event-card__capacity" aria-label={`${occupancy}% of capacity filled`}>
          <div className="event-card__capacity-label">
            <span>Capacity</span>
            <strong>{occupancy}%</strong>
          </div>
          <div className="progress"><span style={{ width: `${occupancy}%` }} /></div>
        </div>
        <Link className="text-link" to={`/events/${event.id}`}>
          View event <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
