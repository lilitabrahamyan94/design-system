import { useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Icon } from '../icons';
import { cx } from './cx';

export type Series = {
  name: string;
  data: number[];
  /** Fixed colour, 1 to 5. By default series take the colours in order. */
  color?: 1 | 2 | 3 | 4 | 5;
};
const fill = (c: number) => `var(--chart-${c})`;
const colorOf = (s: Series, i: number) => fill(s.color ?? (i % 5) + 1);

export type LegendItem = { name: string; color: string; hidden?: boolean };
export type ChartLegendProps = {
  items: LegendItem[];
  /** M = 32px, S = 24px */
  size?: 'm' | 's';
  /** Adds the eye button that hides and shows a series */
  onToggle?: (name: string) => void;
  /** Adds the remove button */
  onRemove?: (name: string) => void;
  className?: string;
};
/** Chips that explain which colour is which. They can also hide or remove a series. */
export function ChartLegend({ items, size = 's', onToggle, onRemove, className }: ChartLegendProps) {
  return (
    <ul className={cx('ds-legend', className)} aria-label="Legend">
      {items.map(i => (
        <li key={i.name} className={cx('ds-chip', size === 'm' && 'ds-chip--m', i.hidden && 'is-hidden')}>
          <span className="ds-chip__color" style={{ background: i.color }} aria-hidden="true" />
          <span className="ds-chip__label">{i.name}</span>
          {onToggle && <button type="button" className="ds-chip__btn" aria-label={`Show ${i.name}`} aria-pressed={!i.hidden} onClick={() => onToggle(i.name)}><Icon name={i.hidden ? 'ui-16pt/visibility-off' : 'ui-16pt/visibility-on'} /></button>}
          {onRemove && <button type="button" className="ds-chip__btn" aria-label={`Remove ${i.name}`} onClick={() => onRemove(i.name)}><Icon name="ui-component/ctl-close" /></button>}
        </li>
      ))}
    </ul>
  );
}

type ChartBase = {
  /** One to five series. More than five colours are hard to tell apart. */
  series: Series[];
  /** Names along the axis: dates or categories */
  labels: string[];
  /** What the chart shows, for screen readers */
  label: string;
  height?: number;
  /** Turns a number into text, e.g. v => `${v}%` */
  format?: (value: number) => string;
  className?: string;
};
export type LineChartProps = ChartBase & {
  /** Starts the axis near the lowest value instead of 0. Use it when small changes matter. */
  fitAxis?: boolean;
};
export type BarChartProps = ChartBase & {
  /** Grouped: compare series. Stacked: parts of a whole. */
  mode?: 'grouped' | 'stacked';
  /** Horizontal works better for long names and rankings */
  orientation?: 'vertical' | 'horizontal';
};

/** Round axis steps: 1, 2, 2.5 or 5 times a power of ten. */
function scale(min: number, max: number, count = 5) {
  const raw = (max - min || Math.abs(max) || 1) / count, pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(m => m * pow).find(s => s >= raw * 0.999)!;
  const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step;
  return { lo, hi, ticks: Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => +(lo + i * step).toFixed(6)) };
}
const textWidth = (s: string) => s.length * 6.6;

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(640);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.max(200, el.clientWidth)));
    setW(Math.max(200, el.clientWidth)); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

