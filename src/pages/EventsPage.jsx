import { Grid2X2, ListFilter, Plus, RefreshCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import EventCard from '../components/EventCard';
import PageHeader from '../components/PageHeader';
import { EventCardSkeleton } from '../components/Skeleton';
import {
  fetchEvents,
  resetDemoData,
  selectEventsError,
  selectEventsStatus,
  selectFilteredEvents,
  selectFilters,
  setFilters,
} from '../features/events/eventsSlice';

const categories = ['All', 'Technology', 'Career', 'Workshop', 'Academic', 'Wellbeing', 'Culture', 'Sports'];

export default function EventsPage() {
  const dispatch = useDispatch();
  const events = useSelector(selectFilteredEvents);
  const filters = useSelector(selectFilters);
  const status = useSelector(selectEventsStatus);
  const error = useSelector(selectEventsError);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchEvents());
  }, [dispatch, status]);

  const summary = useMemo(() => {
    const published = events.filter((event) => event.status === 'Published').length;
    const draft = events.filter((event) => event.status === 'Draft').length;
    return `${events.length} results · ${published} published · ${draft} draft`;
  }, [events]);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Event management"
        title="Events"
        description="Create, review, and manage every campus event from one workspace."
        actions={
          <Link className="button button--primary" to="/events/new">
            <Plus size={18} /> Create event
          </Link>
        }
      />

      <section className="filter-panel" aria-label="Event filters">
        <div className="search-field">
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search events"
            placeholder="Search by event, venue, or organizer"
            value={filters.search}
            onChange={(event) => dispatch(setFilters({ search: event.target.value }))}
          />
        </div>
        <div className="select-field">
          <ListFilter size={18} aria-hidden="true" />
          <select
            aria-label="Filter by category"
            value={filters.category}
            onChange={(event) => dispatch(setFilters({ category: event.target.value }))}
          >
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>
        <div className="select-field">
          <SlidersHorizontal size={18} aria-hidden="true" />
          <select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(event) => dispatch(setFilters({ status: event.target.value }))}
          >
            <option>All</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
        </div>
        <button className="button button--secondary" type="button" onClick={() => dispatch(resetDemoData())}>
          <RefreshCcw size={17} /> Reset demo
        </button>
      </section>

      <div className="results-toolbar">
        <div>
          <strong>{summary}</strong>
          <span>Sorted by upcoming date</span>
        </div>
        <button className="icon-button icon-button--selected" type="button" aria-label="Grid view">
          <Grid2X2 size={18} />
        </button>
      </div>

      {error && (
        <div className="alert alert--error">
          <span>{error}</span>
          <button type="button" onClick={() => dispatch(fetchEvents())}>Try again</button>
        </div>
      )}

      {status === 'loading' ? (
        <div className="event-grid">{Array.from({ length: 6 }).map((_, index) => <EventCardSkeleton key={index} />)}</div>
      ) : events.length ? (
        <div className="event-grid">{events.map((event) => <EventCard event={event} key={event.id} />)}</div>
      ) : (
        <EmptyState
          description="No campus event matches the current search and filters."
          action={<button className="button button--secondary" type="button" onClick={() => dispatch(setFilters({ search: '', category: 'All', status: 'All' }))}>Clear filters</button>}
        />
      )}
    </div>
  );
}
