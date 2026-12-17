import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../components/Card';
import { LineChart, type LineChartProps } from '../components/Chart';
import { notes } from './helpers';

const weeks = ['01 Sep', '08 Sep', '15 Sep', '22 Sep', '29 Sep', '06 Oct', '13 Oct', '20 Oct', '27 Oct', '03 Nov', '10 Nov', '17 Nov'];
const all = [
  { name: 'Instagram', data: [34, 33, 36, 35, 38, 37, 40, 39, 42, 41, 43, 44] },
  { name: 'YouTube', data: [30, 32, 31, 35, 33, 29, 28, 30, 27, 26, 28, 27] },
  { name: 'TikTok', data: [18, 19, 22, 21, 24, 26, 25, 29, 31, 30, 33, 35] },
  { name: 'Facebook', data: [25, 24, 25, 23, 24, 22, 23, 21, 20, 21, 19, 18] },
  { name: 'Pinterest', data: [12, 14, 13, 15, 14, 16, 15, 14, 16, 17, 15, 16] },
];
const pct = (v: number) => `${v}%`;
type Args = LineChartProps & { count: number };
const meta: Meta<Args> = {
  title: 'Components/Line Chart',
  component: LineChart,
  args: { label: 'View rate by week', labels: weeks, series: [], count: 3, height: 200, fitAxis: false, format: pct },
  argTypes: { count: { name: 'number of lines', control: { type: 'range', min: 1, max: 5, step: 1 }, table: { category: 'Preview' } }, height: { control: { type: 'range', min: 120, max: 400, step: 20 } }, series: { table: { disable: true } }, labels: { control: false }, format: { control: false } },
  render: ({ count, ...a }) => <div style={{ maxWidth: 800 }}><Card variant="secondary" title="View rate by week"><LineChart {...a} series={all.slice(0, count)} /></Card></div>,
  parameters: { docs: { description: { component: notes('Shows how numbers change over time. Place it in a secondary card: the card title says what the chart is about.\n\nMove the pointer over the chart to read the values. The eye button in the legend hides a line.', {
    decisions: [
      '**Colours go in a fixed order, 5 at most.** The order was tested for colour blindness. Figma has charts with 8 lines: split those into two charts.',
      '**Up to 4 lines have their name at the end,** so people don\'t need to match colours with the legend.',
      '**Every chart has a data table.** Screen readers and keyboard users get the exact numbers there.',
      '**The axis starts at 0.** Turn on `fitAxis` when small changes matter.',
    ],
    issues: ['**Sun Orange and Sky Blue are below 3:1 on white.** Names at the lines and the data table make up for it.'],
  }) } } },
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))', gap: 24 }}>
    {[1, 2, 3, 5].map(n => <Card key={n} variant="secondary" title={n === 1 ? 'One line' : `${n} lines`}><LineChart label={`${n} lines`} labels={weeks} series={all.slice(0, n)} format={pct} height={160} /></Card>)}
    <Card variant="secondary" title="Axis fitted to the data"><LineChart label="Fitted axis" labels={weeks} series={all.slice(0, 1)} format={pct} height={160} fitAxis /></Card>
  </div>,
};
