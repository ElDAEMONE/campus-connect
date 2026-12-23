import { lazy, Suspense } from 'react';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import AppShell from './layouts/AppShell';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const EventDetailsPage = lazy(() => import('./pages/EventDetailsPage'));
const EventFormPage = lazy(() => import('./pages/EventFormPage'));
const CalendarPage = lazy(() => import('./pages/CalendarPage'));
const RegistrationsPage = lazy(() => import('./pages/RegistrationsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="route-loader" role="status" aria-live="polite">
      <span />
      <p>Loading CampusConnect…</p>
    </div>
  );
}

export default function App() {
  const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter;
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="events/new" element={<EventFormPage />} />
            <Route path="events/:eventId" element={<EventDetailsPage />} />
            <Route path="events/:eventId/edit" element={<EventFormPage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="registrations" element={<RegistrationsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
