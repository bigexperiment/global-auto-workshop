# Global Auto Workshop

A workshop management web app & installable PWA for **Global Auto Engineering Works Pvt Ltd** — covering **Service records (work orders)**, **Customers & vehicle history**, **Party ledger (parts suppliers)**, **Bikram Sambat (Nepali) dates**, **PDF statements/invoices**, **Web Push alerts**, and **automated nightly Excel backups**.

---

## Live Deployment & Infrastructure

| Component | Where it lives | Details |
| --- | --- | --- |
| **Live Web App & API** | `https://app.globalauto.workers.dev` | Cloudflare Worker (`name: "app"`) serving static assets + `/api/workshop` |
| **Database** | Cloudflare D1 (`global-auto-workshop-db`) | SQLite database in **APAC** region (`df81b905-cde9-41bf-9d66-8f9e77f3d246`), 500 MB free tier, 7-day Time Travel recovery |
| **Nightly Backup Cron** | Cloudflare Cron Trigger (`15 18 * * *`) | Runs daily at **12:00 AM Nepal time** (`UTC+5:45`) inside the `app` Worker |
| **Source & Auto-Deploy** | GitHub (`bigexperiment/global-auto-workshop`, branch `main`) | Connected to Cloudflare Workers Builds (root: `cloudflare`, build: `npm run build`, deploy: `npx wrangler deploy`) |

---

## Database Tables (`cloudflare/schema.sql`)

All data lives in Cloudflare D1 (`global-auto-workshop-db`):

1. **`workshop_state`** (single row, `id = 1`)
   - `data` (JSON): `{ rows, customers, parties, audit, archive }`
     - `rows`: service work orders (JCN, customer, phone, vehicle, work performed, amounts, payments, odometer, BS/AD date)
     - `customers`: customer profiles (name, primary phone, extra phones/vehicles)
     - `parties`: parts suppliers (name, contact phone, optional PAN number, and debit/credit ledger `entries`)
     - `audit` / `archive`: internal change history and soft-archived deleted records
   - `revision`: optimistic concurrency token checked atomically (`WHERE id = 1 AND revision = ?`) on every `PUT` so concurrent staff edits never overwrite each other.
2. **`backups`** (single row, `id = 1`)
   - Stores the latest nightly `.xlsx` Excel workbook (base64), `filename`, `created_at`, `row_count`, `customer_count`, and `size_bytes`.
   - Uses `INSERT OR REPLACE` on `id = 1` so **each fresh backup automatically replaces the previous one**, keeping storage tiny (~5–30 KB).
3. **`push_devices`**
   - Stores subscribed browser/PWA Web Push endpoints (`endpoint_hash`, `subscription`, `updated_at`). Expired subscriptions (`404`/`410`) are pruned automatically.
4. **`activity_log`**
   - Stores sign-in and access events (`id`, `created_at`, `payload`).

---

## How Daily Excel Backups Work

- **Schedule**: Cloudflare Cron Trigger `15 18 * * *` runs `scheduled()` in `cloudflare/src/worker.mjs` every night at **12:00 AM Nepal time**.
- **Format**: Generates a compressed 2-sheet **`.xlsx`** workbook (`global-auto-backup-YYYY-MM-DD.xlsx`) via `cloudflare/src/ledger-xlsx.mjs` (`fflate`):
  - **Sheet 1 — `Customer Ledger`**: All customer work orders, payments, BS & AD dates, running balances, customer subtotals, and workshop grand total.
  - **Sheet 2 — `Party Ledger`**: All suppliers, contact numbers, PAN numbers, BS & AD dates, particulars, Debit (Dr), Credit (Cr), running balances, supplier subtotals, and total payable.
- **Download**: Available directly in the sidebar and mobile `☰ Menu` (`Backed up X hrs ago · Download`).

---

## Key Features & Workflows

- **Staff Sign-In & 180-Day Sessions**:
  - Staff select their name from the dropdown (`Prakash`, `Mohan`, `Sandip`, `Ganesh`, or `Other Staff`) — usage counts are stored in browser `localStorage` so the most-used staff member appears at the top.
  - Signed HMAC-SHA256 sessions last **180 days (6 months)** when *Remember this device* is checked.
  - The sign-in page includes a scannable QR code (`vercel/public/icons/app-qr.svg`) so other staff can open the live app on their phones.
