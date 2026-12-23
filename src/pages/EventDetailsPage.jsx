import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Edit3,
  Mail,
  MapPin,
  Phone,
  TicketCheck,
  UserRound,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '../components/Badge';
import EventCover from '../components/EventCover';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import {
  clearRegistrationState,
  fetchEventById,
  registerAttendee,
  selectEventById,
  selectEventDetailError,
  selectEventDetailStatus,
  selectRegistrationError,
  selectRegistrationStatus,
  setSelectedEvent,
} from '../features/events/eventsSlice';
import { formatLongDate, formatTime, getOccupancy, getRemainingPlaces } from '../utils/format';

const initialRegistration = { name: '', email: '', phone: '', quantity: 1 };

export default function EventDetailsPage() {
  const { eventId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const event = useSelector((state) => selectEventById(state, eventId));
  const detailStatus = useSelector(selectEventDetailStatus);
  const detailError = useSelector(selectEventDetailError);
  const registrationStatus = useSelector(selectRegistrationStatus);
  const registrationError = useSelector(selectRegistrationError);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [form, setForm] = useState(initialRegistration);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    dispatch(setSelectedEvent(eventId));
    if (!event) dispatch(fetchEventById(eventId));
  }, [dispatch, event, eventId]);

  const closeRegistration = useCallback(() => {
    if (registrationStatus === 'loading') return;
    setRegistrationOpen(false);
    setForm(initialRegistration);
    setErrors({});
    dispatch(clearRegistrationState());
  }, [dispatch, registrationStatus]);

  const remaining = event ? getRemainingPlaces(event) : 0;
  const occupancy = event ? getOccupancy(event) : 0;

  const eventFacts = useMemo(() => event ? [
    { icon: CalendarDays, label: 'Date', value: formatLongDate(event.date) },
    { icon: Clock3, label: 'Time', value: `${formatTime(event.startTime)} – ${formatTime(event.endTime)}` },
    { icon: MapPin, label: 'Venue', value: event.venue },
    { icon: UserRound, label: 'Organizer', value: event.organizer },
  ] : [], [event]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    const quantity = Number(form.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) next.quantity = 'Choose at least one ticket.';
    if (quantity > remaining) next.quantity = `Only ${remaining} places remain.`;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleRegistration = async (submitEvent) => {
    submitEvent.preventDefault();
    if (!validate()) return;
    const action = await dispatch(registerAttendee({ id: event.id, attendee: form }));
    if (registerAttendee.fulfilled.match(action)) {
      setToast({ title: 'Registration confirmed', message: `${form.quantity} place${Number(form.quantity) > 1 ? 's' : ''} reserved for ${event.title}.`, tone: 'success' });
      closeRegistration();
    }
  };

  if (!event && (detailStatus === 'loading' || detailStatus === 'idle')) {
    return (
      <div className="page">
        <div className="detail-skeleton">
          <div className="skeleton skeleton--hero" />
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--line" />
          <div className="skeleton skeleton--chart" />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="page">
        <button className="back-link" type="button" onClick={() => navigate('/events')}><ArrowLeft size={17} /> Back to events</button>
        <div className="empty-state">
          <h1>Event not found</h1>
          <p>{detailError || 'This event may have been removed or the link may be incorrect.'}</p>
          <Link className="button button--primary" to="/events">Browse events</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <div className="details-toolbar">
        <button className="back-link" type="button" onClick={() => navigate('/events')}><ArrowLeft size={17} /> Back to events</button>
        <Link className="button button--secondary" to={`/events/${event.id}/edit`}><Edit3 size={17} /> Edit event</Link>
      </div>

      <section className="event-detail-hero">
        <EventCover event={event} />
        <div className="event-detail-hero__content">
          <div className="event-detail-hero__badges">
            <Badge tone="indigo">{event.category}</Badge>
            <Badge tone={event.status === 'Published' ? 'success' : 'neutral'} dot>{event.status}</Badge>
          </div>
          <h1>{event.title}</h1>
          <p>{event.description}</p>
          <div className="event-detail-hero__actions">
            <button
              className="button button--primary"
              type="button"
              disabled={event.status !== 'Published' || remaining < 1}
              onClick={() => setRegistrationOpen(true)}
            >
              <TicketCheck size={18} /> Register attendees
            </button>
            <span>{remaining} places remaining</span>
          </div>
        </div>
      </section>

      <section className="event-detail-grid">
        <article className="panel event-detail-main">
          <div className="panel__header"><div><p className="panel__eyebrow">Event information</p><h2>Details</h2></div></div>
          <div className="fact-grid">
            {eventFacts.map(({ icon: Icon, label, value }) => (
              <div className="fact" key={label}><span><Icon size={20} /></span><div><small>{label}</small><strong>{value}</strong></div></div>
            ))}
          </div>
          <div className="description-section">
            <h3>About this event</h3>
            <p>{event.description}</p>
            <p>Attendees can arrive 20 minutes before the scheduled start time. Event staff will be available at the venue entrance for registration support and accessibility assistance.</p>
          </div>
        </article>

        <aside className="panel event-capacity-card">
          <div className="panel__header"><div><p className="panel__eyebrow">Attendance</p><h2>Registration capacity</h2></div></div>
          <div className="capacity-ring" style={{ '--occupancy': `${occupancy * 3.6}deg` }}>
            <div><strong>{occupancy}%</strong><span>filled</span></div>
          </div>
          <div className="capacity-stats">
            <div><strong>{event.registrations}</strong><span>registered</span></div>
            <div><strong>{event.capacity}</strong><span>capacity</span></div>
            <div><strong>{remaining}</strong><span>remaining</span></div>
          </div>
          <div className="progress progress--large"><span style={{ width: `${occupancy}%` }} /></div>
          <button className="button button--primary button--block" type="button" disabled={remaining < 1 || event.status !== 'Published'} onClick={() => setRegistrationOpen(true)}>
            Register now
          </button>
        </aside>
      </section>

      <Modal
        open={registrationOpen}
        onClose={closeRegistration}
        title="Register attendees"
        description={`${event.title} · ${remaining} places available`}
        actions={
          <>
            <button className="button button--secondary" type="button" onClick={closeRegistration} disabled={registrationStatus === 'loading'}>Cancel</button>
            <button className="button button--primary" form="registration-form" type="submit" disabled={registrationStatus === 'loading'}>
              {registrationStatus === 'loading' ? 'Confirming…' : 'Confirm registration'}
            </button>
          </>
        }
      >
        <form id="registration-form" className="form-stack" onSubmit={handleRegistration} noValidate>
          {registrationError && <div className="alert alert--error">{registrationError}</div>}
          <label className="field"><span>Full name</span><div className="input-with-icon"><UserRound size={17} /><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Attendee name" /></div>{errors.name && <small className="field-error">{errors.name}</small>}</label>
          <div className="form-grid form-grid--two">
            <label className="field"><span>Email address</span><div className="input-with-icon"><Mail size={17} /><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" /></div>{errors.email && <small className="field-error">{errors.email}</small>}</label>
            <label className="field"><span>Phone number</span><div className="input-with-icon"><Phone size={17} /><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+94 77 123 4567" /></div>{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
          </div>
          <label className="field"><span>Ticket quantity</span><input type="number" min="1" max={remaining} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />{errors.quantity && <small className="field-error">{errors.quantity}</small>}</label>
          <div className="confirmation-note"><CheckCircle2 size={20} /><p>The registration is stored locally for this frontend prototype and will appear on the Registrations page.</p></div>
        </form>
      </Modal>
    </div>
  );
}
