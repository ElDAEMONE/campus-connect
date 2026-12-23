import { Download, Search, TicketCheck, UsersRound } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import { TableSkeleton } from '../components/Skeleton';
import { fetchEvents, selectEvents, selectEventsStatus } from '../features/events/eventsSlice';

export default function RegistrationsPage() {
  const dispatch = useDispatch();
  const events = useSelector(selectEvents);
  const status = useSelector(selectEventsStatus);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (status === 'idle') dispatch(fetchEvents());
  }, [dispatch, status]);

  const rows = useMemo(
    () => events.flatMap((event) => (event.attendees || []).map((attendee) => ({ ...attendee, eventId: event.id, eventTitle: event.title, category: event.category })))
      .sort((a, b) => b.registeredAt.localeCompare(a.registeredAt)),
    [events],
  );
  const visibleRows = rows.filter((row) => `${row.name} ${row.email} ${row.eventTitle}`.toLowerCase().includes(search.toLowerCase()));
  const totalTickets = rows.reduce((sum, row) => sum + row.quantity, 0);

  const downloadCsv = () => {
    const header = ['Name', 'Email', 'Phone', 'Tickets', 'Event', 'Registered at'];
    const body = rows.map((row) => [row.name, row.email, row.phone, row.quantity, row.eventTitle, row.registeredAt]);
    const csv = [header, ...body].map((line) => line.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'campusconnect-registrations.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Attendee management"
        title="Registrations"
        description="Review recent attendee registrations captured by the CampusConnect frontend prototype."
        actions={<button className="button button--secondary" type="button" onClick={downloadCsv} disabled={!rows.length}><Download size={18} /> Export CSV</button>}
      />

      <section className="registration-summary">
        <article><span><UsersRound size={20} /></span><div><strong>{rows.length}</strong><p>registration records</p></div></article>
        <article><span><TicketCheck size={20} /></span><div><strong>{totalTickets}</strong><p>tickets in recent records</p></div></article>
      </section>

      <section className="panel">
        <div className="table-toolbar">
          <div><h2>Recent registrations</h2><p>New registrations completed through event detail pages.</p></div>
          <div className="search-field search-field--compact"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search registrations" aria-label="Search registrations" /></div>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead><tr><th>Attendee</th><th>Event</th><th>Tickets</th><th>Registered</th><th>Contact</th></tr></thead>
            <tbody>
              {status === 'loading' && <TableSkeleton />}
              {status !== 'loading' && visibleRows.map((row) => (
                <tr key={row.id}>
                  <td><div className="person-cell"><span className="avatar avatar--small">{row.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><div><strong>{row.name}</strong><small>{row.email}</small></div></div></td>
                  <td><Link className="table-link" to={`/events/${row.eventId}`}>{row.eventTitle}</Link><br /><Badge tone="neutral">{row.category}</Badge></td>
                  <td><strong>{row.quantity}</strong></td>
                  <td>{new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(row.registeredAt))}</td>
                  <td>{row.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {status !== 'loading' && !visibleRows.length && <EmptyState title="No registrations found" description="Register an attendee from an event detail page or change the search text." />}
      </section>
    </div>
  );
}