- **Service Records & Payments**:
  - Full Bikram Sambat date picker and reporting period filters.
  - Payments are fully editable (amount, method, received by, BS date & time, notes) via the pen icon (`✎`), require confirmation before saving, display top-layer success toasts, and sort **newest first**.
  - Branded invoice preview & PDF export with static Fonepay QR.
- **Party Ledger (Parts Suppliers)**:
  - Dedicated **Party ledger** tab for tracking suppliers (name, contact phone, optional PAN), bills (Debit), payments (Credit), and auto-calculated running balances & totals.
  - Searchable by supplier name, phone, or PAN.
  - Plain responsive layout (frozen `Balance` and `⋮` row menu on desktop; stacked cards on mobile) with a **Supplier statement** preview drawer (**Download PDF** + **Copy statement**).
- **Deletion Protection**:
  - Deleting any customer, any supplier (party), or any individual Party Ledger row requires re-entering the workshop password, verified on the server.
- **Short Push Notifications & Deep Links**:
  - Sends concise alerts for new work orders, recorded payments, supplier bills, and supplier payments (no redundant timestamps or repeated staff names).
  - Tapping a notification opens that exact work order or supplier directly in the app.
- **Mobile & PWA**:
  - Collapsible `☰ Menu`, collapsible `Filter dates`, pull-to-refresh on phone/PWA, and a manual `↻ Refresh` button next to **Sign out**.

---

## Project File Map

| Path | Purpose |
| --- | --- |
| `register.html` | Main UI, business logic, Service records, Customers, Party ledger, PDF generators |
| `premium.css` | Base dashboard, forms, and layout styles |
| `theme.css` | Clean white Garage theme, frozen sidebar, black vehicle plates, responsive mobile layout, toasts |
| `nepali-calendar.js` & `nepali-months.json` | Bikram Sambat ↔ AD conversion and date picker |
| `pwa-worker.template.js` | Service worker shell caching, short push notifications, and click-to-open deep links |
| `build-cloudflare.mjs` | Bundles frontend assets + security `_headers` into `cloudflare/public/` |
| `build-vercel.mjs` | Bundles frontend assets into `vercel/public/` (also used by local `dev-server.mjs`) |
| `cloudflare/src/worker.mjs` | Cloudflare Worker API (auth, D1 CRUD, Web Push, daily backup endpoints & Cron) |
| `cloudflare/src/ledger-xlsx.mjs` | 2-sheet `.xlsx` Excel backup generator (`Customer Ledger` + `Party Ledger`) |
| `cloudflare/schema.sql` | Cloudflare D1 SQLite table definitions |
| `cloudflare/wrangler.jsonc` | Worker, D1 binding, static assets, and Cron Trigger configuration |
| `vercel/public/cloud.js` | API client, minimal QR sign-in screen, staff dropdown, manual refresh |
| `vercel/public/pwa.js` | PWA install prompt, push registration, collapsible mobile menu, pull-to-refresh, backup link |
| `dev-server.mjs` | Local Node dev server (`http://localhost:5173`, password `workshop`) with sample data in `.local-data.json` |

---

## Secrets & Environment Variables (Cloudflare)

Configured via `wrangler secret` (never committed to Git):
- `WORKSHOP_PASSWORD` — shared staff login & deletion confirmation password
- `SESSION_SECRET` — random 256-bit HMAC signing key for staff sessions
- `WORKSHOP_PUSH_PRIVATE_KEY` — EC P-256 VAPID private key for Web Push notifications
- `WORKSHOP_ORIGIN` — `https://app.globalauto.workers.dev/` (VAPID subject)

---

## Local Development & Deployment

```bash
# Build frontend and run locally (http://localhost:5173, password: workshop)
node build-vercel.mjs && node dev-server.mjs

# Build & deploy manually to Cloudflare
node build-cloudflare.mjs
cd cloudflare && npx wrangler deploy
```

Pushing to `main` on GitHub automatically triggers a Cloudflare Workers build and deployment.
