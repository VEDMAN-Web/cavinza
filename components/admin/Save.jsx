'use client';
import Icon from './Icon';

// Saves a table as a file that opens in Excel or Google Sheets. A mark in front of = + - @ stops it from running as a formula.
const cell = (v) => `"${String(typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? "'" + v : v ?? '').replaceAll('"', '""')}"`;
export default function Save({ name, head, rows }) {
  const save = () => {
    const url = URL.createObjectURL(new Blob(['\uFEFF' + [head, ...rows].map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }));
    Object.assign(document.createElement('a'), { href: url, download: name + '.csv' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <button type="button" className="btn bo sm" onClick={save} disabled={!rows.length}><Icon name="save" />Excel file</button>;
}
