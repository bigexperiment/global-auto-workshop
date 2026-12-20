import { createECDH, createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { buildPushPayload } from '@block65/webcrypto-web-push';
import { buildLedgerXlsx, nepalDateStamp } from './ledger-xlsx.mjs';

const headers = { 'Cache-Control': 'private, no-store', 'Vary': 'Authorization' };
const result = (error, status) => Response.json({ error }, { status, headers });
const digest = value => createHash('sha256').update(value).digest();
const equal = (a, b) => timingSafeEqual(digest(a), digest(b));
const signature = (value, password, secret) =>
  createHmac('sha256', secret).update(password + '\0' + value).digest('base64url');

function staffSession(request, password, secret) {
  const token = request.headers.get('Authorization')?.match(/^Bearer ([\w.-]+)$/)?.[1];
  if (!token || token.length > 420) return null;
  const [expiry, id, encoded, mac, ...extra] = token.split('.');
  if (extra.length || !/^\d+$/.test(expiry) || Number(expiry) <= Date.now() || !id || !encoded || !mac) return null;
  if (!equal(mac, signature([expiry, id, encoded].join('.'), password, secret))) return null;
  return { staff: Buffer.from(encoded, 'base64url').toString('utf8'), session: id };
}

function pushEndpoint(value) {
  if (!value || typeof value.endpoint !== 'string' || value.endpoint.length > 2048) return null;
  let url;
  try { url = new URL(value.endpoint); } catch { return null; }
  const host = url.hostname;
  const trustedHost = host === 'fcm.googleapis.com' || host === 'updates.push.services.mozilla.com' ||
    host.endsWith('.push.apple.com') || host.endsWith('.notify.windows.com');
  if (url.protocol !== 'https:' || url.port || url.username || url.password || url.hash || !trustedHost) return null;
  return url.href;
}

function pushKey(value, bytes) {
  if (typeof value !== 'string' || !/^[-_A-Za-z0-9]+={0,2}$/.test(value)) return null;
  const decoded = Buffer.from(value, 'base64url');
  return decoded.length === bytes ? decoded.toString('base64url') : null;
}

function pushSubscription(value) {
  const endpoint = pushEndpoint(value);
  const p256dh = value?.keys?.p256dh, auth = value?.keys?.auth;
  if (!endpoint) return null;
  const key = pushKey(p256dh, 65), secret = pushKey(auth, 16);
  if (!key || !secret) return null;
  return { endpoint, expirationTime: null, keys: { p256dh: key, auth: secret } };
}

function vapidDetails(env, origin) {
  const privateKey = env.WORKSHOP_PUSH_PRIVATE_KEY;
  if (!privateKey) return null;
  const key = createECDH('prime256v1');
  key.setPrivateKey(Buffer.from(privateKey, 'base64url'));
  const publicKey = key.getPublicKey().toString('base64url');
  const subject = env.WORKSHOP_ORIGIN || origin || 'https://global-auto-workshop.workers.dev/';
  return { subject, publicKey, privateKey };
}

async function sendWebPush(subscription, data, vapid, options) {
  const payload = await buildPushPayload({ data, options }, subscription, vapid);
  const res = await fetch(subscription.endpoint, payload);
  if (!res.ok) {
    const err = new Error('Push service rejected notification');
    err.statusCode = res.status;
    throw err;
  }
}

async function testNotification(request, env, origin) {
  const vapid = vapidDetails(env, origin);
  if (!vapid) return result('Notification testing is not configured', 503);
  if (request.method === 'GET') return Response.json({ publicKey: vapid.publicKey }, { headers });
  if (request.method !== 'POST') return result('Method not allowed', 405);
  const body = await request.json().catch(() => null);
  const subscription = pushSubscription(body?.subscription);
  if (!subscription || typeof body?.testId !== 'string' || !/^[-a-f0-9]{36}$/.test(body.testId)) {
    return result('Invalid browser subscription', 400);
  }
  try {
    await sendWebPush(subscription, { testId: body.testId }, vapid, { ttl: 60, urgency: 'high' });
    return new Response(null, { status: 202, headers });
  } catch (error) {
    if (error.statusCode === 404 || error.statusCode === 410) return result('Notification subscription expired', 410);
    console.error('Workshop test notification failed:', error.statusCode || error.name);
    return result('Push service could not accept the test', 502);
  }
}

async function registerNotificationDevice(request, env) {
  if (request.method !== 'POST') return result('Method not allowed', 405);
  const body = await request.json().catch(() => null);
  const endpoint = pushEndpoint(body?.subscription);
  if (!endpoint) {
    return result('This browser’s push provider is unsupported. Open Global Auto in Chrome, Edge, Firefox, or the installed iPhone app.', 400);
  }
  const subscription = pushSubscription(body.subscription);
  if (!subscription) return result('The browser subscription is missing a valid encryption key.', 400);
  const hash = digest(endpoint).toString('hex');
  await env.DB.prepare(
    'INSERT OR REPLACE INTO push_devices (endpoint_hash, subscription, updated_at) VALUES (?, ?, ?)'
  ).bind(hash, JSON.stringify(subscription), new Date().toISOString()).run();
  return new Response(null, { status: 204, headers });
}

function alertEvents(previous, next, staff) {
  const oldRows = new Map(previous.rows.map(row => [row.i, row]));
  const workItems = [], paymentItems = [];
  const clean = (value, max = 90) => typeof value === 'string' ? value.trim().replace(/\s+/gu, ' ').slice(0, max) : '';
  const summary = (row) => ({
    rowId: row.i, customerId: row.customerId || '',
    jcn: clean(row.v?.[0], 50), customer: clean(row.v?.[1]), vehicle: clean(row.v?.[3], 80), work: clean(row.v?.[4], 72),
    total: Number.isSafeInteger(row.amounts?.total) ? row.amounts.total / 100 : null,
    due: Number.isSafeInteger(row.amounts?.total) && Number.isSafeInteger(row.amounts?.received)
      ? Math.max(0, row.amounts.total - row.amounts.received) / 100 : null
  });
  for (const row of next.rows) {
    const before = oldRows.get(row.i);
    if (!before) workItems.push(summary(row));
    const received = (row.amounts?.received || 0) - (before?.amounts?.received || 0);
    if (received > 0) {
      const latest = row.payments?.[row.payments.length - 1] || {};
      paymentItems.push({
        ...summary(row),
        amount: received / 100,
        method: clean(latest.method, 32),
        receiver: clean(latest.receiver, 40),
        at: clean(latest.at, 40)
      });
    }
  }
  const oldCustomers = new Map((previous.customers || []).map(c => [c.id, c]));
  for (const person of next.customers || []) {
    const knownIds = new Set((oldCustomers.get(person.id)?.payments || []).map(p => p.id));
    for (const p of person.payments || []) {
      if (p.id && knownIds.has(p.id)) continue;
      paymentItems.push({
        customerId: person.id,
        customer: clean(person.name),
        jcn: '',
        vehicle: '',
        work: '',
        amount: (p.amount || 0) / 100,
        method: clean(p.method, 32),
        receiver: clean(p.receiver, 40),
        at: clean(p.at, 40)
      });
    }
  }
  const actor = clean(staff, 40) || 'Staff';
  const partyBills = [], partyPays = [];
  const oldParties = new Map((previous.parties || []).map(p => [p.id, p]));
  for (const p of next.parties || []) {
    const known = new Set((oldParties.get(p.id)?.entries || []).map(e => e.id));
    for (const e of p.entries || []) {
      if (known.has(e.id)) continue;
      const base = { party: clean(p.name, 60), partyId: p.id, amount: (e.debit || e.credit || 0) / 100 };
      if (e.debit > 0) partyBills.push(base);
      else if (e.credit > 0) partyPays.push(base);
    }
  }
  return [['work', workItems], ['payment', paymentItems], ['party-bill', partyBills], ['party-payment', partyPays]]
    .filter(([, items]) => items.length)
    .map(([type, items]) => ({ type, count: items.length, items: items.slice(0, 2), staff: actor, id: randomUUID() }));
}

async function sendStaffAlerts(events, env, origin) {
  const vapid = vapidDetails(env, origin);
  if (!vapid) return;
  const { results } = await env.DB.prepare('SELECT endpoint_hash, subscription FROM push_devices').all();
  if (!results?.length) return;

  async function deliver(row) {
    let parsed;
    try { parsed = JSON.parse(row.subscription); } catch { return; }
    const subscription = pushSubscription(parsed);
    if (!subscription) return;
    for (const event of events) {
      try {
        const send = () => sendWebPush(subscription, event, vapid, { ttl: 86400, urgency: 'normal' });
        try { await send(); }
        catch (error) {
          if (error.statusCode && error.statusCode !== 429 && error.statusCode < 500) throw error;
          await send();
        }
      } catch (error) {
        if (error.statusCode === 404 || error.statusCode === 410) {
          await env.DB.prepare('DELETE FROM push_devices WHERE endpoint_hash = ?').bind(row.endpoint_hash).run().catch(() => {});
          return;
        }
        console.error('Workshop staff notification failed:', error.statusCode || error.name);
      }
    }
  }

  for (let i = 0; i < results.length; i += 15) {
    await Promise.allSettled(results.slice(i, i + 15).map(deliver));
  }
}

const methods = new Set(['Cash', 'Fonepay / QR', 'Bank transfer', 'Cheque', 'Card', 'Other']);
function validPayments(row) {
  const amounts = row.amounts;
  if (amounts?.gross !== undefined && (!Number.isSafeInteger(amounts.gross) || !Number.isSafeInteger(amounts.discount) ||
    amounts.discount < 0 || amounts.total !== amounts.gross - amounts.discount || amounts.total < 0 ||
    !(amounts.received === null && amounts.status === 'unverified' || Number.isSafeInteger(amounts.received) && amounts.received >= 0 && amounts.received <= amounts.total))) return false;
  if (row.payments === undefined) return true;
  if (!Array.isArray(row.payments) || !row.payments.every((entry, index) => entry && Number.isSafeInteger(entry.amount) && entry.amount > 0 &&
    (entry.receiver === undefined || typeof entry.receiver === 'string' && entry.receiver.length <= 40 && (entry.receiver.trim() || entry.source === 'import')) &&
    typeof entry.note === 'string' && (methods.has(entry.method) && typeof entry.at === 'string' && Number.isFinite(Date.parse(entry.at)) ||
      entry.source === 'import' && (entry.method === '' || methods.has(entry.method)) && (entry.at === undefined || typeof entry.at === 'string' && Number.isFinite(Date.parse(entry.at))) ||
      index === 0 && entry.method === '' && entry.at === undefined))) return false;
  const received = row.payments.reduce((total, entry) => total + entry.amount, 0);
  return Number.isSafeInteger(received) && amounts?.received === received && Number.isSafeInteger(amounts.total) && amounts.total >= received &&
    amounts.status === (received === amounts.total ? 'paid' : received ? 'partial' : 'unpaid');
}

function validParties(parties) {
  if (parties === undefined) return true;
  return Array.isArray(parties) && parties.every(p =>
    p && typeof p.id === 'string' && typeof p.name === 'string' && p.name.length <= 120 &&
    (p.phone === undefined || typeof p.phone === 'string' && p.phone.length <= 40) &&
    (p.pan === undefined || typeof p.pan === 'string' && p.pan.length <= 32) &&
    Array.isArray(p.entries) && p.entries.every(e =>
      e && typeof e.id === 'string' &&
      (e.date === undefined || typeof e.date === 'string' && e.date.length <= 20) &&
      typeof e.particulars === 'string' && e.particulars.length <= 240 &&
      Number.isSafeInteger(e.debit) && e.debit >= 0 &&
      Number.isSafeInteger(e.credit) && e.credit >= 0
    )
  );
}

function validCustomerPayments(payments) {
  if (payments === undefined) return true;
  return Array.isArray(payments) && payments.every(entry =>
    entry && Number.isSafeInteger(entry.amount) && entry.amount > 0 &&
    (entry.id === undefined || typeof entry.id === 'string' && entry.id.length <= 64) &&
    (entry.receiver === undefined || typeof entry.receiver === 'string' && entry.receiver.length <= 40) &&
    typeof entry.note === 'string' &&
    methods.has(entry.method) &&
    typeof entry.at === 'string' && Number.isFinite(Date.parse(entry.at))
  );
}

function validState(value) {
  return value && Array.isArray(value.rows) && Array.isArray(value.customers) &&
    value.rows.every(row => row && Number.isSafeInteger(row.i) && typeof row.customerId === 'string' &&
      Array.isArray(row.v) && row.v.length === 8 && row.v.every(cell => cell === null || typeof cell === 'string') &&
      (row.odometer === undefined || Number.isSafeInteger(row.odometer) && row.odometer >= 0) && validPayments(row)) &&
    value.customers.every(person => person && typeof person.id === 'string' && typeof person.name === 'string' &&
      (person.email === undefined || typeof person.email === 'string' && person.email.length <= 254) &&
      validCustomerPayments(person.payments)) &&
    validParties(value.parties);
}

function preservedPayments(previous, next) {
  const nextRows = new Map(next.rows.map(row => [row.i, row]));
  return previous.rows.every(row => !nextRows.has(row.i) || !row.payments?.length || row.payments.every((entry, index) => {
    const nextEntry = nextRows.get(row.i)?.payments?.[index];
    return nextEntry && entry.amount === nextEntry.amount && entry.method === nextEntry.method &&
      entry.at === nextEntry.at && entry.note === nextEntry.note && entry.receiver === nextEntry.receiver && entry.source === nextEntry.source;
  }));
}

function archivedRecords(previous, next, session) {
  const nextRows = new Set(next.rows.map(row => row.i));
  const nextCustomers = new Set(next.customers.map(person => person.id));
  const rows = previous.rows.filter(row => !nextRows.has(row.i));
  const customers = previous.customers.filter(person => !nextCustomers.has(person.id));
  if (!rows.length && !customers.length) return previous.archive || [];
  return [{ at: new Date().toISOString(), staff: session.staff, rows, customers }, ...(previous.archive || [])];
}

const text = value => typeof value === 'string' ? value.trim().replace(/\s+/gu, ' ').slice(0, 160) : '';
const recordActions = new Set(['Opened customer', 'Opened work order', 'Opened ledger', 'Opened invoice', 'Copied statement', 'Downloaded statement', 'Printed invoice', 'Downloaded invoice']);
const eventFor = (session, action, target = '') => ({ at: new Date().toISOString(), staff: session.staff, session: session.session, action, target });

async function logAccess(env, event) {
  await env.DB.prepare('INSERT INTO activity_log (id, created_at, payload) VALUES (?, ?, ?)')
    .bind(randomUUID(), event.at, JSON.stringify(event)).run().catch(() => {});
}

async function readState(env) {
  const row = await env.DB.prepare('SELECT data, revision FROM workshop_state WHERE id = 1').first();
  if (!row) return null;
  return { data: JSON.parse(row.data), revision: row.revision };
}

async function createDailyBackup(env) {
  const state = await readState(env);
  if (!state) return null;
  const bytes = buildLedgerXlsx(state.data);
  const b64 = Buffer.from(bytes).toString('base64');
  const now = new Date();
  const filename = `global-auto-backup-${nepalDateStamp(now)}.xlsx`;
  const createdAt = now.toISOString();
  const rowCount = state.data.rows?.length || 0;
  const customerCount = state.data.customers?.length || 0;
  const sizeBytes = bytes.byteLength;
  // INSERT OR REPLACE with id = 1 automatically deletes/replaces any previous backup
  await env.DB.prepare(
    'INSERT OR REPLACE INTO backups (id, filename, created_at, row_count, customer_count, size_bytes, csv_data) VALUES (1, ?, ?, ?, ?, ?, ?)'
  ).bind(filename, createdAt, rowCount, customerCount, sizeBytes, b64).run();
  return { filename, createdAt, rowCount, customerCount, sizeBytes };
}

async function handleBackup(request, env, mode) {
  if (mode === 'status') {
    if (request.method !== 'GET') return result('Method not allowed', 405);
    let row = await env.DB.prepare(
      'SELECT filename, created_at, row_count, customer_count, size_bytes FROM backups WHERE id = 1'
    ).first().catch(() => null);
    if (!row) {
      const created = await createDailyBackup(env);
      if (!created) return Response.json({ backup: null }, { headers });
      return Response.json({ backup: created }, { headers });
    }
    return Response.json({
      backup: {
        filename: row.filename,
        createdAt: row.created_at,
        rowCount: row.row_count,
        customerCount: row.customer_count,
        sizeBytes: row.size_bytes
      }
    }, { headers });
  }
  if (mode === 'run') {
    if (request.method !== 'POST') return result('Method not allowed', 405);
    const created = await createDailyBackup(env);
    if (!created) return result('No workshop data to back up', 404);
    return Response.json({ backup: created }, { headers });
  }
  if (mode === 'download') {
    if (request.method !== 'GET') return result('Method not allowed', 405);
    let row = await env.DB.prepare('SELECT filename, csv_data FROM backups WHERE id = 1').first().catch(() => null);
    if (!row || !row.filename?.endsWith('.xlsx')) {
      await createDailyBackup(env);
      row = await env.DB.prepare('SELECT filename, csv_data FROM backups WHERE id = 1').first().catch(() => null);
    }
    if (!row) return result('No backup available yet', 404);
    const bytes = Buffer.from(row.csv_data, 'base64');
    return new Response(bytes, {
      status: 200,
      headers: {
        ...headers,
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${row.filename}"`
      }
    });
  }
  return result('Invalid backup action', 400);
}

async function activity(url, env) {
  const cursor = url.searchParams.get('cursor') || '';
  const offset = Number(cursor) || 0;
  if (!Number.isSafeInteger(offset) || offset < 0) return result('Invalid activity page', 400);
  if (url.searchParams.get('activity') === 'changes') {
    const state = await readState(env);
    const items = state?.data.audit || [];
    return Response.json({ items: items.slice(offset, offset + 25), cursor: offset + 25 < items.length ? String(offset + 25) : null }, { headers });
  }
  const { results } = await env.DB.prepare('SELECT payload FROM activity_log ORDER BY created_at DESC LIMIT 26 OFFSET ?').bind(offset).all();
  const hasMore = (results?.length || 0) > 25;
  const items = (results || []).slice(0, 25).map(r => JSON.parse(r.payload));
  return Response.json({ items, cursor: hasMore ? String(offset + 25) : null }, { headers });
}

function changes(previous, next, session) {
  const entries = [];
  const priorPeople = new Map(previous.customers.map(p => [p.id, p]));
  const nextPeople = new Map(next.customers.map(p => [p.id, p]));
  const priorRows = new Map(previous.rows.map(r => [r.i, r]));
  const nextRows = new Map(next.rows.map(r => [r.i, r]));
  const customerName = id => nextPeople.get(id)?.name || priorPeople.get(id)?.name || '';
  const target = row => [row.v[0] && 'JCN ' + row.v[0], customerName(row.customerId) || row.v[1], row.v[3]].filter(Boolean).join(' · ');
  const add = (action, subject) => entries.push(eventFor(session, action, text(subject)));
  for (const person of next.customers) {
    const old = priorPeople.get(person.id);
    if (!old) add('Added customer', person.name);
    else if (old.name !== person.name) add('Renamed customer', old.name + ' → ' + person.name);
    else if ((old.phone || '') !== (person.phone || '') || (old.email || '') !== (person.email || '')) add('Updated customer contact', person.name);
    else if (JSON.stringify(old.extraVehicles || []) !== JSON.stringify(person.extraVehicles || [])) add('Updated customer vehicles', person.name);
  }
  for (const person of previous.customers) {
    if (nextPeople.has(person.id)) continue;
    const changedRow = previous.rows.find(r => r.customerId === person.id && nextRows.get(r.i)?.customerId !== person.id);
    const destination = changedRow && customerName(nextRows.get(changedRow.i)?.customerId);
    add(destination ? 'Merged customer' : 'Removed customer profile', destination ? person.name + ' → ' + destination : person.name);
  }
  for (const row of next.rows) {
    const old = priorRows.get(row.i);
    if (!old) add('Added work order', target(row));
    else if ((row.payments?.length || 0) > (old.payments?.length || 0)) {
      const { method, receiver } = row.payments.at(-1);
      add('Recorded payment', [target(row), method, receiver && 'Received by ' + receiver].filter(Boolean).join(' · '));
    }
    else if (old.customerId !== row.customerId || [0, 2, 3, 4, 7].some(idx => old.v[idx] !== row.v[idx])) add('Updated work order', target(row));
    else if (old.odometer !== row.odometer) add('Updated odometer', target(row));
    else if ((old.amounts?.discount || 0) !== (row.amounts?.discount || 0)) add('Updated discount', target(row));
    else if (old.amounts?.total !== undefined && old.amounts.total !== row.amounts?.total && old.amounts.received === row.amounts?.received) add('Updated price', target(row));
    else if (JSON.stringify(old.amounts) !== JSON.stringify(row.amounts) || old.v[5] !== row.v[5] || old.v[6] !== row.v[6]) add('Updated payment', target(row));
  }
  for (const row of previous.rows) if (!nextRows.has(row.i)) add('Removed work order', target(row));
  return entries;
}

async function handleApi(request, env, ctx, url) {
  const password = env.WORKSHOP_PASSWORD;
  const secret = env.SESSION_SECRET;
  if (!password || !secret || !env.DB) return result('Workshop setup incomplete', 503);

  try {
    if (request.method === 'POST' && !url.searchParams.has('activity') && !url.searchParams.has('notification') && !url.searchParams.has('backup')) {
      const body = await request.json().catch(() => null);
      if (typeof body?.password !== 'string' || !equal(body.password, password)) return result('Invalid password', 401);
      const staff = text(body.staff);
      if (!staff || staff.length > 40 || !/[\p{L}\p{N}]/u.test(staff)) return result('Enter a staff name', 400);
      const session = randomUUID();
      const value = [Date.now() + 180 * 24 * 60 * 60 * 1000, session, Buffer.from(staff).toString('base64url')].join('.');
      return Response.json({ token: value + '.' + signature(value, password, secret) }, { headers });
    }

    const session = staffSession(request, password, secret);
    if (!session) return result('Sign-in required', 401);

    const notification = url.searchParams.get('notification');
    if (notification === 'test') return await testNotification(request, env, url.origin);
    if (notification === 'register') return await registerNotificationDevice(request, env);

    const backupMode = url.searchParams.get('backup');
    if (backupMode) return await handleBackup(request, env, backupMode);

    if (url.searchParams.get('export') === 'xlsx') {
      if (request.method !== 'GET') return result('Method not allowed', 405);
      const state = await readState(env);
      if (!state) return result('No workshop data to export', 404);
      const bytes = buildLedgerXlsx(state.data);
      const filename = `global-auto-all-data-${nepalDateStamp()}.xlsx`;
      return new Response(bytes, {
        status: 200,
        headers: {
          ...headers,
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="${filename}"`
        }
      });
    }

    if (url.searchParams.has('activity')) {
      if (request.method === 'GET') return Response.json({ items: [], cursor: null }, { headers });
      if (request.method === 'POST') return new Response(null, { status: 204, headers });
      return result('Method not allowed', 405);
    }

    if (request.method === 'GET') {
      const state = await readState(env);
      if (!state) return result('Workbook import required', 404);
      const { rows, customers, parties = [] } = state.data;
      return Response.json({ rows, customers, parties, staff: session.staff }, { headers: { ...headers, 'X-Workshop-Revision': state.revision } });
    }

    if (request.method === 'PUT') {
      const ifMatch = request.headers.get('X-Workshop-Revision');
      if (!ifMatch || ifMatch.length > 128 || ifMatch === '*') return result('Reload the register before saving', 428);
      const value = await request.json().catch(() => null);
      if (!validState(value)) return result('Invalid workshop data', 400);
      const current = await readState(env);
      if (!current) return result('Workbook import required', 404);
      if (current.revision !== ifMatch) return result('The register changed', 412);
      const remainingIds = new Set(value.customers.map(c => c.id));
      const removedCount = current.data.customers.filter(c => !remainingIds.has(c.id)).length;
      if (removedCount > 1 || value.confirmation?.bulkDelete === true) {
        const supplied = value.confirmation?.password;
        if (typeof supplied !== 'string' || !equal(supplied, password)) return result('Workshop password required', 403);
      }
      const { rows, customers } = value;
      const parties = value.parties !== undefined ? value.parties : (current.data.parties || []);
      const archive = archivedRecords(current.data, value, session).slice(0, 100);
      const nextRevision = randomUUID();
      const updated = await env.DB.prepare(
        'UPDATE workshop_state SET data = ?, revision = ?, updated_at = ? WHERE id = 1 AND revision = ?'
      ).bind(JSON.stringify({ rows, customers, parties, audit: [], archive }), nextRevision, new Date().toISOString(), ifMatch).run();
      if (!updated.meta?.changes) return result('The register changed', 412);
      const events = alertEvents(current.data, { ...value, parties }, session.staff);
      if (events.length) ctx.waitUntil(sendStaffAlerts(events, env, url.origin).catch(err => console.error('Workshop alert dispatch failed:', err?.name)));
      return new Response(null, { status: 204, headers: { ...headers, 'X-Workshop-Revision': nextRevision } });
    }

    return result('Method not allowed', 405);
  } catch (error) {
    console.error('Workshop storage request failed:', error?.name, error?.message);
    return result('Workshop storage unavailable', 503);
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/workshop') {
      return handleApi(request, env, ctx, url);
    }
    return env.ASSETS.fetch(request);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      createDailyBackup(env).catch(err => console.error('Daily backup cron failed:', err?.name, err?.message))
    );
  }
};
