/** Small markdown formatting helpers shared by the MCP tools. */

export function escapeCell(value: string): string {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

export function markdownTable(headers: string[], rows: Array<Array<string | number>>): string {
  const head = `| ${headers.map(escapeCell).join(' | ')} |`;
  const sep = `| ${headers.map(() => '---').join(' | ')} |`;
  const body = rows.map((row) => `| ${row.map((cell) => escapeCell(String(cell))).join(' | ')} |`).join('\n');
  return [head, sep, body].filter(Boolean).join('\n');
}

export function truncate(value: string, max: number): string {
  const text = String(value ?? '');
  if (text.length <= max) return text;
  return `${text.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

export function bullets(lines: string[], empty = '- None'): string {
  return lines.length ? lines.map((line) => `- ${line}`).join('\n') : empty;
}

export function statusIcon(status: string): string {
  if (status === 'pass' || status === 'ok') return '✅';
  if (status === 'partial' || status === 'warn') return '⚠️';
  return '❌';
}

export function severityLabel(severity: string): string {
  if (severity === 'critical') return '🔴 critical';
  if (severity === 'warning') return '🟠 warning';
  return '🔵 info';
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function scoreBar(score: number, max = 100): string {
  const width = 20;
  const filled = Math.max(0, Math.min(width, Math.round((score / max) * width)));
  return `${'█'.repeat(filled)}${'░'.repeat(width - filled)} ${score}/${max}`;
}
