import {
  BarChart3,
  Bell,
  CalendarDays,
  ChevronDown,
  LayoutDashboard,
  Menu,
  PlusCircle,
  TicketCheck,
  UserRound,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import Logo from '../components/Logo';

const navigation = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/events', label: 'Events', icon: CalendarDays },
  { to: '/events/new', label: 'Create event', icon: PlusCircle },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/registrations', label: 'Registrations', icon: TicketCheck },
  { to: '/profile', label: 'Profile', icon: UserRound },
];

function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      <div className={`sidebar-overlay ${mobileOpen ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <div className="sidebar__brand-row">
          <Logo />
          <button className="icon-button sidebar__close" type="button" onClick={onClose} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>
        <div className="workspace-card">
          <span className="workspace-card__icon"><BarChart3 size={18} /></span>
          <div>
            <small>Workspace</small>
            <strong>Campus Events</strong>
          </div>
          <ChevronDown size={16} />
        </div>
        <nav className="sidebar__nav" aria-label="Main navigation">
          <p className="sidebar__section-label">Workspace</p>
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}
              onClick={onClose}
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__footer">
          <div className="sidebar__help">
            <span>Need help?</span>
            <p>Review the event management guide.</p>
            <button type="button">Open guide</button>
          </div>
          <div className="sidebar__profile">
            <span className="avatar">RD</span>
            <div>
              <strong>Ravindu</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function getSection(pathname) {
  if (pathname.startsWith('/events/new')) return 'Create event';
  if (pathname.includes('/edit')) return 'Edit event';
  if (pathname.startsWith('/events/')) return 'Event details';
  if (pathname.startsWith('/events')) return 'Events';
  if (pathname.startsWith('/calendar')) return 'Calendar';
  if (pathname.startsWith('/registrations')) return 'Registrations';
  if (pathname.startsWith('/profile')) return 'Profile';
  return 'Dashboard';
}

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="app-shell">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="app-shell__main">
        <header className="topbar">
          <div className="topbar__left">
            <button className="icon-button topbar__menu" type="button" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
              <Menu size={22} />
            </button>
            <div>
              <p>CampusConnect</p>
              <strong>{getSection(location.pathname)}</strong>
            </div>
          </div>
          <div className="topbar__actions">
            <button className="icon-button notification-button" type="button" aria-label="Notifications">
              <Bell size={20} />
              <span aria-hidden="true" />
            </button>
            <NavLink className="topbar__profile" to="/profile">
              <span className="avatar avatar--small">RD</span>
              <div>
                <strong>Ravindu Dolawatta</strong>
                <small>Event Administrator</small>
              </div>
              <ChevronDown size={16} />
            </NavLink>
          </div>
        </header>
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
