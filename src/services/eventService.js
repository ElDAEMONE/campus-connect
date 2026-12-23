const STORAGE_KEY = 'campusconnect.events.v1';
const PROFILE_KEY = 'campusconnect.profile.v1';

const seedEvents = [
  {
    id: 'innovation-summit-2026',
    title: 'Campus Innovation Summit 2026',
    category: 'Technology',
    status: 'Published',
    date: '2026-10-08',
    startTime: '09:00',
    endTime: '16:30',
    venue: 'Main Auditorium',
    capacity: 420,
    registrations: 318,
    organizer: 'Faculty of Computing',
    description:
      'A full-day showcase of student innovations, startup ideas, research demonstrations, and industry talks focused on technology that improves campus life.',
    theme: 'indigo',
    featured: true,
    attendees: [],
  },
  {
    id: 'career-fair-2026',
    title: 'Graduate Career Fair',
    category: 'Career',
    status: 'Published',
    date: '2026-10-13',
    startTime: '10:00',
    endTime: '15:00',
    venue: 'Engineering Atrium',
    capacity: 600,
    registrations: 471,
    organizer: 'Career Guidance Unit',
    description:
      'Meet recruiters, explore internship and graduate opportunities, review your CV, and take part in short employer information sessions.',
    theme: 'emerald',
    featured: true,
    attendees: [],
  },
  {
    id: 'robotics-workshop',
    title: 'Robotics Build Lab',
    category: 'Workshop',
    status: 'Published',
    date: '2026-10-16',
    startTime: '13:00',
    endTime: '17:00',
    venue: 'Innovation Lab 02',
    capacity: 80,
    registrations: 64,
    organizer: 'Robotics Society',
    description:
      'A hands-on introductory session covering microcontrollers, sensors, motor control, and rapid prototyping for a small autonomous robot.',
    theme: 'amber',
    featured: false,
    attendees: [],
  },
  {
    id: 'interfaculty-debate',
    title: 'Interfaculty Debate Championship',
    category: 'Academic',
    status: 'Published',
    date: '2026-10-20',
    startTime: '17:30',
    endTime: '20:00',
    venue: 'Student Centre Hall',
    capacity: 260,
    registrations: 179,
    organizer: 'English Literary Association',
    description:
      'Teams from across the university compete in a formal debate championship followed by an audience Q&A and award ceremony.',
    theme: 'rose',
    featured: false,
    attendees: [],
  },
  {
    id: 'mental-wellbeing-week',
    title: 'Mental Wellbeing Week',
    category: 'Wellbeing',
    status: 'Published',
    date: '2026-10-22',
    startTime: '09:30',
    endTime: '14:30',
    venue: 'Green Courtyard',
    capacity: 350,
    registrations: 205,
    organizer: 'Student Support Services',
    description:
      'A campus-wide programme with guided activities, peer support booths, mindfulness sessions, and access to professional wellbeing resources.',
    theme: 'cyan',
    featured: true,
    attendees: [],
  },
  {
    id: 'cultural-night',
    title: 'Campus Cultural Night',
    category: 'Culture',
    status: 'Published',
    date: '2026-10-24',
    startTime: '18:00',
    endTime: '22:00',
    venue: 'Open Air Theatre',
    capacity: 900,
    registrations: 742,
    organizer: 'Student Council',
    description:
      'An evening of music, dance, food, and performances celebrating the cultural diversity of the university community.',
    theme: 'violet',
    featured: true,
    attendees: [],
  },
  {
    id: 'research-poster-day',
    title: 'Undergraduate Research Poster Day',
    category: 'Academic',
    status: 'Published',
    date: '2026-10-27',
    startTime: '10:00',
    endTime: '16:00',
    venue: 'Library Exhibition Floor',
    capacity: 300,
    registrations: 226,
    organizer: 'Research Office',
    description:
      'Students present research posters, receive feedback from academic panels, and connect with peers working on related topics.',
    theme: 'blue',
    featured: false,
    attendees: [],
  },
  {
    id: 'sports-fiesta',
    title: 'Campus Sports Fiesta',
    category: 'Sports',
    status: 'Published',
    date: '2026-10-29',
    startTime: '08:00',
    endTime: '18:00',
    venue: 'University Sports Ground',
    capacity: 1000,
    registrations: 684,
    organizer: 'Sports Council',
    description:
      'A full-day sports programme featuring athletics, team games, recreational activities, and an interfaculty points competition.',
    theme: 'orange',
    featured: false,
    attendees: [],
  },
  {
    id: 'ui-design-clinic',
    title: 'UI Design Clinic',
    category: 'Workshop',
    status: 'Draft',
    date: '2026-11-03',
    startTime: '14:00',
    endTime: '17:00',
    venue: 'Design Studio 01',
    capacity: 55,
    registrations: 0,
    organizer: 'Design Community',
    description:
      'A practical critique session where students improve the hierarchy, accessibility, responsiveness, and usability of their interface designs.',
    theme: 'pink',
    featured: false,
    attendees: [],
  },
  {
    id: 'alumni-leadership-talk',
    title: 'Alumni Leadership Talk',
    category: 'Career',
    status: 'Published',
    date: '2026-11-07',
    startTime: '16:00',
    endTime: '18:00',
    venue: 'Business School Theatre',
    capacity: 220,
    registrations: 83,
    organizer: 'Alumni Relations Office',
    description:
      'A panel discussion with alumni leaders sharing lessons on career progression, communication, decision-making, and professional resilience.',
    theme: 'slate',
    featured: false,
    attendees: [],
  },
];

