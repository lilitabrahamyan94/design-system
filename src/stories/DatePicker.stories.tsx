import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker } from '../components/DatePicker';
import { notes } from './helpers';

const meta = {
  title: 'Components/Date Picker',
  component: DatePicker,
  args: { mode: 'single' },
  argTypes: { mode: { control: 'inline-radio', options: ['single', 'range'] }, value: { table: { disable: true } }, range: { table: { disable: true } }, defaultValue: { table: { disable: true } }, defaultRange: { table: { disable: true } }, defaultMonth: { table: { disable: true } } },
  render: args => <DatePicker key={args.mode} {...args} defaultMonth={new Date(2025, 8, 1)} defaultValue={new Date(2025, 8, 16)} defaultRange={{ start: new Date(2025, 8, 16), end: new Date(2025, 9, 8) }} />,
  parameters: { docs: { description: { component: notes('Pick a single date, or a range across two months. In range mode, the first click sets the start and the second sets the end.', {
    decisions: [
      '**Weekday names are Gray-56** instead of Gray-40. Contrast went from 2.8:1 to 4.9:1.',
      '**The selected date is white** instead of Gray-08. Contrast went from 4.3:1 to 5.1:1.',
    ],
  }) } } },
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
