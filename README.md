# Pellucid Pool Care — Compass Digital concept

A premium, conversion-focused landing page for a **fictional** swimming-pool cleaning and maintenance company serving homes, villas, hotels, resorts, apartment complexes and commercial properties. Creative direction: *The Blue Standard*.

Live: https://compass-poolcare.vercel.app

## Stack
Plain `index.html`, `style.css` and `script.js`, plus `assets/`. GSAP + ScrollTrigger and Lenis load from jsDelivr. No build step. Visitors who prefer reduced motion get a static page with everything visible.

## Service requests
The six-step request form (service → pool → property → preferred date → contact → review) validates each step, shows a review summary, and then hands the request off. Every "Request…" button on the page preselects the matching service and/or property type.

Delivery is set in the `CONFIG` object at the top of `script.js`:

1. **`bookingEndpoint`**: an optional real API or webhook (POST, JSON). Success is shown only after a 2xx response.
2. **WhatsApp** (default): opens `wa.me` with the full request pre-filled. Set `whatsappNumber` (digits only, international format, e.g. `94771234567`). Left empty it runs in demo mode, where WhatsApp asks the visitor to choose a chat.
3. **Email fallback**: opens the visitor's email app with the request pre-filled to `email`. The default is a non-deliverable `.example` placeholder (`emailIsPlaceholder: true`).

Nothing is sent automatically. The result screen says the request is *ready* and is only delivered when the visitor presses send. No prices, availability, slots or confirmed bookings are shown.

`phoneDisplay`, `serviceArea` and `social` fill the footer. Empty values show a dashed "to be added" placeholder.

## Before going live for a real business
Fill in `CONFIG`, replace the illustrative before/after photos with real, permitted ones, and review the FAQ answers against the company's actual policies.

Credits: [CREDITS.md](CREDITS.md) · Asset list: [ASSETS.md](ASSETS.md) · Project history: [PROJECT-HANDOVER.md](PROJECT-HANDOVER.md)