seedEvents[0].attendees = [
  { id: 'r-1001', name: 'Ayesha Perera', email: 'ayesha.p@campus.edu', phone: '+94 77 215 4431', quantity: 2, registeredAt: '2026-10-02T08:20:00.000Z' },
  { id: 'r-1002', name: 'Nimal Fernando', email: 'nimal.f@campus.edu', phone: '+94 71 455 9021', quantity: 1, registeredAt: '2026-10-03T10:45:00.000Z' },
];
seedEvents[1].attendees = [
  { id: 'r-1003', name: 'Shenali Wickramasinghe', email: 'shenali.w@campus.edu', phone: '+94 76 802 1134', quantity: 1, registeredAt: '2026-10-05T06:35:00.000Z' },
  { id: 'r-1004', name: 'Kevin Silva', email: 'kevin.s@campus.edu', phone: '+94 77 660 1920', quantity: 3, registeredAt: '2026-10-06T12:10:00.000Z' },
];
seedEvents[4].attendees = [
  { id: 'r-1005', name: 'Tharushi Jayawardena', email: 'tharushi.j@campus.edu', phone: '+94 70 344 8150', quantity: 1, registeredAt: '2026-10-09T09:15:00.000Z' },
];
seedEvents[5].attendees = [
  { id: 'r-1006', name: 'Rizwan Ahamed', email: 'rizwan.a@campus.edu', phone: '+94 75 505 3188', quantity: 2, registeredAt: '2026-10-10T14:40:00.000Z' },
];

const defaultProfile = {
  name: 'Ravindu Dolawatta',
  role: 'Event Administrator',
  email: 'ravindu@campusconnect.edu',
  phone: '+94 77 123 4567',
  department: 'Student Experience Office',
  bio: 'Coordinates digital event operations, attendee experiences, and campus programme communications.',
};

const clone = (value) => JSON.parse(JSON.stringify(value));

const createId = () =>
  window.crypto?.randomUUID?.() ||
  `reg-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
const delay = (ms = 420) => new Promise((resolve) => setTimeout(resolve, ms));

function readEvents() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedEvents));
    return clone(seedEvents);
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedEvents));
    return clone(seedEvents);
  }
}

function writeEvents(events) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

export async function listEvents() {
  await delay();
  return readEvents().sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
}

export async function getEventById(id) {
  await delay(260);
  const event = readEvents().find((item) => item.id === id);
  if (!event) {
    const error = new Error('The requested event could not be found.');
    error.status = 404;
    throw error;
  }
  return event;
}

export async function createEvent(payload) {
  await delay(520);
  const events = readEvents();
  const idBase = payload.title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'event';
  const existingIds = new Set(events.map((event) => event.id));
  let id = idBase;
  let counter = 2;
  while (existingIds.has(id)) {
    id = `${idBase}-${counter}`;
    counter += 1;
  }

  const event = {
    id,
    title: payload.title.trim(),
    category: payload.category,
    status: payload.status || 'Draft',
    date: payload.date,
    startTime: payload.startTime,
    endTime: payload.endTime,
    venue: payload.venue.trim(),
    capacity: Number(payload.capacity),
    registrations: 0,
    organizer: payload.organizer.trim(),
    description: payload.description.trim(),
    theme: payload.theme || 'indigo',
    featured: Boolean(payload.featured),
    imageData: payload.imageData || '',
    attendees: [],
  };

  events.push(event);
  writeEvents(events);
  return event;
}

export async function updateEvent({ id, changes }) {
  await delay(500);
  const events = readEvents();
  const index = events.findIndex((event) => event.id === id);
  if (index < 0) {
    const error = new Error('The event no longer exists.');
    error.status = 404;
    throw error;
  }

  events[index] = {
    ...events[index],
    ...changes,
    capacity: Number(changes.capacity ?? events[index].capacity),
  };
  writeEvents(events);
  return events[index];
}

export async function registerAttendee({ id, attendee }) {
  await delay(520);
  const events = readEvents();
  const index = events.findIndex((event) => event.id === id);
  if (index < 0) {
    throw new Error('The event could not be found.');
  }

  const event = events[index];
  const quantity = Number(attendee.quantity);
  const remaining = event.capacity - event.registrations;
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error('Ticket quantity must be at least one.');
  }
  if (quantity > remaining) {
    throw new Error(`Only ${remaining} places remain for this event.`);
  }

  const registration = {
    id: createId(),
    name: attendee.name.trim(),
    email: attendee.email.trim(),
    phone: attendee.phone.trim(),
    quantity,
    registeredAt: new Date().toISOString(),
  };

  event.attendees = [...(event.attendees || []), registration];
  event.registrations += quantity;
  events[index] = event;
  writeEvents(events);

  return { event, registration };
}

export async function resetDemoEvents() {
  await delay(300);
  writeEvents(clone(seedEvents));
  return clone(seedEvents);
}

export async function getProfile() {
  await delay(180);
  const stored = localStorage.getItem(PROFILE_KEY);
  return stored ? JSON.parse(stored) : clone(defaultProfile);
}

export async function updateProfile(profile) {
  await delay(360);
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  return profile;
}
