# Umuko Lodge — Independent Website Concept

A premium hospitality website concept built with Next.js, React, TypeScript and Tailwind CSS.

> **Independent, unofficial portfolio concept.** This is not affiliated with, endorsed by, or operated by Umuko Lodge. All room names, experiences, copy and dashboard metrics are illustrative. Placeholder Unsplash photography is not photography of the property.

## Routes
- `/` — cinematic concept homepage
- `/rooms` — illustrative accommodation concepts
- `/dining` — dining editorial concept
- `/experiences` — experience themes
- `/gallery` — temporary stock-image gallery
- `/contact` — client-side enquiry interaction demo (does not send or store data)
- `/admin` — static dashboard concept using mock data only; no login, database or operational capability

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Quality checks
```bash
npm run lint
npm run typecheck
npm run build
```

## Stack
- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Responsive CSS with reduced-motion support

## Preview deployment
The recommended hosting path is Vercel:
1. Connect the GitHub repository `NPrince25/Prince` to Vercel.
2. Set the project root directory to `projects/umuko-lodge-concept`.
3. Use the Next.js framework preset.
4. Deploy the feature branch as a preview first; do not use production until the owner approves the site and assets.

The current concept has no required environment variables because no external database, booking, email or authentication service is connected. Add secrets only through the hosting provider's environment-variable settings, never commit them to Git.

## Before any real launch
1. Obtain written authorization from the business owner and confirm the correct brand identity.
2. Replace all stock imagery with original or commercially licensed assets.
3. Verify the property's real location, room types, amenities, services, prices and contact details.
4. Connect booking, enquiry delivery, authentication, database and analytics only after the owner approves the data flows, providers and privacy requirements.
5. Set production metadata, domain, legal notices and accessibility/performance checks.

No live booking, payment, email, analytics, authentication, customer database or personal-data collection is implemented in this concept.
