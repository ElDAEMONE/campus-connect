# CampusConnect Event Management Portal

A screenshot-ready frontend prototype based on the October 2026 internship diary specification.

## Implemented features

- Responsive application shell with desktop sidebar and mobile navigation
- Dashboard statistics, upcoming events, capacity progress, and chart-style widgets
- Event catalogue with search, category/status filters, badges, loading and empty states
- Event details with route parameters, not-found handling, capacity information, and registration modal
- Create and edit event forms with field validation and image preview/type/size checks
- Redux Toolkit state for events, filters, selected records, request status, errors, profile, and registrations
- Async mock service layer for loading, creating, updating, and registering attendees
- Monthly calendar view with compact overflow indicators
- Registrations table with search and CSV export
- Editable profile page
- Accessible labels, keyboard-friendly controls, focus states, ARIA attributes, and responsive layouts
- Route-level lazy loading and memoized filtering

## Data model

This is a frontend prototype. It uses an asynchronous mock service and persists data in browser `localStorage`, so created events, edits, registrations, and profile changes survive page refreshes on the same browser. Use **Reset demo data** in the profile page to restore the initial records.

## Run the source project

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

The production output is written to `build/`.

## Open the supplied build

The separate build archive is ready for screenshots. Unzip it, then run the included launcher:

- Windows: double-click `START_WINDOWS.bat`
- macOS/Linux: run `./start-mac-linux.sh`
- Any platform: run `node serve.js`

Then open `http://localhost:4173`. The included static server supports single-page application routes.

## Useful screenshot routes

- `/` — Dashboard
- `/events` — Event catalogue
- `/events/cc-tech-2026` — Event details and registration
- `/events/new` — Create event
- `/calendar` — Monthly calendar
- `/registrations` — Registration management
- `/profile` — Profile and demo reset

## Tooling note

The application architecture and feature set follow the React/Vite-oriented October diary. The supplied verified bundle was built with the compatible Create React App toolchain available in the isolated build environment; the React, Redux Toolkit, Router, component, service, and styling code is framework-tooling independent.
