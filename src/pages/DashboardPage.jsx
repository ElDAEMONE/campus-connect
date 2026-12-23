import {
  ArrowRight,
  CalendarCheck2,
  CalendarDays,
  CirclePlus,
  TicketCheck,
  TrendingUp,
  UsersRound,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import { fetchEvents, selectEvents, selectEventsError, selectEventsStatus } from '../features/events/eventsSlice';
import { formatCompact, formatDate, getOccupancy } from '../utils/format';

const categoryColors = {
  Technology: '#635bff',
  Career: '#18a673',
  Workshop: '#f59e0b',
  Academic: '#3b82f6',
  Wellbeing: '#06b6d4',
  Culture: '#8b5cf6',
  Sports: '#f97316',
};

function RegistrationChart({ events }) {
  const values = events.slice(0, 8).map((event) => event.registrations);
  const max = Math.max(...values, 1);
  const width = 620;
  const height = 210;
  const padding = 22;
  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
    const y = height - padding - (value / max) * (height - padding * 2);
    return [x, y];
  });
  const path = points.map(([x, y], index) => `${index ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const area = `${path} L ${points.at(-1)?.[0] || padding} ${height - padding} L ${points[0]?.[0] || padding} ${height - padding} Z`;

  return (
    <div className="chart-wrap" aria-label="Registrations trend chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Registration counts across upcoming events">
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#635bff" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#635bff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((step) => (
          <line
            key={step}
            x1={padding}
            x2={width - padding}
            y1={height - padding - step * (height - padding * 2)}
            y2={height - padding - step * (height - padding * 2)}
            stroke="#e8eaf2"
            strokeDasharray="4 7"
          />
        ))}
        <path d={area} fill="url(#areaGradient)" />
        <path d={path} fill="none" stroke="#635bff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {points.map(([x, y], index) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="6" fill="#fff" stroke="#635bff" strokeWidth="3" />
            <title>{events[index]?.title}: {values[index]} registrations</title>
          </g>
        ))}
      </svg>
      <div className="chart-labels">
        {events.slice(0, 8).map((event) => <span key={event.id}>{formatDate(event.date, { day: '2-digit', month: 'short', year: undefined })}</span>)}
      </div>
    </div>
  );
}

function CategoryBreakdown({ events }) {
  const counts = Object.entries(
    events.reduce((acc, event) => ({ ...acc, [event.category]: (acc[event.category] || 0) + 1 }), {}),
  ).sort((a, b) => b[1] - a[1]);
  const total = events.length || 1;
  let offset = 0;
  const gradient = counts
    .map(([category, count]) => {
      const start = (offset / total) * 100;
      offset += count;
      const end = (offset / total) * 100;
      return `${categoryColors[category] || '#94a3b8'} ${start}% ${end}%`;
    })
    .join(', ');

  return (
    <div className="category-breakdown">
      <div className="donut" style={{ background: `conic-gradient(${gradient})` }}>
        <div><strong>{events.length}</strong><span>events</span></div>
      </div>
      <div className="category-breakdown__legend">
        {counts.slice(0, 5).map(([category, count]) => (
          <div key={category}>
            <span className="legend-dot" style={{ backgroundColor: categoryColors[category] || '#94a3b8' }} />
            <span>{category}</span>
            <strong>{count}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const dispatch = useDispatch();
  const events = useSelector(selectEvents);
  const status = useSelector(selectEventsStatus);
  const error = useSelector(selectEventsError);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchEvents());
  }, [dispatch, status]);

  const published = events.filter((event) => event.status === 'Published');
  const totalRegistrations = events.reduce((sum, event) => sum + event.registrations, 0);
  const totalCapacity = events.reduce((sum, event) => sum + event.capacity, 0);
  const averageOccupancy = events.length
    ? Math.round(events.reduce((sum, event) => sum + getOccupancy(event), 0) / events.length)
    : 0;
  const upcoming = useMemo(() => [...published].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5), [published]);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Overview"
        title="Good morning, Ravindu"
        description="Here is what is happening across campus events this month."
        actions={
          <Link className="button button--primary" to="/events/new">
            <CirclePlus size={18} /> Create event
          </Link>
        }
      />

      {error && <div className="alert alert--error">{error}</div>}

      <section className="stats-grid" aria-label="Event statistics">
        <StatCard label="Published events" value={status === 'loading' ? '—' : published.length} change="+12%" detail="this month" icon={CalendarCheck2} tone="indigo" />
        <StatCard label="Total registrations" value={status === 'loading' ? '—' : formatCompact(totalRegistrations)} change="+18%" detail="from last month" icon={TicketCheck} tone="emerald" />
        <StatCard label="Audience capacity" value={status === 'loading' ? '—' : formatCompact(totalCapacity)} change={`${averageOccupancy}%`} detail="average occupancy" icon={UsersRound} tone="amber" />
        <StatCard label="Upcoming this week" value={status === 'loading' ? '—' : upcoming.length} change="2 new" detail="since Monday" icon={TrendingUp} tone="rose" />
      </section>

      <section className="dashboard-grid">
        <article className="panel panel--wide">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">Engagement</p>
              <h2>Registration trend</h2>
            </div>
            <Badge tone="indigo">October 2026</Badge>
          </div>
          {status !== 'succeeded' ? <div className="skeleton skeleton--chart" /> : <RegistrationChart events={upcoming.concat(events).slice(0, 8)} />}
        </article>

        <article className="panel">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">Portfolio</p>
              <h2>Event categories</h2>
            </div>
          </div>
          {status !== 'succeeded' ? <div className="skeleton skeleton--chart" /> : <CategoryBreakdown events={events} />}
        </article>
      </section>

      <section className="panel upcoming-panel">
        <div className="panel__header">
          <div>
            <p className="panel__eyebrow">Schedule</p>
            <h2>Upcoming events</h2>
          </div>
          <Link className="text-link" to="/events">View all events <ArrowRight size={16} /></Link>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr><th>Event</th><th>Date</th><th>Venue</th><th>Registrations</th><th>Status</th></tr>
            </thead>
            <tbody>
              {upcoming.map((event) => (
                <tr key={event.id}>
                  <td>
                    <Link className="event-cell" to={`/events/${event.id}`}>
                      <span className={`event-cell__icon event-cell__icon--${event.theme}`}><CalendarDays size={17} /></span>
                      <div><strong>{event.title}</strong><small>{event.category}</small></div>
                    </Link>
                  </td>
                  <td>{formatDate(event.date)}</td>
                  <td>{event.venue}</td>
                  <td><strong>{event.registrations}</strong> / {event.capacity}</td>
                  <td><Badge tone="success" dot>{event.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
