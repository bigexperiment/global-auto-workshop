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
      if (diff < len) {
        return `${diff + 1} ${BS_MONTHS[mi]}, ${FIRST_YEAR + yi}`;
      }
      diff -= len;
    }
  }
  return iso;
}

function csvCell(value) {
  const s = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function formatMoney(paisa) {
  if (!Number.isFinite(paisa)) return '';
  return (paisa / 100).toFixed(2);
}

export function buildLedgerCsv(state) {
  const rows = Array.isArray(state?.rows) ? state.rows : [];
  const customers = Array.isArray(state?.customers) ? state.customers : [];
  const byId = new Map(customers.map(c => [c.id, c]));

  // Group rows by customer
  const groups = new Map();
  for (const c of customers) {
    groups.set(c.id, { customer: c, rows: [] });
  }
  for (const r of rows) {
    const cid = r.customerId || 'unknown';
    if (!groups.has(cid)) {
      groups.set(cid, { customer: { id: cid, name: r.v?.[1] || 'Unknown', phone: r.v?.[2] || '' }, rows: [] });
    }
    groups.get(cid).rows.push(r);
  }

  const sortedGroups = [...groups.values()].sort((a, b) =>
    (a.customer.name || '').localeCompare(b.customer.name || '', 'en', { sensitivity: 'base' })
  );

  const lines = [];
  lines.push([
    'Customer', 'Phone', 'Date (BS)', 'Date (AD)', 'Type', 'JCN', 'Vehicle',
    'Particulars', 'Billed (Dr)', 'Discount', 'Net Bill', 'Paid (Cr)',
    'Method', 'Running Balance', 'Status', 'Notes'
  ].map(csvCell).join(','));

  let grandBilled = 0;
  let grandDiscount = 0;
  let grandNet = 0;
  let grandPaid = 0;

  for (const { customer, rows: cRows } of sortedGroups) {
    if (!cRows.length) continue;
    const sortedRows = [...cRows].sort((a, b) => {
      const da = a.v?.[7] || '';
      const db = b.v?.[7] || '';
      if (da !== db) return da.localeCompare(db);
      return (a.i || 0) - (b.i || 0);
    });

    let running = 0;
    let cBilled = 0;
    let cDiscount = 0;
    let cNet = 0;
    let cPaid = 0;

    for (const r of sortedRows) {
      const v = r.v || [];
      const adDate = v[7] || '';
      const bsDate = adToBsDisplay(adDate);
      const gross = Number.isSafeInteger(r.amounts?.gross) ? r.amounts.gross : Math.round((Number(v[5]) || 0) * 100);
      const discount = Number.isSafeInteger(r.amounts?.discount) ? r.amounts.discount : 0;
      const net = Number.isSafeInteger(r.amounts?.total) ? r.amounts.total : Math.max(0, gross - discount);
      const status = r.amounts?.status || 'unpaid';

      running += net;
      cBilled += gross;
      cDiscount += discount;
      cNet += net;

      lines.push([
        customer.name || v[1] || '',
        customer.phone || v[2] || '',
        bsDate,
        adDate,
        'Bill',
        v[0] || '',
        v[3] || '',
        v[4] || '',
        formatMoney(gross),
        discount ? formatMoney(discount) : '',
        formatMoney(net),
        '',
        '',
        formatMoney(running),
        status,
        r.odometer !== undefined ? `Odometer: ${r.odometer} km` : ''
      ].map(csvCell).join(','));

      const payments = Array.isArray(r.payments) ? r.payments : [];
      for (const p of payments) {
        const amt = Number.isSafeInteger(p.amount) ? p.amount : 0;
        if (amt <= 0) continue;
        const pAd = typeof p.at === 'string' ? p.at.slice(0, 10) : adDate;
        const pBs = adToBsDisplay(pAd);
        running -= amt;
        cPaid += amt;
        const noteParts = [p.note, p.receiver ? `By ${p.receiver}` : ''].filter(Boolean);
        lines.push([
          customer.name || v[1] || '',
          customer.phone || v[2] || '',
          pBs,
          pAd,
          'Payment',
          v[0] || '',
          v[3] || '',
          `Payment for JCN ${v[0] || '—'}`,
          '',
          '',
          '',
          formatMoney(amt),
          p.method || '',
          formatMoney(running),
          '',
          noteParts.join(' · ')
        ].map(csvCell).join(','));
      }
    }

    lines.push([
      `${customer.name} — TOTAL`,
      customer.phone || '',
      '', '', 'Subtotal', '', '', `${sortedRows.length} job(s)`,
      formatMoney(cBilled),
      cDiscount ? formatMoney(cDiscount) : '',
      formatMoney(cNet),
      formatMoney(cPaid),
      '',
      formatMoney(cNet - cPaid),
      cNet - cPaid <= 0 ? 'Clear' : 'Due',
      ''
    ].map(csvCell).join(','));

    grandBilled += cBilled;
    grandDiscount += cDiscount;
    grandNet += cNet;
    grandPaid += cPaid;
  }

  lines.push([
    'WORKSHOP GRAND TOTAL',
    '', '', '', 'Total', '', '', `${rows.length} job(s), ${customers.length} customer(s)`,
    formatMoney(grandBilled),
    grandDiscount ? formatMoney(grandDiscount) : '',
    formatMoney(grandNet),
    formatMoney(grandPaid),
    '',
    formatMoney(grandNet - grandPaid),
    '',
    ''
  ].map(csvCell).join(','));

  // UTF-8 BOM so Microsoft Excel opens UTF-8 cleanly
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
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
