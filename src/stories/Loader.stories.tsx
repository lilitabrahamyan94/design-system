import type { Meta, StoryObj } from '@storybook/react-vite';
import { Loader } from '../components/Message';
import { StateTable, notes } from './helpers';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  args: { value: 25, label: 'Loading report' },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
  decorators: [S => <div style={{ maxWidth: 640, padding: '24px 0' }}><p style={{ font: '400 12px var(--font-family-sans)', color: 'var(--color-gray-56)' }}>Loading report</p><S /></div>],
  parameters: { docs: { description: { component: notes('A thin 2px line for the top edge of a page, card or popup. Set `value` when you know the progress. Leave it out when you don\'t: the line then moves.', {
    decisions: ['**The moving line slows down** for people who turn on "reduce motion" in their system.'],
  }) } } },
} satisfies Meta<typeof Loader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <StateTable cols={['Example']} rows={[['Start, 0%', 0], ['25%', 25], ['Finished', 100], ['Unknown time', undefined]].map(([l, v]) => ({ label: l as string, cells: [<div style={{ width: 320, paddingTop: 8 }}><Loader value={v as number} label={l as string} /></div>] }))} />,
};
