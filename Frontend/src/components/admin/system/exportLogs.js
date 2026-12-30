/* Quotes a CSV cell. A leading = + - @ would run as a formula in Excel, so it is escaped. */
function cell(value) {
  const text = String(value);
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

/* Downloads the logs as a CSV file. */
export default function exportLogs(logs) {
  const rows = [['Time', 'Type', 'Event', 'User'], ...logs.map((log) => [log.time, log.type, log.event, log.user])];
  const csv = rows.map((row) => row.map(cell).join(',')).join('\r\n');
  // The BOM makes Excel read the file as UTF-8.
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `medicina-ludus-logs-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
