import { zipSync, strToU8 } from 'fflate';
import monthsData from '../../nepali-months.json' with { type: 'json' };

const BS_MONTHS = ['Baisakh', 'Jestha', 'Asar', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
const FIRST_YEAR = 2000;
const DAY_MS = 86400000;
const FIRST_DAY = Date.UTC(1943, 3, 14);

function adToBsDisplay(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso;
  let diff = Math.floor((Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) - FIRST_DAY) / DAY_MS);
  if (diff < 0) return iso;
  for (let yi = 0; yi < monthsData.length; yi++) {
    const yearLengths = monthsData[yi];
    for (let mi = 0; mi < 12; mi++) {
      const len = yearLengths[mi];
      if (diff < len) return `${diff + 1} ${BS_MONTHS[mi]}, ${FIRST_YEAR + yi}`;
      diff -= len;
    }
  }
  return iso;
}

const xmlEsc = v => String(v ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

function colLetter(n) {
  let s = '';
  let x = n + 1;
  while (x > 0) {
    const r = (x - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    x = Math.floor((x - 1) / 26);
  }
  return s;
}

function buildSheetXml(rows) {
  let body = '';
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    let cells = '';
    for (let c = 0; c < row.length; c++) {
      const val = row[c];
      if (val === null || val === undefined || val === '') continue;
      const ref = colLetter(c) + (r + 1);
      if (typeof val === 'number' && Number.isFinite(val)) {
        cells += `<c r="${ref}"><v>${val}</v></c>`;
      } else {
        cells += `<c r="${ref}" t="inlineStr"><is><t>${xmlEsc(val)}</t></is></c>`;
      }
    }
    body += `<row r="${r + 1}">${cells}</row>`;
  }
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${body}</sheetData></worksheet>`;
}

function buildServiceRecordRows(state) {
  const rows = Array.isArray(state?.rows) ? state.rows : [];
  const customers = Array.isArray(state?.customers) ? state.customers : [];
  const custMap = new Map(customers.map(c => [c.id, c]));
  const ordered = [...rows].sort((a, b) => (b.v?.[7] || '').localeCompare(a.v?.[7] || '') || (b.i || 0) - (a.i || 0));

  // Virtually allocate customer-level payments FIFO across each customer's open work orders
  const effMap = new Map();
  const byCust = new Map();
  for (const r of rows) {
    if (!byCust.has(r.customerId)) byCust.set(r.customerId, []);
    byCust.get(r.customerId).push(r);
  }
  for (const [cid, list] of byCust) {
    const cust = custMap.get(cid);
    let pool = (Array.isArray(cust?.payments) ? cust.payments : []).reduce((s, p) => s + (Number.isSafeInteger(p.amount) ? p.amount : 0), 0);
    const oldest = [...list].sort((a, b) => (a.v?.[7] || '').localeCompare(b.v?.[7] || '') || (a.i || 0) - (b.i || 0));
    for (const r of oldest) {
      const gross = Number.isSafeInteger(r.amounts?.gross) ? r.amounts.gross : Math.round((Number(r.v?.[5]) || 0) * 100);
      const disc = Number.isSafeInteger(r.amounts?.discount) ? r.amounts.discount : 0;
      const net = Number.isSafeInteger(r.amounts?.total) ? r.amounts.total : Math.max(0, gross - disc);
      const rawRec = r.amounts?.received === null ? null : (Number.isSafeInteger(r.amounts?.received) ? r.amounts.received : 0);
      if (rawRec === null) { effMap.set(r.i, { gross, disc, net, received: null, status: 'unverified' }); continue; }
      const gap = Math.max(0, net - rawRec);
      const applied = Math.min(pool, gap);
      pool -= applied;
      const rec = rawRec + applied;
      effMap.set(r.i, { gross, disc, net, received: rec, status: rec >= net ? 'paid' : rec > 0 ? 'partial' : 'unpaid' });
    }
  }

  const out = [[
    'JCN', 'Customer', 'Phone', 'Due (NPR)', 'Vehicle', 'Work Performed',
    'Billed (NPR)', 'Discount', 'Net Amount', 'Paid (NPR)', 'Status',
    'Payment Method', 'Date (BS)', 'Date (AD)', 'Odometer (km)', 'Notes'
  ]];
  let tGross = 0, tDisc = 0, tNet = 0, tPaid = 0, tDue = 0;
  for (const r of ordered) {
    const v = r.v || [];
    const eff = effMap.get(r.i) || { gross: 0, disc: 0, net: 0, received: 0, status: 'unpaid' };
    const due = eff.received === null ? '' : Math.max(0, eff.net - eff.received);
    const methods = [...new Set((Array.isArray(r.payments) ? r.payments : []).map(p => p.method).filter(Boolean))].join(', ') || (v[6] || '');
    out.push([
      v[0] || '', v[1] || custMap.get(r.customerId)?.name || '', v[2] || custMap.get(r.customerId)?.phone || '',
      due === '' ? '' : due / 100, v[3] || '', v[4] || '',
      eff.gross / 100, eff.disc ? eff.disc / 100 : '', eff.net / 100,
      eff.received === null ? '' : eff.received / 100, eff.status,
      methods, adToBsDisplay(v[7] || ''), v[7] || '',
      r.odometer !== undefined ? r.odometer : '', v[6] || ''
    ]);
    tGross += eff.gross; tDisc += eff.disc; tNet += eff.net;
    if (eff.received !== null) { tPaid += eff.received; tDue += Math.max(0, eff.net - eff.received); }
  }
  out.push([
    'TOTAL', `${ordered.length} work order(s)`, '', tDue / 100, '', '',
    tGross / 100, tDisc ? tDisc / 100 : '', tNet / 100, tPaid / 100, '', '', '', '', '', ''
  ]);
  return out;
}

function buildCustomerSummaryRows(state) {
  const rows = Array.isArray(state?.rows) ? state.rows : [];
  const customers = Array.isArray(state?.customers) ? state.customers : [];
  const byCust = new Map();
  for (const c of customers) byCust.set(c.id, { customer: c, rows: [] });
  for (const r of rows) {
    if (!byCust.has(r.customerId)) byCust.set(r.customerId, { customer: { id: r.customerId, name: r.v?.[1] || 'Unknown', phone: r.v?.[2] || '' }, rows: [] });
    byCust.get(r.customerId).rows.push(r);
  }
  const sorted = [...byCust.values()].sort((a, b) => (a.customer.name || '').localeCompare(b.customer.name || '', 'en', { sensitivity: 'base' }));

  const out = [['Customer', 'Phone(s)', 'Vehicle(s)', 'Jobs', 'Total Billed (NPR)', 'Total Paid (NPR)', 'Balance Due (NPR)', 'Status']];
  let gJobs = 0, gBilled = 0, gPaid = 0, gBal = 0;
  for (const { customer, rows: cRows } of sorted) {
    const phones = [...new Set([customer.phone, ...(customer.extraPhones || []), ...cRows.map(r => r.v?.[2])].filter(Boolean))].join(', ');
    const vehicles = [...new Set([...(customer.extraVehicles || []), ...cRows.map(r => r.v?.[3])].filter(Boolean))].join(', ');
    let billed = 0, paid = 0;
    for (const r of cRows) {
      const gross = Number.isSafeInteger(r.amounts?.gross) ? r.amounts.gross : Math.round((Number(r.v?.[5]) || 0) * 100);
      const disc = Number.isSafeInteger(r.amounts?.discount) ? r.amounts.discount : 0;
      const net = Number.isSafeInteger(r.amounts?.total) ? r.amounts.total : Math.max(0, gross - disc);
      billed += net;
      if (Number.isSafeInteger(r.amounts?.received)) paid += r.amounts.received;
    }
    for (const p of (Array.isArray(customer.payments) ? customer.payments : [])) {
      if (Number.isSafeInteger(p.amount) && p.amount > 0) paid += p.amount;
    }
    const bal = billed - paid;
    out.push([
      customer.name || '', phones, vehicles, cRows.length,
      billed / 100, paid / 100, bal / 100,
      bal > 0 ? 'Due' : bal < 0 ? 'Advance' : 'Settled'
    ]);
    gJobs += cRows.length; gBilled += billed; gPaid += paid; gBal += bal;
  }
  out.push(['TOTAL', `${sorted.length} customer(s)`, '', gJobs, gBilled / 100, gPaid / 100, gBal / 100, '']);
  return out;
}

function buildPartySummaryRows(state) {
  const parties = Array.isArray(state?.parties) ? state.parties : [];
  const sorted = [...parties].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'en', { sensitivity: 'base' }));
  const out = [['Supplier / Party', 'Contact No.', 'PAN No.', 'Rows', 'Total Debit (Dr)', 'Total Credit (Cr)', 'Balance (NPR)', 'Status']];
  let gRows = 0, gDr = 0, gCr = 0;
  for (const p of sorted) {
    const entries = Array.isArray(p.entries) ? p.entries : [];
    let dr = 0, cr = 0;
    for (const e of entries) {
      dr += Number.isSafeInteger(e.debit) ? e.debit : 0;
      cr += Number.isSafeInteger(e.credit) ? e.credit : 0;
    }
    const bal = dr - cr;
    out.push([
      p.name || '', p.phone || '', p.pan || '', entries.length,
      dr / 100, cr / 100, bal / 100,
      bal > 0 ? 'To pay' : bal < 0 ? 'Advance' : 'Settled'
    ]);
    gRows += entries.length; gDr += dr; gCr += cr;
  }
  out.push(['TOTAL', `${sorted.length} supplier(s)`, '', gRows, gDr / 100, gCr / 100, (gDr - gCr) / 100, '']);
  return out;
}

function buildCustomerRows(state) {
  const rows = Array.isArray(state?.rows) ? state.rows : [];
  const customers = Array.isArray(state?.customers) ? state.customers : [];
  const groups = new Map();
  for (const c of customers) groups.set(c.id, { customer: c, rows: [] });
  for (const r of rows) {
    const cid = r.customerId || 'unknown';
    if (!groups.has(cid)) groups.set(cid, { customer: { id: cid, name: r.v?.[1] || 'Unknown', phone: r.v?.[2] || '' }, rows: [] });
    groups.get(cid).rows.push(r);
  }
  const sorted = [...groups.values()].sort((a, b) => (a.customer.name || '').localeCompare(b.customer.name || '', 'en', { sensitivity: 'base' }));

  const out = [[
    'Customer', 'Phone', 'Date (BS)', 'Date (AD)', 'Type', 'JCN', 'Vehicle',
    'Particulars', 'Billed (Dr)', 'Discount', 'Net Bill', 'Paid (Cr)',
    'Method', 'Running Balance', 'Status', 'Notes'
  ]];
  let gDr = 0, gDisc = 0, gNet = 0, gCr = 0;

  for (const { customer, rows: cRows } of sorted) {
    if (!cRows.length) continue;
    const ordered = [...cRows].sort((a, b) => (a.v?.[7] || '').localeCompare(b.v?.[7] || '') || (a.i || 0) - (b.i || 0));
    let running = 0, cDr = 0, cDisc = 0, cNet = 0, cCr = 0;

    for (const r of ordered) {
      const v = r.v || [];
      const adDate = v[7] || '';
      const gross = Number.isSafeInteger(r.amounts?.gross) ? r.amounts.gross : Math.round((Number(v[5]) || 0) * 100);
      const disc = Number.isSafeInteger(r.amounts?.discount) ? r.amounts.discount : 0;
      const net = Number.isSafeInteger(r.amounts?.total) ? r.amounts.total : Math.max(0, gross - disc);
      running += net; cDr += gross; cDisc += disc; cNet += net;

      out.push([
        customer.name || v[1] || '', customer.phone || v[2] || '',
        adToBsDisplay(adDate), adDate, 'Bill', v[0] || '', v[3] || '', v[4] || '',
        gross / 100, disc ? disc / 100 : '', net / 100, '', '', running / 100,
        r.amounts?.status || 'unpaid', r.odometer !== undefined ? `Odometer: ${r.odometer} km` : ''
      ]);

      for (const p of (Array.isArray(r.payments) ? r.payments : [])) {
        const amt = Number.isSafeInteger(p.amount) ? p.amount : 0;
        if (amt <= 0) continue;
        const pAd = typeof p.at === 'string' ? p.at.slice(0, 10) : adDate;
        running -= amt; cCr += amt;
        out.push([
          customer.name || v[1] || '', customer.phone || v[2] || '',
          adToBsDisplay(pAd), pAd, 'Payment', v[0] || '', v[3] || '',
          `Payment for JCN ${v[0] || '—'}`, '', '', '', amt / 100, p.method || '', running / 100,
          '', [p.note, p.receiver ? `By ${p.receiver}` : ''].filter(Boolean).join(' · ')
        ]);
      }
    }
    for (const p of (Array.isArray(customer.payments) ? customer.payments : [])) {
      const amt = Number.isSafeInteger(p.amount) ? p.amount : 0;
      if (amt <= 0) continue;
      const pAd = typeof p.at === 'string' ? p.at.slice(0, 10) : '';
      running -= amt; cCr += amt;
      out.push([
        customer.name || '', customer.phone || '',
        adToBsDisplay(pAd), pAd, 'Payment', '', '',
        'Customer payment', '', '', '', amt / 100, p.method || '', running / 100,
        '', [p.note, p.receiver ? `By ${p.receiver}` : ''].filter(Boolean).join(' · ')
      ]);
    }
    out.push([
      `${customer.name} — TOTAL`, customer.phone || '', '', '', 'Subtotal', '', '', `${ordered.length} job(s)`,
      cDr / 100, cDisc ? cDisc / 100 : '', cNet / 100, cCr / 100, '', (cNet - cCr) / 100, cNet - cCr <= 0 ? 'Paid' : 'Due', ''
    ]);
    gDr += cDr; gDisc += cDisc; gNet += cNet; gCr += cCr;
  }
  out.push([
    'WORKSHOP GRAND TOTAL', '', '', '', 'Total', '', '', `${rows.length} job(s), ${customers.length} customer(s)`,
    gDr / 100, gDisc ? gDisc / 100 : '', gNet / 100, gCr / 100, '', (gNet - gCr) / 100, '', ''
  ]);
  return out;
}

function buildPartyRows(state) {
  const parties = Array.isArray(state?.parties) ? state.parties : [];
  const sorted = [...parties].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'en', { sensitivity: 'base' }));
  const out = [['Supplier / Party', 'Contact No.', 'PAN No.', 'Date (BS)', 'Date (AD)', 'Particulars', 'Debit (Dr)', 'Credit (Cr)', 'Running Balance']];
  let gDr = 0, gCr = 0;

  for (const p of sorted) {
    const entries = Array.isArray(p.entries) ? p.entries : [];
    let running = 0, pDr = 0, pCr = 0;
    for (const e of entries) {
      const dr = Number.isSafeInteger(e.debit) ? e.debit : 0;
      const cr = Number.isSafeInteger(e.credit) ? e.credit : 0;
      running += dr - cr; pDr += dr; pCr += cr;
      out.push([
        p.name || '', p.phone || '', p.pan || '', adToBsDisplay(e.date || ''), e.date || '',
        e.particulars || '', dr ? dr / 100 : '', cr ? cr / 100 : '', running / 100
      ]);
    }
    out.push([
      `${p.name} — TOTAL`, p.phone || '', p.pan || '', '', '', `${entries.length} entry(s)`,
      pDr / 100, pCr / 100, (pDr - pCr) / 100
    ]);
    gDr += pDr; gCr += pCr;
  }
  out.push(['ALL SUPPLIERS TOTAL', '', '', '', '', `${parties.length} supplier(s)`, gDr / 100, gCr / 100, (gDr - gCr) / 100]);
  return out;
}

export function buildLedgerXlsx(state) {
  const sheet1 = buildSheetXml(buildServiceRecordRows(state));
  const sheet2 = buildSheetXml(buildCustomerSummaryRows(state));
  const sheet3 = buildSheetXml(buildPartySummaryRows(state));
  const sheet4 = buildSheetXml(buildCustomerRows(state));
  const sheet5 = buildSheetXml(buildPartyRows(state));

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
    `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
    `<Default Extension="xml" ContentType="application/xml"/>` +
    `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
    `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
    `<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
    `<Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
    `<Override PartName="/xl/worksheets/sheet4.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
    `<Override PartName="/xl/worksheets/sheet5.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
    `</Types>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
    `</Relationships>`;

  const workbook = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
    `<sheets>` +
    `<sheet name="Service Records" sheetId="1" r:id="rId1"/>` +
    `<sheet name="Customers" sheetId="2" r:id="rId2"/>` +
    `<sheet name="Parties" sheetId="3" r:id="rId3"/>` +
    `<sheet name="Customer Ledger" sheetId="4" r:id="rId4"/>` +
    `<sheet name="Party Ledger" sheetId="5" r:id="rId5"/>` +
    `</sheets></workbook>`;

  const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
    `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>` +
    `<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>` +
    `<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet4.xml"/>` +
    `<Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet5.xml"/>` +
    `</Relationships>`;

  return zipSync({
    '[Content_Types].xml': strToU8(contentTypes),
    '_rels/.rels': strToU8(rootRels),
    'xl/workbook.xml': strToU8(workbook),
    'xl/_rels/workbook.xml.rels': strToU8(wbRels),
    'xl/worksheets/sheet1.xml': strToU8(sheet1),
    'xl/worksheets/sheet2.xml': strToU8(sheet2),
    'xl/worksheets/sheet3.xml': strToU8(sheet3),
    'xl/worksheets/sheet4.xml': strToU8(sheet4),
    'xl/worksheets/sheet5.xml': strToU8(sheet5)
  }, { level: 6 });
}

export function nepalDateStamp(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kathmandu',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now).map(p => [p.type, p.value])
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}
