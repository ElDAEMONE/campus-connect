import { ArrowLeft, CalendarDays, CheckCircle2, ImagePlus, Save, UploadCloud } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import EventCover from '../components/EventCover';
import PageHeader from '../components/PageHeader';
import Toast from '../components/Toast';
import {
  clearMutationState,
  createEvent,
  fetchEventById,
  selectEventById,
  selectMutationError,
  selectMutationStatus,
  updateEvent,
} from '../features/events/eventsSlice';

const blankEvent = {
  title: '',
  category: 'Technology',
  status: 'Published',
  date: '2026-10-31',
  startTime: '09:00',
  endTime: '11:00',
  venue: '',
  capacity: 100,
  organizer: '',
  description: '',
  theme: 'indigo',
  featured: false,
  imageData: '',
};

const categories = ['Technology', 'Career', 'Workshop', 'Academic', 'Wellbeing', 'Culture', 'Sports'];
const themes = ['indigo', 'emerald', 'amber', 'rose', 'cyan', 'violet', 'blue', 'orange', 'pink', 'slate'];

function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Event title is required.';
  if (!values.venue.trim()) errors.venue = 'Venue is required.';
  if (!values.organizer.trim()) errors.organizer = 'Organizer is required.';
  if (!values.date) errors.date = 'Event date is required.';
  if (!values.startTime) errors.startTime = 'Start time is required.';
  if (!values.endTime) errors.endTime = 'End time is required.';
  if (values.startTime && values.endTime && values.endTime <= values.startTime) errors.endTime = 'End time must be after the start time.';
  if (!Number.isInteger(Number(values.capacity)) || Number(values.capacity) < 1) errors.capacity = 'Capacity must be a whole number greater than zero.';
  if (values.description.trim().length < 40) errors.description = 'Add at least 40 characters so attendees understand the event.';
  if (values.description.length > 700) errors.description = 'Keep the description below 700 characters.';
  return errors;
}

