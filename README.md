# Global Auto Workshop

A workshop register for service jobs, customer and vehicle history, billing, and payments. Staff use the browser or install it as a progressive web app.

## How it works

- Staff sign in with a name and workshop password. The API issues a signed session.
- Work orders and customer profiles share a register in private Vercel Blob storage. Revision checks stop a stale save from overwriting another staff member's change.
- Service and payment dates use Bikram Sambat in the UI. Payments are recorded against work orders, and customer ledger PDFs group credits by Nepal calendar day. The Fonepay QR is a static payment instruction and does not verify receipt.
- The service worker caches the application shell. Live staff data and changes require the API and private storage.
- Bulk customer deletion requires password confirmation in the app and is checked on the server.

## Project files

| Path | Purpose |
| --- | --- |
| register.html | Main interface, business rules, PDF exports |
| premium.css | Shared dashboard, forms, and sign-in theme |
| nepali-calendar.js and nepali-months.json | Calendar conversion and picker |
| build-vercel.mjs | Bundles the web interface into vercel/public |
| pwa-worker.template.js | Versioned service worker and push handling |
| vercel/api/workshop.mjs | Session, register, audit, and notifications API |
| vercel/public/cloud.js and pwa.js | API client, session UI, and PWA registration |
| vercel/public/icons and payment | App branding and payment artwork |
| vercel/vercel.json | Vercel routing and response headers |

## Build and deploy

Run `node build-vercel.mjs` from the repo root. It generates the frontend with an empty dataset. The backend dependencies are in `vercel/package.json`.

For a full deployment, build from the repository root and run `vercel --cwd vercel`. The Vercel project root for that command contains the API, package manifest, and deployment configuration. GitHub hosting stores the source. A Vercel Git integration would need its own build configuration because the build script sits above the deploy directory.

Set `WORKSHOP_PASSWORD` and `BLOB_READ_WRITE_TOKEN` in Vercel. Create or connect a private Blob store and provision `workshop-register.json` with `{"rows":[],"customers":[]}` for a **new** instance. An existing deployment must keep its existing private data. Set `WORKSHOP_PUSH_PRIVATE_KEY` if configuring push notifications and use the corresponding public key. Change branding and payment assets before using this source for a different merchant.

## Operations

The public source excludes customer data, backups, credentials, local previews, and Vercel account linkage. A healthy homepage does not establish storage health. If staff see a storage error, check Vercel runtime logs and the Blob store's status before redeploying. A suspended store must be restored through the owning Vercel account.
