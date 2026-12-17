import { Fragment, useState, type ReactNode } from 'react';
import { Icon } from '../icons';
import { cx } from './cx';
import { Checkbox } from './Choice';
import { EmptyState } from './Card';

export type StatusProps = {
  /** Positive: active, done. Negative: declined, failed. Inactive: paused, draft. */
  tone?: 'positive' | 'negative' | 'inactive';
  children: ReactNode;
  className?: string;
};
/** Small badge that names the state of an item. */
export function Status({ tone = 'positive', children, className }: StatusProps) {
  return <span className={cx('ds-status', `ds-status--${tone}`, className)}>{children}</span>;
}

export type SparklineProps = {
  data: number[];
  tone?: 'positive' | 'negative' | 'neutral';
  /** Describe the trend in words, e.g. "Up 12% in 8 weeks" */
  label: string;
  className?: string;
};
/** Tiny line chart for a table cell. Shows the direction, not exact values. */
export function Sparkline({ data, tone = 'neutral', label, className }: SparklineProps) {
  const min = Math.min(...data), span = Math.max(...data) - min || 1;
  const pts = data.map((v, i) => `${(i / Math.max(1, data.length - 1)) * 100},${7 - ((v - min) / span) * 6}`).join(' ');
  return (
    <svg className={cx('ds-spark', `ds-spark--${tone}`, className)} viewBox="0 0 100 8" preserveAspectRatio="none" role="img" aria-label={label}>
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export type Row = { id: string } & Record<string, unknown>;
export type Column<R extends Row = Row> = {
  /** Field of the row to show */
  key: string;
  label: string;
  /** Numbers go to the right, text to the left */
  align?: 'left' | 'right' | 'center';
  /** Smallest width in pixels. Columns share the remaining space. */
  width?: number;
  sortable?: boolean;
  /** Double click or Enter changes the value */
  editable?: boolean;
  /** Shows the filter button in the header */
  onFilter?: () => void;
  /** Shows the "more" button in the header */
  onMore?: () => void;
  /** Hides the label, e.g. for a column with row actions. Screen readers still read it. */
  hideLabel?: boolean;
  /** Custom cell, e.g. a Status, a Sparkline or a link */
  render?: (row: R) => ReactNode;
};
export type Sort = { key: string; dir: 'asc' | 'desc' };
export type TableProps<R extends Row = Row> = {
  columns: Column<R>[];
  rows: R[];
  /** Accessible name of the table. Usually the same as the card title. */
  label: string;
  defaultSort?: Sort;
  /** Adds checkboxes to pick rows */
  selectable?: boolean;
  selected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** Ids of rows to emphasise, e.g. the user's own brand */
  highlighted?: string[];
  /** Splits the rows into categories by this field */
  groupBy?: string;
  /** Values of the last row, by column key */
  total?: Record<string, ReactNode>;
  /** Keeps the first column in place while the rest scrolls sideways */
  stickyFirstColumn?: boolean;
  onEdit?: (rowId: string, key: string, value: string) => void;
  /** Shown when there are no rows */
  empty?: ReactNode;
  className?: string;
};

/** Rows and columns of data with sorting, selection, categories, a total row and inline editing. Place it in a secondary Card. */
export function Table<R extends Row = Row>({ columns, rows, label, defaultSort, selectable = false, selected, onSelectedChange, highlighted = [], groupBy, total, stickyFirstColumn = false, onEdit, empty, className }: TableProps<R>) {
  const [sort, setSort] = useState<Sort | undefined>(defaultSort);
  const [innerSel, setInnerSel] = useState<string[]>([]);
  const [edit, setEdit] = useState<{ id: string; key: string } | null>(null);
  const sel = selected ?? innerSel;
  const setSel = (ids: string[]) => { setInnerSel(ids); onSelectedChange?.(ids); };

  const sorted = sort ? [...rows].sort((a, b) => {
    const x = a[sort.key], y = b[sort.key];
    const d = typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''));
    return sort.dir === 'asc' ? d : -d;
  }) : rows;
  const groups = groupBy ? [...new Set(rows.map(r => String(r[groupBy])))].map(name => ({ name, rows: sorted.filter(r => String(r[groupBy]) === name) })) : [{ name: '', rows: sorted }];
  const span = columns.length + (selectable ? 1 : 0);
  const side = (c: Column<R>) => c.align && c.align !== 'left' ? `ds-table__cell--${c.align}` : undefined;

  const cell = (r: R, c: Column<R>) => {
    const value = r[c.key];
    if (edit?.id === r.id && edit.key === c.key) {
      const save = (v: string) => { setEdit(null); if (v !== String(value ?? '')) onEdit?.(r.id, c.key, v); };
      return <input className="ds-table__input" autoFocus defaultValue={String(value ?? '')} aria-label={c.label} onFocus={e => e.currentTarget.select()} onBlur={e => save(e.currentTarget.value)}
        onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); if (e.key === 'Escape') { e.currentTarget.value = String(value ?? ''); e.currentTarget.blur(); } }} />;
    }
    const content = c.render ? c.render(r) : typeof value === 'number' ? value.toLocaleString('en-US') : (value as ReactNode);
    if (c.editable) return <button type="button" className="ds-table__edit" title="Edit" onClick={e => { if (e.detail === 0) setEdit({ id: r.id, key: c.key }); }} onDoubleClick={() => setEdit({ id: r.id, key: c.key })}>{content}</button>;
    return content;
  };

  return (
    <div className={cx('ds-table-wrap', className)} role="group" aria-label={label} tabIndex={0}>
      <table className={cx('ds-table', stickyFirstColumn && 'ds-table--sticky')}>
        <thead>
          <tr>
            {selectable && <th scope="col" className="ds-table__check"><Checkbox aria-label="Select all rows" checked={rows.length > 0 && sel.length === rows.length} indeterminate={sel.length > 0 && sel.length < rows.length} onChange={e => setSel(e.currentTarget.checked ? rows.map(r => r.id) : [])} /></th>}
            {columns.map(c => {
              const dir = sort?.key === c.key ? sort.dir : undefined;
              return (
                <th key={c.key} scope="col" style={c.width ? { minWidth: c.width } : undefined} aria-sort={dir ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}>
                  <span className="ds-table__head">
                    <span className={c.hideLabel ? 'ds-sr-only' : 'ds-table__label'} title={c.label}>{c.label}</span>
                    {c.onMore && <button type="button" className="ds-table__tool" aria-label={`More actions for ${c.label}`} onClick={c.onMore}><Icon name="ui-component/icon-more-vert" /></button>}
                    {c.onFilter && <button type="button" className="ds-table__tool" aria-label={`Filter ${c.label}`} onClick={c.onFilter}><Icon name="ui-component/icon-filter" /></button>}
                    {c.sortable && <button type="button" className={cx('ds-table__tool', dir && 'is-on')} aria-label={`Sort by ${c.label}`} onClick={() => setSort({ key: c.key, dir: dir === 'asc' ? 'desc' : 'asc' })}><Icon name={dir === 'desc' ? 'ui-16pt/arrow-downward' : 'ui-16pt/arrow-upward'} /></button>}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr className="ds-table__none"><td colSpan={span}>{empty ?? <EmptyState />}</td></tr>}
          {groups.map(g => (
            <Fragment key={g.name}>
              {g.name && <tr className="ds-table__group"><th scope="colgroup" colSpan={span}>{g.name}</th></tr>}
              {g.rows.map(r => (
                <tr key={r.id} className={cx(highlighted.includes(r.id) && 'is-highlighted', sel.includes(r.id) && 'is-selected')}>
                  {selectable && <td className="ds-table__check"><Checkbox aria-label={`Select ${String(r[columns[0].key])}`} checked={sel.includes(r.id)} onChange={e => setSel(e.currentTarget.checked ? [...sel, r.id] : sel.filter(i => i !== r.id))} /></td>}
                  {columns.map(c => <td key={c.key} className={cx(side(c), c.editable && 'ds-table__cell--editable', edit?.id === r.id && edit.key === c.key && 'is-editing')}>{cell(r, c)}</td>)}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
        {total && rows.length > 0 && <tfoot><tr>{selectable && <td className="ds-table__check" />}{columns.map(c => <td key={c.key} className={side(c)}>{total[c.key]}</td>)}</tr></tfoot>}
      </table>
    </div>
  );
}

export type PaginationProps = {
  /** Number of pages */
  pages: number;
  /** Current page, starts at 1 */
  page: number;
  onChange: (page: number) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
};
/** Moves between pages of a long list. Long ranges are shortened with "...". */
export function Pagination({ pages, page, onChange, disabled = false, label = 'Pages', className }: PaginationProps) {
  const all = Array.from({ length: pages }, (_, i) => i + 1);
  const from = Math.max(2, Math.min(page - 1, pages - 4)), to = Math.min(pages - 1, Math.max(page + 1, 5));
  const shown: Array<number | string> = pages <= 7 ? all : [1, ...(from > 2 ? ['gap-start'] : []), ...all.slice(from - 1, to), ...(to < pages - 1 ? ['gap-end'] : []), pages];
  return (
    <nav className={cx('ds-pages', className)} aria-label={label}>
      <button type="button" className="ds-page" aria-label="Previous page" disabled={disabled || page <= 1} onClick={() => onChange(page - 1)}><Icon name="ui-component/ctl-arrow-left" /></button>
      {shown.map(p => typeof p === 'string'
        ? <span key={p} className="ds-page ds-page--gap" aria-hidden="true">...</span>
        : <button key={p} type="button" className="ds-page" aria-label={`Page ${p}`} aria-current={p === page ? 'page' : undefined} disabled={disabled} onClick={() => onChange(p)}>{p}</button>)}
      <button type="button" className="ds-page" aria-label="Next page" disabled={disabled || page >= pages} onClick={() => onChange(page + 1)}><Icon name="ui-component/ctl-arrow-right" /></button>
    </nav>
  );
}
