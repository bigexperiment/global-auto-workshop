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
  const sheet1 = buildSheetXml(buildCustomerRows(state));
  const sheet2 = buildSheetXml(buildPartyRows(state));

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
    `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
    `<Default Extension="xml" ContentType="application/xml"/>` +
    `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
    `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
    `<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
    `</Types>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
    `</Relationships>`;

  const workbook = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
    `<sheets>` +
    `<sheet name="Customer Ledger" sheetId="1" r:id="rId1"/>` +
    `<sheet name="Party Ledger" sheetId="2" r:id="rId2"/>` +
    `</sheets></workbook>`;

  const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
    `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>` +
    `</Relationships>`;

  return zipSync({
    '[Content_Types].xml': strToU8(contentTypes),
    '_rels/.rels': strToU8(rootRels),
    'xl/workbook.xml': strToU8(workbook),
    'xl/_rels/workbook.xml.rels': strToU8(wbRels),
    'xl/worksheets/sheet1.xml': strToU8(sheet1),
    'xl/worksheets/sheet2.xml': strToU8(sheet2)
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
