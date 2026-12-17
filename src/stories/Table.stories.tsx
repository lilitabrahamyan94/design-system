import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Sparkline, Status, Table, type Column } from '../components/Table';
import { Icon } from '../icons';
import { notes } from './helpers';

type Ad = { id: string; placement: string; format: string; impressions: number; cpm: number; status: 'Active' | 'Declined' | 'Inactive'; trend: number[] };
const ads: Ad[] = [
  { id: '1', placement: 'Explore', format: 'Video', impressions: 43134, cpm: 1.63, status: 'Active', trend: [2, 3, 2, 4, 4, 5, 4, 6, 5, 7] },
  { id: '2', placement: 'Story', format: 'Image', impressions: 94, cpm: 1.31, status: 'Declined', trend: [7, 6, 6, 5, 6, 5, 4, 4, 3, 1] },
  { id: '3', placement: 'Reel', format: 'Video', impressions: 231, cpm: 1.34, status: 'Active', trend: [2, 2, 3, 3, 4, 4, 5, 5, 6, 6] },
  { id: '4', placement: 'Reel long', format: 'Video', impressions: 8245, cpm: 1.35, status: 'Inactive', trend: [3, 6, 2, 5, 4, 5, 3, 5, 3, 6] },
  { id: '5', placement: 'Feed', format: 'Image', impressions: 134513, cpm: 1.36, status: 'Active', trend: [1, 2, 3, 3, 3, 4, 5, 5, 6, 7] },
];
const tone = { Active: 'positive', Declined: 'negative', Inactive: 'inactive' } as const;
const trend = { Active: ['positive', 'Going up'], Declined: ['negative', 'Going down'], Inactive: ['neutral', 'No clear direction'] } as const;
const columns: Column<Ad>[] = [
  { key: 'placement', label: 'Placement', sortable: true, width: 140 },
  { key: 'format', label: 'Format', onFilter: () => {}, width: 110 },
  { key: 'impressions', label: 'Impressions', align: 'right', sortable: true, width: 130 },
  { key: 'cpm', label: 'CPM', align: 'right', sortable: true, render: r => `£${r.cpm}` },
  { key: 'status', label: 'Status', render: r => <Status tone={tone[r.status]}>{r.status}</Status> },
  { key: 'trend', label: 'Trend', width: 120, render: r => <Sparkline data={r.trend} tone={trend[r.status][0]} label={trend[r.status][1]} /> },
  { key: 'download', label: 'Download', hideLabel: true, align: 'center', width: 40, render: r => <button type="button" className="ds-table__tool" aria-label={`Download ${r.placement}`}><Icon name="ui-16pt/download" /></button> },
];
type Args = { selectable: boolean; highlight: boolean; totalRow: boolean; categories: boolean; stickyFirstColumn: boolean; noData: boolean };
const meta: Meta<Args> = {
  title: 'Components/Table',
  component: Table as never,
  args: { selectable: false, highlight: false, totalRow: true, categories: false, stickyFirstColumn: false, noData: false },
  argTypes: {
    highlight: { name: 'highlight a row', table: { category: 'Preview' } }, totalRow: { name: 'total row', table: { category: 'Preview' } },
    categories: { name: 'category rows', table: { category: 'Preview' } }, noData: { name: 'no data', table: { category: 'Preview' } },
  },
  render: a => <Card variant="secondary" title="Placements" flush actions={<Button variant="tertiary" size="s" leadingIcon={<Icon name="ui-16pt/download" />}>Download</Button>}>
    <Table<Ad> label="Placements" columns={columns} rows={a.noData ? [] : ads} selectable={a.selectable} stickyFirstColumn={a.stickyFirstColumn} highlighted={a.highlight ? ['3'] : []} groupBy={a.categories ? 'format' : undefined}
      total={a.totalRow ? { placement: 'Total', impressions: ads.reduce((n, r) => n + r.impressions, 0).toLocaleString('en-US') } : undefined} /></Card>,
  parameters: { docs: { description: { component: notes('Tables show a lot of data so people can scan and compare it. Always place a table in a **secondary card**: the card title names the data, and the buttons on the right change it.\n\nText goes to the left, numbers to the right. Cells can hold a link, a Status, a Sparkline or an action.', {
    decisions: [
      '**The highlighted row is Electric Indigo at 8%** with semibold text. Figma uses the old brand pink.',
      '**Sorting shows one arrow.** It turns indigo on the sorted column and flips for descending order.',
      '**Inline editing starts with a double click or Enter.** Enter saves, Esc cancels.',
      '**"Positive" text in the status badge is a darker green.** Leaf Green 100 is only 4:1 on its own tint.',
    ],
    issues: ['**There is no loading of very long lists.** For hundreds of rows, add Pagination under the card.'],
  }) } } },
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};

const simple: Column<Ad>[] = columns.slice(0, 4);
function Editable() {
  const [rows, setRows] = useState(ads);
  return <Table<Ad> label="Editable placements" columns={simple.map((c, i) => i < 2 ? { ...c, editable: true } : c)} rows={rows} onEdit={(id, key, v) => setRows(rs => rs.map(r => r.id === id ? { ...r, [key]: v } : r))} />;
}
const wide = Array.from({ length: 12 }, (_, i) => ({ key: `m${i}`, label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i], align: 'right' as const, width: 90, render: (r: Ad) => { const v = ((r.impressions * 7 + (i + 3) * (Number(r.id) + 12) * 5) % 97) / 10 - 4; return <span className={v < 0 ? 'ds-value--negative' : 'ds-value--positive'}>{v > 0 && '+'}{v.toFixed(1)}%</span>; } }));
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24, maxWidth: 860 }}>
    <Card variant="secondary" title="All cell types, with selection" flush><Table<Ad> label="Cell types" columns={columns} rows={ads} selectable selected={['2']} defaultSort={{ key: 'impressions', dir: 'desc' }} /></Card>
    <Card variant="secondary" title="Category rows, a highlighted row and a total row" flush><Table<Ad> label="Categories" columns={simple} rows={ads} groupBy="format" highlighted={['3']} total={{ placement: 'Total', impressions: '186,217', cpm: '£1.40' }} /></Card>
    <Card variant="secondary" title="Inline editing: double click a placement or format" flush><Editable /></Card>
    <Card variant="secondary" title="Fixed first column: scroll sideways" flush><Table<Ad> label="Change by month" columns={[columns[0], ...wide]} rows={ads} stickyFirstColumn /></Card>
    <Card variant="secondary" title="No data" flush><Table<Ad> label="Empty table" columns={simple} rows={[]} /></Card>
  </div>,
};
