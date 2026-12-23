import { ChevronLeft, ChevronRight, CirclePlus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { fetchEvents, selectEvents, selectEventsStatus } from '../features/events/eventsSlice';

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const pad = (value) => String(value).padStart(2, '0');
const dateKey = (year, month, day) => `${year}-${pad(month + 1)}-${pad(day)}`;

function createCalendarDays(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const mondayIndex = (firstDay.getDay() + 6) % 7;
  const previousLast = new Date(year, month, 0).getDate();
  const cells = [];

  for (let i = mondayIndex - 1; i >= 0; i -= 1) {
    const day = previousLast - i;
    const previousMonth = month === 0 ? 11 : month - 1;
    const previousYear = month === 0 ? year - 1 : year;
    cells.push({ day, current: false, key: dateKey(previousYear, previousMonth, day) });
  }

  for (let day = 1; day <= lastDay.getDate(); day += 1) {
    cells.push({ day, current: true, key: dateKey(year, month, day) });
  }

  let nextDay = 1;
  while (cells.length < 42) {
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    cells.push({ day: nextDay, current: false, key: dateKey(nextYear, nextMonth, nextDay) });
    nextDay += 1;
  }
  return cells;
}

export default function CalendarPage() {
  const dispatch = useDispatch();
  const events = useSelector(selectEvents);
  const status = useSelector(selectEventsStatus);
  const [month, setMonth] = useState(new Date(2026, 9, 1));

  useEffect(() => {
    if (status === 'idle') dispatch(fetchEvents());
  }, [dispatch, status]);

  const cells = useMemo(() => createCalendarDays(month), [month]);
  const byDate = useMemo(
    () => events.reduce((acc, event) => ({ ...acc, [event.date]: [...(acc[event.date] || []), event] }), {}),
    [events],
  );
  const monthLabel = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(month);

  const moveMonth = (delta) => setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));

  return (
    <div className="page">
      <PageHeader
        eyebrow="Monthly schedule"
        title="Event calendar"
        description="Review the campus programme by date and open any event directly from the calendar."
        actions={<Link className="button button--primary" to="/events/new"><CirclePlus size={18} /> Create event</Link>}
      />

      <section className="calendar-panel">
        <header className="calendar-toolbar">
          <div>
            <button className="icon-button" type="button" onClick={() => moveMonth(-1)} aria-label="Previous month"><ChevronLeft size={20} /></button>
            <button className="icon-button" type="button" onClick={() => moveMonth(1)} aria-label="Next month"><ChevronRight size={20} /></button>
          </div>
          <h2>{monthLabel}</h2>
          <button className="button button--secondary" type="button" onClick={() => setMonth(new Date(2026, 9, 1))}>October 2026</button>
        </header>

        <div className="calendar-grid calendar-grid--head">
          {weekdays.map((day) => <div key={day}>{day}</div>)}
        </div>
        <div className="calendar-grid calendar-grid--body">
          {cells.map((cell) => {
            const dayEvents = byDate[cell.key] || [];
            return (
              <div className={`calendar-cell ${cell.current ? '' : 'calendar-cell--muted'}`} key={cell.key}>
                <span className="calendar-cell__day">{cell.day}</span>
                <div className="calendar-cell__events">
                  {dayEvents.slice(0, 2).map((event) => (
                    <Link className={`calendar-event calendar-event--${event.theme}`} to={`/events/${event.id}`} key={event.id} title={event.title}>
                      <span /> {event.title}
                    </Link>
                  ))}
                  {dayEvents.length > 2 && <button type="button" className="calendar-more">+{dayEvents.length - 2} more</button>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="calendar-legend">
        <span><i className="legend-dot" style={{ background: '#635bff' }} /> Technology</span>
        <span><i className="legend-dot" style={{ background: '#18a673' }} /> Career</span>
        <span><i className="legend-dot" style={{ background: '#f59e0b' }} /> Workshop</span>
        <span><i className="legend-dot" style={{ background: '#8b5cf6' }} /> Culture</span>
      </div>
    </div>
  );
}
