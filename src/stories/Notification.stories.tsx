import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import { Notification } from '../components/Message';
import { notes } from './helpers';

const actions = <><Button variant="secondary" size="s">Review</Button><Button variant="secondary" size="s">Dismiss</Button></>;
const text = 'Financial data will be shown in the report, whatever products you select.';
const meta = {
  title: 'Components/Notification',
  component: Notification,
  args: { type: 'info', children: text, actions },
  argTypes: { type: { control: 'inline-radio', options: ['info', 'error', 'warning', 'success'] }, children: { name: 'message', control: 'text' }, actions: { control: 'inline-radio', options: ['two buttons', 'none'], mapping: { 'two buttons': actions, none: undefined } } },
  decorators: [S => <div style={{ maxWidth: 832 }}><S /></div>],
  parameters: { docs: { description: { component: notes('Notifications stay on the page until the situation changes or the person acts.\n\n**Info**: general updates. **Error**: something failed or needs a fix. **Warning**: needs attention before it becomes a problem. **Success**: an action that the person started is complete.', 'Notification') } } },
} satisfies Meta<typeof Notification>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { parameters: { layout: 'centered' } };
export const AllStates: Story = {
  name: 'All states', tags: ['!dev'], parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'grid', gap: 16 }}>{(['info', 'error', 'warning', 'success'] as const).map(t => <Notification key={t} type={t} actions={actions}>{text}</Notification>)}
    <Notification type="info">Without buttons. The message can take several lines, and the icon stays at the top next to the first line of the text. The height depends on the content.</Notification></div>,
};
