import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextArea } from '../components/Field';
import { StateTable, stateControl, notes } from './helpers';

const meta = {
  title: 'Components/Text Area',
  component: TextArea,
  args: { label: 'Label', required: true, hint: 'More about this field', placeholder: 'Placeholder', defaultValue: '', message: 'info message', messageType: 'info', error: '', showCounter: true, leadingIcon: true, disabled: false, readOnly: false, className: 'default' },
  argTypes: { className: stateControl(['hover', 'focus']), messageType: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] }, leadingIcon: { control: 'boolean' } },
  render: args => <TextArea key={String(args.defaultValue)} {...args} error={args.error || undefined} />,
  decorators: [(S, c) => c.parameters.fullWidth ? <S /> : <div style={{ width: 240 }}><S /></div>],
  parameters: { docs: { description: { component: notes('Text Area takes longer, multi-line text, like comments, descriptions or messages. It shares the label, messages and states of Input.', 'TextArea') } } },
} satisfies Meta<typeof TextArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { parameters: { layout: 'centered' } };
const STATES: Array<[string, string]> = [['', 'Default'], ['is-hover', 'Hover'], ['is-focus', 'Focused'], ['error', 'Error'], ['disabled', 'Disabled'], ['readonly', 'Read-only']];
export const AllStates: Story = {
  name: 'All states', tags: ['!dev'], parameters: { controls: { disable: true }, fullWidth: true },
  render: () => <StateTable cols={['No text entered', 'Text entered']} rows={STATES.map(([st, l]) => ({ label: l, cells: [false, true].map(v => (
    <div style={{ width: 220 }}><TextArea label="Label" required hint="More about this field" leadingIcon placeholder="Placeholder" message="info message" showCounter
      defaultValue={v ? 'Text' : undefined} className={st.startsWith('is-') ? st : undefined} error={st === 'error' ? 'error message' : undefined} disabled={st === 'disabled'} readOnly={st === 'readonly'} /></div>)) }))} />,
};
