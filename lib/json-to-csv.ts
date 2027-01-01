export function serializeCsvValue(value: unknown): string {
  if (value === null || value === undefined) return '';

  const text = typeof value === 'object' ? JSON.stringify(value) : String(value);
  // RFC 4180: quote fields holding a delimiter, quote or line break, and double inner quotes.
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function convertArrayToCsv(rows: Record<string, unknown>[]): string {
  const headers = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
  return [
    headers.map(serializeCsvValue).join(','),
    ...rows.map((row) => headers.map((header) => serializeCsvValue(row[header])).join(',')),
  ].join('\n');
}
