// Render the small, repository-authored Markdown subset used by insight articles.
// Raw HTML is escaped; links are limited to local paths and HTTPS destinations.
function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function renderInsightInline(value: string): string {
  return escapeHtml(value)
    .replace(/\[([^\]]+)\]\((\/[^\s)]*|https:\/\/[^\s)]+)\)/g, (_match, label: string, href: string) =>
      `<a href="${href}"${href.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

export function headingId(heading: string): string {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function renderInsightMarkdown(markdown: string, tableCaption?: string, tableCaptions?: readonly string[]): string {
  const lines = markdown.trim().split(/\r?\n/);
  const parts: string[] = [];
  let i = 0;
  let tableIndex = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }

    const heading = /^(##|###) (.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const title = heading[2];
      parts.push(`<h${level}${level === 2 ? ` id="${headingId(title)}"` : ''}>${renderInsightInline(title)}</h${level}>`);
      i++;
      continue;
    }

    if (line.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
      const columns = cells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]));
      const caption = (tableCaptions ? tableCaptions[tableIndex] : tableCaption)?.trim();
      tableIndex++;
      const regionLabel = caption ? escapeHtml(caption) : 'Scrollable data table';
      parts.push(`<div class="insight-table-scroll" role="region" aria-label="${regionLabel}" tabindex="0"><table>${caption ? `<caption>${escapeHtml(caption)}</caption>` : ''}<thead><tr>${columns.map((cell) => `<th scope="col">${renderInsightInline(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row">${renderInsightInline(cell)}</th>` : `<td>${renderInsightInline(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }

    const listKind = /^- /.test(line) ? 'ul' : /^\d+\. /.test(line) ? 'ol' : null;
    if (listKind) {
      const items: string[] = [];
      const pattern = listKind === 'ul' ? /^- (.+)$/ : /^\d+\. (.+)$/;
      while (i < lines.length) {
        const match = pattern.exec(lines[i].trim());
        if (!match) break;
        items.push(`<li>${renderInsightInline(match[1])}</li>`);
        i++;
      }
      parts.push(`<${listKind}>${items.join('')}</${listKind}>`);
      continue;
    }

    const paragraph: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(##|###) |^- |^\d+\. |^\|/.test(lines[i].trim())) {
      paragraph.push(lines[i].trim());
      i++;
    }
    if (paragraph.length) parts.push(`<p>${renderInsightInline(paragraph.join(' '))}</p>`);
    else i++;
  }

  return parts.join('\n');
}
