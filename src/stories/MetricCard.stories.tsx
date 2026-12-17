import type { Meta, StoryObj } from '@storybook/react-vite';
import { MetricCard, type Metric, type MetricCardProps } from '../components/Card';
import { StateTable, notes } from './helpers';

const data: Metric[] = [
  { value: '$91,320', description: 'Budget' }, { value: '+12%', description: 'Reach', tone: 'positive' },
  { value: '-40%', description: 'Cost per click', tone: 'negative' }, { value: '3.1M', description: 'Impressions' },
];
type Args = MetricCardProps & { count: number; dot: 'none' | 'positive' | 'negative' | 'warning' };
const dots = { positive: 'On track', negative: 'Below target', warning: 'Needs attention' };
const meta: Meta<Args> = {
  title: 'Components/Metric Card',
  component: MetricCard,
  args: { title: 'Campaign result', size: 'large', count: 2, dot: 'positive', metrics: [] },
  argTypes: {
    size: { control: 'inline-radio', options: ['large', 'compact'] },
    count: { name: 'number of metrics', control: { type: 'range', min: 1, max: 4, step: 1 }, table: { category: 'Preview' } },
    dot: { name: 'indicator', control: 'inline-radio', options: ['none', 'positive', 'negative', 'warning'], table: { category: 'Preview' } },
    metrics: { table: { disable: true } }, indicator: { table: { disable: true } },
    columns: { control: 'inline-radio', options: ['auto', '2'], mapping: { auto: undefined, 2: 2 } },
  },
  render: ({ count, dot, ...a }) => <div style={{ width: count === 1 ? 212 : 440 }}><MetricCard {...a} metrics={data.slice(0, count)} indicator={dot === 'none' ? undefined : { tone: dot, label: dots[dot] }} /></div>,
  parameters: { docs: { description: { component: notes('Metric cards show 1 to 4 key numbers under one title. Use **large** for the main numbers of a page and **compact** inside a secondary card. Four numbers can also sit in a 2x2 grid.', {
    decisions: [
      '**Colour only means good or bad news.** Figma shows every value in red. Here a number is black until you set the tone.',
      '**The dot always has a text meaning,** for screen readers and as a tooltip. Colour alone is not enough.',
    ],
  }) } } },
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <StateTable cols={['Large', 'Compact']} rows={[1, 2, 3, 4, 5].map(n => ({ label: n === 5 ? '2x2' : String(n), cells: (['large', 'compact'] as const).map(size => (
    <div style={{ width: n === 1 ? 212 : 440 }}><MetricCard title="Campaign result" size={size} metrics={data.slice(0, Math.min(n, 4))} columns={n === 5 ? 2 : undefined} indicator={{ tone: 'positive', label: 'On track' }} /></div>)) }))} />,
};
