# Dispatch: delivery and order management (sample project)

A sample business app for a fictional company, by Ahmed Hussien (Cairo). All data is fictional demo data. No real company or client is involved.

Orders with status board (New, Assigned, Out for delivery, Delivered, Failed, Returned), line items, delivery fee, cash on delivery (COD) versus prepaid, drivers with vehicle, zone and availability, and COD tracking: the amount each driver collected per order, and a record of cash handed to the office. Reports: orders by month and status, COD collected by driver, cash handed over by driver (CSV export). Printable delivery slip. WhatsApp button on orders and drivers (opens WhatsApp with a prefilled "on its way" message, nothing auto-sent). Roles: admin, dispatcher, accountant, viewer. English and Arabic (RTL), light and dark, mobile first.
**Known gaps:** there is no driver login or driver-only phone view yet (dispatchers update statuses; row-level "driver sees only own orders" is not implemented), no map or live GPS, no automatic assignment, no customer tracking page, and the COD balance per driver is the difference between two report totals rather than a single running ledger.

- `web/`: React 18 + Vite + TypeScript + Tailwind, English and Arabic (RTL), light and dark. Deployed on GitHub Pages.
- `api/`: Hono on Cloudflare Workers with Neon Postgres. A generic schema-driven API: tables, validation, roles, computed fields and hooks come from `web/schema.ts` and `web/app.config.ts`.

Each browser gets its own private demo workspace, seeded on first visit. "Reset sample data" (admin) re-seeds it. Demo logins are shown on the sign-in page (password `demo1234`).

Live: https://ahmed-hussien-samples.github.io/dispatch-delivery-sample/

Run: `cd web && npm i && VITE_API_URL=<api url> npm run dev`. API secrets: DATABASE_URL, ADMIN_KEY, SESSION_SECRET. Demo-only password hashing, not for real accounts.

## Image credits
Login photo: "Moscow, Yandex.Go courier, Sept 2025 01.jpg" by Retired electrician, CC0, https://commons.wikimedia.org/wiki/File:Moscow,_Yandex.Go_courier,_Sept_2025_01.jpg (cropped).
