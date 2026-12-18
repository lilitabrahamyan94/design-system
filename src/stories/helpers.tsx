import type { ReactNode } from 'react';

/** Grid of labelled cells used by the "All states" stories. */
export function StateTable({ cols, rows }: { cols: string[]; rows: Array<{ label: string; cells: ReactNode[] }> }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', fontFamily: 'var(--font-family-sans)', fontSize: 12 }}>
        <thead><tr><td />{cols.map(c => <th key={c} style={{ textAlign: 'left', fontWeight: 500, color: 'var(--color-gray-56)', fontSize: 11, padding: '6px 14px' }}>{c}</th>)}</tr></thead>
        <tbody>{rows.map(r => (
          <tr key={r.label} style={{ borderTop: '1px solid var(--color-gray-08)' }}>
            <th style={{ textAlign: 'left', fontWeight: 500, padding: '12px 14px 12px 0', whiteSpace: 'nowrap' }}>{r.label}</th>
            {r.cells.map((c, i) => <td key={i} style={{ padding: '12px 14px', verticalAlign: 'top' }}>{c}</td>)}
          </tr>))}</tbody>
      </table>
    </div>
  );
}
/** True on localhost (`npm run storybook`), false in the published build (GitHub Pages). */
export const IS_LOCAL = import.meta.env.DEV;

/** Shows its children on localhost only. Use it for internal notes in MDX pages. */
export const LocalOnly = ({ children }: { children: ReactNode }) => IS_LOCAL ? <>{children}</> : null;

const inline = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>');
/**
 * Internal notes live in src/notes/<Name>.md, one plain Markdown file per component or page.
 * The folder is git-ignored: the notes stay on this Mac and show on localhost only.
 * In the published build (GitHub Pages) this is always empty.
 */
const NOTE_FILES: Record<string, string> = IS_LOCAL
  ? import.meta.glob('../notes/*.md', { query: '?raw', import: 'default', eager: true })
  : {};

/** Turns a notes file into the yellow callout. Supports "## Heading", "- item", paragraphs, **bold** and `code`. */
const notesHtml = (name: string) => {
  const md = NOTE_FILES[`../notes/${name}.md`]?.trim();
  if (!md) return '';
  let html = '', list: string[] = [];
  const flush = () => { if (list.length) html += `<ul>${list.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`; list = []; };
  for (const raw of md.split('\n')) {
    const line = raw.trim();
    if (/^#{1,6}\s/.test(line)) { flush(); html += `<p class="figma-notes__title">${inline(line.replace(/^#+\s*/, ''))}</p>`; }
    else if (/^[-*]\s/.test(line)) list.push(line.slice(2));
    else if (line) { flush(); html += `<p>${inline(line)}</p>`; }
    else flush();
  }
  flush();
  return `<div class="figma-notes">${html}</div>`;
};

/** Component description plus the yellow notes callout from src/notes/<name>.md (localhost only). */
export const notes = (description: string, name: string) => {
  const box = notesHtml(name);
  return box ? `${description}\n\n${box}` : description;
};

/** The same notes callout for MDX pages: <LocalNotes name="Typography" /> reads src/notes/Typography.md. */
export const LocalNotes = ({ name }: { name: string }) => {
  const box = notesHtml(name);
  return box ? <div className="sb-unstyled" dangerouslySetInnerHTML={{ __html: box }} /> : null;
};

/**
 * "State" dropdown for the Playground. It drives the component's className,
 * so you can preview Hover / Click / Focus without using the mouse.
 */
export const stateControl = (states: Array<'hover' | 'click' | 'focus'>) => ({
  name: 'state',
  description: 'Preview an interaction state. In a real app these happen on hover, press and keyboard focus.',
  control: 'select' as const,
  options: ['default', ...states],
  mapping: { default: undefined, hover: 'is-hover', click: 'is-active', focus: 'is-focus' },
});
