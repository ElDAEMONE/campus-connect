export const formatDate = (value, options = {}) => {
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(date);
};

export const formatLongDate = (value) =>
  formatDate(value, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export const formatTime = (value) => {
  if (!value) return '';
  const [hours, minutes] = value.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(date);
};

export const formatCompact = (value) =>
  new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value);

export const getRemainingPlaces = (event) => Math.max(0, event.capacity - event.registrations);

export const getOccupancy = (event) =>
  event.capacity ? Math.min(100, Math.round((event.registrations / event.capacity) * 100)) : 0;
