import type { Meta, StoryObj } from '@storybook/react-vite';
import { Status } from '../components/Table';
import { StateTable, notes } from './helpers';

const meta = {
  title: 'Components/Status',
  component: Status,
  args: { tone: 'positive', children: 'Active' },
  argTypes: { tone: { control: 'inline-radio', options: ['positive', 'negative', 'inactive'] }, children: { name: 'label', control: 'text' } },
  parameters: { docs: { description: { component: notes('A small badge that names the state of an item, usually in a table. Use one or two words.', 'Status') } } },
} satisfies Meta<typeof Status>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { parameters: { layout: 'centered' } };
export const AllStates: Story = {
  name: 'All states', tags: ['!dev'], parameters: { controls: { disable: true } },
  render: () => <StateTable cols={['Positive', 'Negative', 'Inactive']} rows={[{ label: 'Status', cells: [<Status>Active</Status>, <Status tone="negative">Declined</Status>, <Status tone="inactive">Inactive</Status>] }]} />,
};
