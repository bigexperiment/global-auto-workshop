import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const template = await readFile(new URL('./register.html', import.meta.url), 'utf8');
const calendar = await readFile(new URL('./nepali-calendar.js', import.meta.url), 'utf8');
const months = await readFile(new URL('./nepali-months.json', import.meta.url), 'utf8');
const fonepayMatrix = await readFile(new URL('./fonepay-qr-matrix.json', import.meta.url), 'utf8');
const calendarSource = calendar.replace('__BS_MONTH_LENGTHS__', () => months);

const srcPublic = new URL('./vercel/public/', import.meta.url);
const dest = new URL('./cloudflare/public/', import.meta.url);
await mkdir(dest, { recursive: true });

// Copy static assets (cloud.js, pwa.js, manifest, icons, payment)
for (const entry of ['cloud.js', 'pwa.js', 'manifest.webmanifest', 'icons', 'payment']) {
  await cp(new URL(entry, srcPublic), new URL(entry, dest), { recursive: true });
}

// Extract the polish CSS block from build-vercel.mjs so both targets stay in sync
const buildVercelSrc = await readFile(new URL('./build-vercel.mjs', import.meta.url), 'utf8');
const polishMatch = buildVercelSrc.match(/const polish=`([\s\S]*?)`;/);
if (!polishMatch) throw new Error('Could not extract polish CSS from build-vercel.mjs');
const polish = polishMatch[1];

const main = template.match(/<script>\s*([\s\S]*?)<\/script>/);
const style = template.match(/<style>\s*([\s\S]*?)<\/style>/);
const iconPaths = ['/icons/app-180.png', '/icons/app-192.png', '/icons/app-512.png', '/icons/global-auto-logo.png'];
const paymentPaths = ['/payment/fonepay-qr.png'];
const workerTemplate = await readFile(new URL('./pwa-worker.template.js', import.meta.url), 'utf8');
const premium = await readFile(new URL('./premium.css', import.meta.url), 'utf8') + '\n' +
  await readFile(new URL('./theme.css', import.meta.url), 'utf8');

const hash = createHash('sha256').update(template).update(calendarSource).update(polish).update(premium).update(workerTemplate);
for (const path of ['/cloud.js', '/pwa.js', '/manifest.webmanifest', ...iconPaths, ...paymentPaths]) {
  hash.update(await readFile(new URL(path.slice(1), dest)));
}
const version = hash.digest('hex').slice(0, 12);
const asset = name => '/' + name + '?v=' + version;

const hosted = template
  .replace(main[0], '<script src="' + asset('register.js') + '"></script><script src="' + asset('pwa.js') + '"></script>')
  .replace(style[0], '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"><link rel="stylesheet" href="' + asset('register.css') + '"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/icons/app-180.png"><meta name="theme-color" content="#1c1917"><meta name="apple-mobile-web-app-capable" content="yes">')
  .replace('width=device-width,initial-scale=1', 'width=device-width,initial-scale=1,viewport-fit=cover')
  .replace('<!-- CLOUD_CLIENT -->', '<script src="' + asset('cloud.js') + '"></script>')
  .replace('<div class="shell">', '<div id="workshop-loader" class="workshop-loader" role="status"><div class="loader-badge"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="5"/><path d="M24 4v15m0 10v15M4 24h15m10 0h15M10 10l10 10m8 8 10 10M38 10 28 20m-8 8L10 38"/></svg></div><strong>Opening the workshop</strong></div><div class="shell" hidden>')
  .replace('__WORKBOOK_RECORDS__', '[]')
  .replace('__LOCAL_CUSTOMERS__', '[]');

const shell = ['/', ...['register.js', 'pwa.js', 'register.css', 'cloud.js'].map(asset), '/manifest.webmanifest', ...iconPaths, ...paymentPaths.map(path => asset(path.slice(1)))];

const headersFile = `/
  Cache-Control: no-cache

/sw.js
  Cache-Control: no-cache
  Service-Worker-Allowed: /

/manifest.webmanifest
  Content-Type: application/manifest+json

/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; connect-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'
`;

await Promise.all([
  writeFile(new URL('index.html', dest), hosted),
  writeFile(new URL('register.js', dest), main[1]
    .replace('/* NEPALI_CALENDAR */', () => calendarSource)
    .replace('__WORKSHOP_LOCAL_LOGO__', '')
    .replace('__FONEPAY_QR__', asset('payment/fonepay-qr.png'))
    .replace('__FONEPAY_MATRIX__', () => fonepayMatrix)),
  writeFile(new URL('register.css', dest), style[1] + polish + premium),
  writeFile(new URL('sw.js', dest), workerTemplate.replace('__VERSION__', version).replace('__SHELL__', JSON.stringify(shell))),
  writeFile(new URL('_headers', dest), headersFile)
]);

console.log('Prepared Cloudflare frontend in cloudflare/public (v=' + version + ').');
