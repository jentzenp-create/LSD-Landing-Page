// Minimal Markdown for the legal pages (paragraphs, ###/## headings, **bold**, [links](url)).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(s: string) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+)\)/g, (_, t, u) => {
      // Old GHL links pointed at http://localsundigital.com/...; keep them relative.
      const href = u.replace(/^https?:\/\/(www\.)?localsundigital\.com/, '') || '/';
      return `<a href="${href}">${t}</a>`;
    });
}

export function renderMarkdown(md: string) {
  return md
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) => {
      const h = b.match(/^(#{2,4})\s+(.*)$/);
      if (h) return `<h${h[1].length}>${inline(h[2].replace(/\*\*/g, ''))}</h${h[1].length}>`;
      return `<p>${inline(b).replace(/\n/g, '<br />')}</p>`;
    })
    .join('\n');
}