export default function EventFormPage() {
  const { eventId } = useParams();
  const editing = Boolean(eventId);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const existingEvent = useSelector((state) => selectEventById(state, eventId));
  const mutationStatus = useSelector(selectMutationStatus);
  const mutationError = useSelector(selectMutationError);
  const [values, setValues] = useState(blankEvent);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [loadedId, setLoadedId] = useState(null);

  useEffect(() => {
    dispatch(clearMutationState());
  }, [dispatch]);

  useEffect(() => {
    if (!editing) return;
    if (!existingEvent) {
      dispatch(fetchEventById(eventId));
      return;
    }
    if (loadedId !== existingEvent.id) {
      const { registrations, attendees, id, ...editable } = existingEvent;
      setValues({ ...blankEvent, ...editable });
      setLoadedId(existingEvent.id);
    }
  }, [dispatch, editing, eventId, existingEvent, loadedId]);

  const previewEvent = useMemo(() => ({ ...values, id: eventId || 'preview' }), [eventId, values]);

  const updateField = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const handleFile = (file) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setErrors((current) => ({ ...current, imageData: 'Choose a JPG, PNG, or WebP image.' }));
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setErrors((current) => ({ ...current, imageData: 'Use an image smaller than 1.5 MB.' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => updateField('imageData', String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (submitEvent) => {
    submitEvent.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length) {
      setToast({ title: 'Check the form', message: 'Correct the highlighted fields before saving.', tone: 'error' });
      return;
    }

    const payload = {
      ...values,
      title: values.title.trim(),
      venue: values.venue.trim(),
      organizer: values.organizer.trim(),
      description: values.description.trim(),
      capacity: Number(values.capacity),
    };

    const action = editing
      ? await dispatch(updateEvent({ id: eventId, changes: payload }))
      : await dispatch(createEvent(payload));

    const fulfilled = editing ? updateEvent.fulfilled.match(action) : createEvent.fulfilled.match(action);
    if (fulfilled) {
      setToast({ title: editing ? 'Event updated' : 'Event created', message: 'Your changes have been saved to the local demo data.', tone: 'success' });
      window.setTimeout(() => navigate(`/events/${action.payload.id}`), 500);
    }
  };

  return (
    <div className="page">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <button className="back-link" type="button" onClick={() => navigate(editing ? `/events/${eventId}` : '/events')}>
        <ArrowLeft size={17} /> {editing ? 'Back to event' : 'Back to events'}
      </button>
      <PageHeader
        eyebrow={editing ? 'Update event' : 'New event'}
        title={editing ? 'Edit event' : 'Create a campus event'}
        description="Add clear details, schedule information, capacity, and a visual theme for attendees."
      />

      <form className="event-form-layout" onSubmit={handleSubmit} noValidate>
        <div className="event-form-main">
          {mutationError && <div className="alert alert--error">{mutationError}</div>}

          <section className="form-section">
            <div className="form-section__header"><span>01</span><div><h2>Basic information</h2><p>Give the event a clear identity and publishing status.</p></div></div>
            <div className="form-stack">
              <label className="field field--wide"><span>Event title <b>*</b></span><input value={values.title} onChange={(e) => updateField('title', e.target.value)} placeholder="e.g. Campus Innovation Summit 2026" maxLength="90" />{errors.title && <small className="field-error">{errors.title}</small>}<small className="field-hint">{values.title.length}/90 characters</small></label>
              <div className="form-grid form-grid--two">
                <label className="field"><span>Category</span><select value={values.category} onChange={(e) => updateField('category', e.target.value)}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
                <label className="field"><span>Status</span><select value={values.status} onChange={(e) => updateField('status', e.target.value)}><option>Published</option><option>Draft</option></select></label>
              </div>
              <label className="field"><span>Description <b>*</b></span><textarea rows="6" value={values.description} onChange={(e) => updateField('description', e.target.value)} placeholder="Explain what attendees can expect, who should attend, and any important requirements." />{errors.description && <small className="field-error">{errors.description}</small>}<small className="field-hint">{values.description.length}/700 characters</small></label>
            </div>
          </section>

          <section className="form-section">
            <div className="form-section__header"><span>02</span><div><h2>Schedule and venue</h2><p>Set the date, time, location, and responsible organizer.</p></div></div>
            <div className="form-grid form-grid--two">
              <label className="field"><span>Event date <b>*</b></span><div className="input-with-icon"><CalendarDays size={17} /><input type="date" value={values.date} onChange={(e) => updateField('date', e.target.value)} /></div>{errors.date && <small className="field-error">{errors.date}</small>}</label>
              <label className="field"><span>Venue <b>*</b></span><input value={values.venue} onChange={(e) => updateField('venue', e.target.value)} placeholder="e.g. Main Auditorium" />{errors.venue && <small className="field-error">{errors.venue}</small>}</label>
              <label className="field"><span>Start time <b>*</b></span><input type="time" value={values.startTime} onChange={(e) => updateField('startTime', e.target.value)} />{errors.startTime && <small className="field-error">{errors.startTime}</small>}</label>
              <label className="field"><span>End time <b>*</b></span><input type="time" value={values.endTime} onChange={(e) => updateField('endTime', e.target.value)} />{errors.endTime && <small className="field-error">{errors.endTime}</small>}</label>
              <label className="field"><span>Organizer <b>*</b></span><input value={values.organizer} onChange={(e) => updateField('organizer', e.target.value)} placeholder="e.g. Faculty of Computing" />{errors.organizer && <small className="field-error">{errors.organizer}</small>}</label>
              <label className="field"><span>Attendee capacity <b>*</b></span><input type="number" min="1" step="1" value={values.capacity} onChange={(e) => updateField('capacity', e.target.value)} />{errors.capacity && <small className="field-error">{errors.capacity}</small>}</label>
            </div>
          </section>

          <section className="form-section">
            <div className="form-section__header"><span>03</span><div><h2>Visual presentation</h2><p>Choose a theme or upload an optional cover image.</p></div></div>
            <div className="theme-picker" role="radiogroup" aria-label="Event color theme">
              {themes.map((theme) => <button key={theme} type="button" className={`theme-swatch theme-swatch--${theme} ${values.theme === theme ? 'is-selected' : ''}`} onClick={() => updateField('theme', theme)} aria-label={`${theme} theme`} aria-pressed={values.theme === theme}><span /></button>)}
            </div>
            <label className="upload-zone">
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => handleFile(e.target.files?.[0])} />
              <span className="upload-zone__icon"><UploadCloud size={24} /></span>
              <strong>Upload a cover image</strong>
              <p>JPG, PNG, or WebP up to 1.5 MB. A theme cover is used when no image is selected.</p>
            </label>
            {errors.imageData && <small className="field-error">{errors.imageData}</small>}
            {values.imageData && <button className="text-button" type="button" onClick={() => updateField('imageData', '')}>Remove uploaded image</button>}
            <label className="checkbox-field"><input type="checkbox" checked={values.featured} onChange={(e) => updateField('featured', e.target.checked)} /><span><strong>Feature this event</strong><small>Featured events receive greater visibility on the dashboard.</small></span></label>
          </section>
        </div>

        <aside className="event-form-aside">
          <div className="preview-card">
            <div className="preview-card__header"><ImagePlus size={18} /><strong>Live preview</strong></div>
            <EventCover event={previewEvent} />
            <div className="preview-card__body"><span className="badge badge--indigo">{values.category}</span><h3>{values.title || 'Your event title'}</h3><p>{values.description || 'A short event description will appear here.'}</p><div><strong>{values.date || 'Choose a date'}</strong><span>{values.venue || 'Add a venue'}</span></div></div>
          </div>
          <div className="save-card">
            <CheckCircle2 size={22} />
            <div><strong>Ready to save?</strong><p>Validation runs before the event is stored in this frontend prototype.</p></div>
            <button className="button button--primary button--block" type="submit" disabled={mutationStatus === 'loading'}><Save size={18} /> {mutationStatus === 'loading' ? 'Saving…' : editing ? 'Save changes' : 'Create event'}</button>
          </div>
        </aside>
      </form>
    </div>
  );
}
