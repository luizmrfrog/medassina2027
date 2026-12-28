function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderInline(value) {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

function isTableSeparator(line) {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isUnorderedItem(line) {
  return line.trim().startsWith('- ');
}

function isOrderedItem(line) {
  return /^\d+\.\s+/.test(line.trim());
}

function isHeading(line) {
  return /^(#{1,3})\s+/.test(line.trim());
}

function isBlockStart(lines, index) {
  const trimmed = lines[index].trim();
  return (
    !trimmed
    || isHeading(trimmed)
    || isUnorderedItem(trimmed)
    || isOrderedItem(trimmed)
    || (trimmed.startsWith('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1]))
  );
}

export function markdownToHtml(markdown, { headingOffset = 0 } = {}) {
  const lines = String(markdown).replaceAll('\r\n', '\n').split('\n');
  const html = [];
  let index = 0;
  let unorderedItems = [];
  let orderedItems = [];

  const flushLists = () => {
    if (unorderedItems.length > 0) {
      html.push(`<ul>${unorderedItems.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`);
      unorderedItems = [];
    }

    if (orderedItems.length > 0) {
      html.push(`<ol>${orderedItems.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ol>`);
      orderedItems = [];
    }
  };

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      flushLists();
      index += 1;
      continue;
    }

    if (trimmed.startsWith('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
      flushLists();
      const headers = splitTableRow(trimmed);
      index += 2;
      const rows = [];

      while (index < lines.length && lines[index].trim().startsWith('|')) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }

      html.push('<div class="legal-modal__table"><table>');
      html.push(`<thead><tr>${headers.map((cell) => `<th scope="col">${renderInline(cell)}</th>`).join('')}</tr></thead>`);
      html.push('<tbody>');
      for (const row of rows) {
        html.push(`<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join('')}</tr>`);
      }
      html.push('</tbody></table></div>');
      continue;
    }

    const heading = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (heading) {
      flushLists();
      const level = Math.min(6, heading[1].length + headingOffset);
      html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }

    if (isUnorderedItem(trimmed)) {
      if (orderedItems.length > 0) {
        flushLists();
      }
      unorderedItems.push(trimmed.slice(2));
      index += 1;
      continue;
    }

    if (isOrderedItem(trimmed)) {
      if (unorderedItems.length > 0) {
        flushLists();
      }
      orderedItems.push(trimmed.replace(/^\d+\.\s+/, ''));
      index += 1;
      continue;
    }

    flushLists();
    const parts = [];

    while (index < lines.length && !isBlockStart(lines, index)) {
      const current = lines[index];
      parts.push(renderInline(current.trim()));
      const continues = / {2}$/.test(current);
      index += 1;
      if (!continues) {
        break;
      }
    }

    html.push(`<p>${parts.join('<br>')}</p>`);
  }

  flushLists();
  return html.join('');
}

export function markdownToPlainText(markdown) {
  return String(markdown)
    .replaceAll('\r\n', '\n')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/gm, '')
    .replace(/^\|/gm, '')
    .replace(/\|$/gm, '')
    .replace(/\|/g, ' ')
    .replace(/^\-\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}
