# Umuko Lodge — Independent Website Concept

A motion-led hospitality website concept built with Next.js, React, TypeScript and Tailwind CSS.

> **Independent, unofficial portfolio concept.** This is not affiliated with, endorsed by, or operated by Umuko Lodge. Published property information is referenced for accuracy, but all photography in this concept remains placeholder stock imagery until licensed or owner-supplied assets are approved.

## Routes
- `/` — short editorial homepage with an automatically advancing visual story
- `/rooms` — published accommodation types and listed facilities
- `/dining` — editorial overview of the restaurant and bar
- `/experiences` — activities and services listed by the lodge
- `/gallery` — temporary stock-image gallery
- `/reserve` — reservation enquiry planner (front-end demo only; no booking is transmitted or stored)
- `/faq` — visitor questions based on published lodge information
- `/contact` — client-side enquiry interaction demo (does not send or store data)
- `/admin` — static dashboard concept using mock data only; no login, database or operational capability

## Property information source
- Official website: https://umukolodge.com/
- Accommodation, dining and activities: https://umukolodge.com/en/accueille.php
- Reservation and contact: https://umukolodge.com/en/contact.php
- FAQ: https://umukolodge.com/en/faq.php

Details such as rates, availability, menu, exact activity charges, seasonal offerings and booking policies must be reconfirmed with the lodge before publication.

## Run locally
```bash
npm install
npm run dev
``
Open http://localhost:3000.

## Quality checks
```bash
npm run lint
npm run typecheck
npm run build
``

## Stack
- Next.js App Router
- React and TypeScript
- Tailwind CSS 4
- Responsive CSS, semantic forms and reduced-motion support

## Homepage media and credits
- The hero includes a publicly embedded visitor video about Umuko Lodge by Kamu TV, credited in the hero. It is third-party visitor footage, not an official lodge production.
- The homepage and other page imagery still contain stock-photo placeholders; replace them with owner-authorized property photography/video before any official launch.
- Embedded YouTube video playback depends on the creator allowing embeds and the visitor's browser/network permitting autoplay. A still-image fallback remains in place.

## Preview
Vercel project root: `projects/umuko-lodge-concept`. Deploy the feature branch as a preview only. No production domain or deployment is configured.

## Before any real launch
1. Obtain written authorization from the business owner and confirm brand use.
2. Replace placeholder imagery with owner-provided or licensed photos and video.
3. Verify property information, rates, booking rules and contact details with the lodge.
4. Connect reservation delivery, database, payment, authentication and analytics only after the owner approves data flows and privacy requirements.
5. Configure production metadata, domain, legal notices and final accessibility/performance checks.

No live booking, payment, email delivery, authentication, customer database or personal-data collection is implemented.


## Latest premium redesign pass
- Homepage: scroll-linked hero depth, pointer parallax, slide storytelling, and view-timeline reveals for content cards.
- Booking: separate Stay and Dining enquiry paths; stay type cards with room/campsite photography, check-in/out, guest count; dining date/time and guest details.
- Dining: visual sample menu with bread/bites, starters, soups, mains and desserts; drinks list for wine, champagne, whisky, spirits and refreshments.
- Activities: photo-led lake and outdoor gallery; motorbike outing is shown as an enquiry-only idea, not a confirmed lodge offering.
- FAQ and Contact links moved to the footer.
- All forms remain non-functional concept previews; no booking data is sent or stored. Menu text and images are illustrative, and prices/availability are not represented as confirmed.
- A dedicated generated hero film is not yet available. Current hero embeds third-party visitor footage credited to Kamu TV. Higgsfield quote for an original 8-second 720p 16:9 hero clip is 56 credits; workspace balance is 10 credits, so no generation was submitted.
