import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Card } from '../components/Card';
import { BarChart, ChartLegend, type BarChartProps } from '../components/Chart';
import { StateTable, notes } from './helpers';

const months = ['July', 'August', 'September', 'October', 'November'];
const all = [
  { name: 'Online', data: [32, 38, 35, 44, 51] }, { name: 'Stores', data: [48, 45, 46, 41, 39] },
  { name: 'Partners', data: [14, 18, 16, 21, 24] }, { name: 'Wholesale', data: [20, 17, 22, 19, 23] }, { name: 'Other', data: [6, 8, 7, 9, 8] },
];
const top = ['United Kingdom', 'Germany', 'France', 'Italy', 'Spain', 'Poland', 'Armenia'];
const money = (v: number) => `$${v}k`;
type Args = BarChartProps & { count: number };
const meta: Meta<Args> = {
  title: 'Components/Bar Chart',
  component: BarChart,
  args: { label: 'Sales by month', labels: months, series: [], count: 3, mode: 'grouped', orientation: 'vertical', height: 200, format: money },
  argTypes: { mode: { control: 'inline-radio', options: ['grouped', 'stacked'] }, orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] }, count: { name: 'number of series', control: { type: 'range', min: 1, max: 5, step: 1 }, table: { category: 'Preview' } }, height: { control: { type: 'range', min: 120, max: 400, step: 20 } }, series: { table: { disable: true } }, labels: { control: false }, format: { control: false } },
  render: ({ count, ...a }) => <div style={{ maxWidth: 800 }}><Card variant="secondary" title="Sales by month"><BarChart {...a} series={all.slice(0, count)} /></Card></div>,
  parameters: { docs: { description: { component: notes('Compares amounts. **Grouped** bars compare series side by side. **Stacked** bars show the parts of a whole. **Horizontal** bars work best for rankings and long names.\n\nThe legend chips are also a component: `ChartLegend`. They come in two sizes, and can hide or remove a series.', {
    decisions: [
      '**Bars always start at 0.** A cut axis makes small differences look big.',
      '**There is a 2px gap between neighbours,** so colours don\'t touch.',
      '**Colours are the same as in the Line Chart,** in the same order.',
    ],
    issues: ['**Sun Orange and Sky Blue are below 3:1 on white.** The legend and the data table make up for it.'],
  }) } } },
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};

function Legend() {
  const [hidden, setHidden] = useState(['Stores']);
  const [list, setList] = useState(['Online', 'Stores', 'Partners']);
  const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)'], names = ['Online', 'Stores', 'Partners'];
  return <StateTable cols={['Names only', 'With hide and remove']} rows={(['s', 'm'] as const).map(size => ({ label: size === 's' ? 'S, 24px' : 'M, 32px', cells: [
    <ChartLegend size={size} items={names.map((name, i) => ({ name, color: colors[i] }))} />,
    <ChartLegend size={size} items={list.map(name => ({ name, color: colors[names.indexOf(name)], hidden: hidden.includes(name) }))} onToggle={n => setHidden(h => h.includes(n) ? h.filter(x => x !== n) : [...h, n])} onRemove={n => setList(l => l.filter(x => x !== n))} />,
  ] }))} />;
}
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))', gap: 24 }}>
      <Card variant="secondary" title="Single"><BarChart label="Single" labels={months} series={all.slice(0, 1)} format={money} height={160} /></Card>
      <Card variant="secondary" title="Grouped"><BarChart label="Grouped" labels={months} series={all.slice(0, 2)} format={money} height={160} /></Card>
      <Card variant="secondary" title="Grouped, 4 series"><BarChart label="Grouped, 4 series" labels={months} series={all.slice(0, 4)} format={money} height={160} /></Card>
      <Card variant="secondary" title="Stacked"><BarChart label="Stacked" labels={months} series={all.slice(0, 4)} format={money} height={160} mode="stacked" /></Card>
      <Card variant="secondary" title="Horizontal"><BarChart label="Horizontal" labels={top} series={[{ name: 'Sales', data: [96, 94, 88, 87, 76, 68, 12] }]} format={money} orientation="horizontal" /></Card>
      <Card variant="secondary" title="Horizontal, stacked"><BarChart label="Horizontal, stacked" labels={months} series={all.slice(0, 3)} format={money} orientation="horizontal" mode="stacked" /></Card>
    </div>
    <h3 style={{ font: '500 14px var(--font-family-sans)', margin: '32px 0 12px' }}>Legend chips</h3>
    <Legend />
  </>,
};