type Hover = { index: number; x: number; y: number; /** Space between the point and the tooltip */ gap: number };
type Shown = Series & { paint: string };
function Frame({ series, labels, label, format, className, draw }: Required<Pick<ChartBase, 'series' | 'labels' | 'label' | 'format'>> & {
  className?: string;
  draw: (w: number, shown: Shown[], hover: Hover | null) => { svg: ReactNode; height: number; pick: (x: number, y: number) => Hover | null };
}) {
  const [ref, w] = useWidth();
  const [hover, setHover] = useState<Hover | null>(null);
  const [hidden, setHidden] = useState<string[]>([]);
  const all: Shown[] = series.map((s, i) => ({ ...s, paint: colorOf(s, i) }));
  const shown = all.filter(s => !hidden.includes(s.name));
  const { svg, height, pick } = draw(w, shown, hover);
  const move = (e: MouseEvent) => { const b = e.currentTarget.getBoundingClientRect(); setHover(pick(e.clientX - b.left, e.clientY - b.top)); };
  return (
    <figure className={cx('ds-chart', className)}>
      <div className="ds-chart__plot" ref={ref} onMouseMove={move} onMouseLeave={() => setHover(null)}>
        <svg width={w} height={height} role="img" aria-label={`${label}. The values are in the data table below.`}>{svg}</svg>
        {hover && shown.length > 0 && (
          <div className="ds-chart__tip" style={{ left: hover.x, top: hover.y, transform: `translate(${hover.x > w / 2 ? `calc(-100% - ${hover.gap}px)` : `${hover.gap}px`}, -50%)` }}>
            <b>{labels[hover.index]}</b>
            {shown.map(s => <span key={s.name}><i style={{ background: s.paint }} />{s.name}<em>{format(s.data[hover.index])}</em></span>)}
          </div>
        )}
      </div>
      {series.length > 1 && <ChartLegend items={all.map(s => ({ name: s.name, color: s.paint, hidden: hidden.includes(s.name) }))} onToggle={n => setHidden(h => h.includes(n) ? h.filter(x => x !== n) : [...h, n])} />}
      <details className="ds-chart__data">
        <summary>Show data table</summary>
        <div className="ds-chart__scroll" tabIndex={0} role="region" aria-label={`${label}: data`}>
          <table>
            <thead><tr><td />{series.map(s => <th key={s.name} scope="col">{s.name}</th>)}</tr></thead>
            <tbody>{labels.map((l, i) => <tr key={i}><th scope="row">{l}</th>{series.map(s => <td key={s.name}>{format(s.data[i])}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
const plain = (v: number) => v.toLocaleString('en-US');

/** Change over time: one to five lines. */
export function LineChart({ series, labels, label, height = 200, format = plain, fitAxis = false, className }: LineChartProps) {
  return (
    <Frame {...{ series, labels, label, format, className }} draw={(w, shown, hover) => {
      const vals = series.flatMap(s => s.data); // the hidden lines count too, so the axis doesn't jump
      const { lo, hi, ticks } = scale(fitAxis ? Math.min(...vals) : Math.min(0, ...vals), Math.max(...vals));
      const L = Math.max(...ticks.map(t => textWidth(format(t)))) + 12, T = 8;
      const n = labels.length, maxName = Math.max(0, ...shown.map(s => textWidth(s.name)));
      const ends = shown.length > 1 && shown.length <= 4 && maxName < w * 0.22;
      const R = Math.max(ends ? maxName + 12 : 12, textWidth(labels[n - 1] ?? '') / 2), pw = w - L - R, ph = height - T;
      const x = (i: number) => L + (n > 1 ? (i / (n - 1)) * pw : pw / 2), y = (v: number) => T + ph - ((v - lo) / (hi - lo)) * ph;
      const every = Math.max(1, Math.ceil((Math.max(...labels.map(textWidth)) + 16) / (pw / Math.max(1, n - 1))));
      // names at the line ends, pushed apart so they don't overlap
      const tags = ends ? shown.map(s => ({ s, y: y(s.data[n - 1]) })).sort((a, b) => a.y - b.y) : [];
      tags.forEach((t, i) => { if (i) t.y = Math.max(t.y, tags[i - 1].y + 14); });
      const over = tags.length ? Math.max(0, tags[tags.length - 1].y - (T + ph)) : 0;
      return {
        height: height + 28,
        svg: <>
          {ticks.map(t => <g key={t}><line className="ds-chart__grid" x1={L} x2={L + pw} y1={y(t)} y2={y(t)} /><text className="ds-chart__axis" x={L - 8} y={y(t) + 4} textAnchor="end">{format(t)}</text></g>)}
          {labels.map((l, i) => i % every === 0 && <text key={i} className="ds-chart__axis" x={x(i)} y={height + 20} textAnchor="middle">{l}</text>)}
          {hover && <line className="ds-chart__cross" x1={x(hover.index)} x2={x(hover.index)} y1={T} y2={T + ph} />}
          {shown.map(s => <polyline key={s.name} points={s.data.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={s.paint} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />)}
          {hover && shown.map(s => <circle key={s.name} cx={x(hover.index)} cy={y(s.data[hover.index])} r="4" fill={s.paint} stroke="#fff" strokeWidth="2" />)}
          {tags.map(t => <text key={t.s.name} className="ds-chart__name" x={L + pw + 8} y={t.y + 4 - over}>{t.s.name}</text>)}
        </>,
        pick: px => px < L - 12 || px > L + pw + 12 ? null : ((i: number) => ({ index: i, x: x(i), y: T + ph / 2, gap: 12 }))(Math.min(n - 1, Math.max(0, Math.round(((px - L) / pw) * (n - 1))))),
      };
    }} />
  );
}

/** Bar with 4px round corners at the end of the value and square corners at the axis. */
function Bar({ x, y, w, h, end, paint }: { x: number; y: number; w: number; h: number; end: 'top' | 'right' | 'bottom' | 'left' | 'none'; paint: string }) {
  if (w <= 0 || h <= 0) return null;
  const r = end === 'none' ? 0 : Math.min(4, w / 2, h / 2, end === 'top' || end === 'bottom' ? h : w);
  const [a, b, c, d] = { top: [r, r, 0, 0], right: [0, r, r, 0], bottom: [0, 0, r, r], left: [r, 0, 0, r], none: [0, 0, 0, 0] }[end];
  return <path fill={paint} d={`M${x + a},${y}H${x + w - b}q${b},0 ${b},${b}V${y + h - c}q0,${c} ${-c},${c}H${x + d}q${-d},0 ${-d},${-d}V${y + a}q0,${-a} ${a},${-a}Z`} />;
}

/** Compare amounts: single, grouped or stacked bars, upright or horizontal. */
export function BarChart({ series, labels, label, height = 200, format = plain, mode = 'grouped', orientation = 'vertical', className }: BarChartProps) {
  const flat = orientation === 'horizontal';
  return (
    <Frame {...{ series, labels, label, format, className }} draw={(w, shown, hover) => {
      const stacked = mode === 'stacked';
      const sums = labels.map((_, i) => series.reduce((n, s) => n + s.data[i], 0)), vals = stacked ? sums : series.flatMap(s => s.data);
      const { lo, hi, ticks } = scale(Math.min(0, ...vals), Math.max(0, ...vals));
      const n = labels.length, T = 8, maxLabel = Math.max(...labels.map(textWidth));
      const L = flat ? Math.min(maxLabel, w * 0.35) + 12 : Math.max(...ticks.map(t => textWidth(format(t)))) + 12;
      const R = flat ? textWidth(format(hi)) / 2 + 4 : 4;
      const perBar = stacked ? 1 : Math.max(1, shown.length);
      const ph = flat ? Math.max(n * (perBar * 14 + 12), 40) : height - T, pw = w - L - R;
      const band = (flat ? ph : pw) / n, thick = Math.min(flat ? 14 : 24, (band * 0.72) / perBar), group = thick * perBar;
      const pos = (v: number) => flat ? L + ((v - lo) / (hi - lo)) * pw : T + ph - ((v - lo) / (hi - lo)) * ph;
      const every = flat ? 1 : Math.max(1, Math.ceil((maxLabel + 8) / band));
      return {
        height: T + ph + 28,
        svg: <>
          {ticks.map(t => flat
            ? <g key={t}><line className={t === 0 ? 'ds-chart__base' : 'ds-chart__grid'} x1={pos(t)} x2={pos(t)} y1={T} y2={T + ph} /><text className="ds-chart__axis" x={pos(t)} y={T + ph + 20} textAnchor="middle">{format(t)}</text></g>
            : <g key={t}><line className={t === 0 ? 'ds-chart__base' : 'ds-chart__grid'} x1={L} x2={L + pw} y1={pos(t)} y2={pos(t)} /><text className="ds-chart__axis" x={L - 8} y={pos(t) + 4} textAnchor="end">{format(t)}</text></g>)}
          {labels.map((l, i) => {
            const mid = (flat ? T : L) + band * (i + 0.5);
            let at = 0;
            return (
              <g key={i}>
                {hover?.index === i && <rect className="ds-chart__band" {...(flat ? { x: L, y: mid - band / 2, width: pw, height: band } : { x: mid - band / 2, y: T, width: band, height: ph })} />}
                {shown.map((s, k) => {
                  const v = s.data[i], from = stacked ? at : 0, to = from + v; at = to;
                  const a = Math.min(pos(from), pos(to)), len = Math.abs(pos(to) - pos(from));
                  const gap = 2, off = mid - group / 2 + (stacked ? 0 : k * thick), size = thick - (perBar > 1 ? gap : 0), last = !stacked || k === shown.length - 1;
                  const cut = stacked && !last ? gap : 0;
                  return flat ? <Bar key={s.name} x={a} y={off} w={len - cut} h={size} end={last ? (v < 0 ? 'left' : 'right') : 'none'} paint={s.paint} />
                    : <Bar key={s.name} x={off} y={a + cut} w={size} h={len - cut} end={last ? (v < 0 ? 'bottom' : 'top') : 'none'} paint={s.paint} />;
                })}
                {i % every === 0 && (flat
                  ? <text className="ds-chart__axis" x={L - 8} y={mid + 4} textAnchor="end">{textWidth(l) > L - 8 ? `${l.slice(0, Math.floor((L - 20) / 6.6))}…` : l}</text>
                  : <text className="ds-chart__axis" x={mid} y={height + 20} textAnchor="middle">{l}</text>)}
              </g>
            );
          })}
        </>,
        pick: (px, py) => {
          const i = Math.floor(((flat ? py - T : px - L)) / band);
          if (i < 0 || i >= n) return null;
          const mid = (flat ? T : L) + band * (i + 0.5);
          return { index: i, x: flat ? Math.min(Math.max(px, L), w) : mid, y: flat ? mid : T + ph / 2, gap: flat ? 16 : band / 2 + 4 };
        },
      };
    }} />
  );
}
