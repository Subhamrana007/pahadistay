# PahadiStay

A responsive frontend prototype for discovering locally hosted homestays and experiences across Uttarakhand. The demo includes property search and filtering, detail pages, a local-only booking flow, demo authentication, trip management, contact, and a host dashboard.

## Features

- Browse 10 sample homestays across Uttarakhand destinations.
- Search and filter by destination, guest capacity, nightly price, property type, and rating.
- View property details, amenities, guest reviews, a location panel, and photo gallery.
- Create demo bookings with validation, price calculation, booking references, and cancellation.
- Register and log in with demo accounts stored in browser localStorage.
- Add, edit, and remove custom demo properties and update booking statuses in the host dashboard.
- Responsive layouts, mobile navigation, accessible labels, and inline feedback.

All data stays in the current browser. No real reservations, authentication service, emails, or payments are processed.

## Technology

- React and TypeScript
- Vite
- Tailwind CSS and custom responsive styles
- React Router
- Lucide React

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel

Import the repository into Vercel and use the Vite defaults:

- Build command: `npm run build`
- Output directory: `dist`

The included `vercel.json` rewrites app routes to the SPA entry point so React Router routes load on refresh. No deployment has been made from this project.
