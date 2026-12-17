import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input, AssistiveMessage } from '../components/Field';
import { StateTable, notes, stateControl } from './helpers';

const meta = {
  title: 'Components/Input',
  component: Input,
  args: { label: 'Label', required: true, hint: 'More about this field', placeholder: 'Placeholder', defaultValue: '', message: 'info message', messageType: 'info', error: '', showCounter: true, leadingIcon: true, prefix: 'Prefix', suffix: 'Suffix', disabled: false, readOnly: false, className: 'default' },
  argTypes: {
    className: stateControl(['hover', 'focus']),
    messageType: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    error: { description: 'Error text. Type something to see the Error state.' },
    leadingIcon: { control: 'boolean' },
  },
  // remount when args change, so defaultValue and the counter update live
  render: args => <Input key={String(args.defaultValue)} {...args} error={args.error || undefined} />,
  decorators: [(S, c) => c.parameters.fullWidth ? <S /> : <div style={{ width: 240 }}><S /></div>],
  parameters: { docs: { description: { component: notes('Input takes a single line of text or numbers, like a name, email or password. It uses a real `<input>`, so all native attributes work (`type`, `inputMode`, `autoComplete`...).\n\n**Anatomy:** asterisk (required) · label · field description (info icon) · leading icon · prefix/suffix · placeholder · value · assistive message · symbol counter.', {
    decisions: [
      '**Placeholder, prefix, suffix and counter are Gray-56** instead of Gray-40. Contrast went from 2.8:1 to 4.9:1.',
      '**The Read-only background is Gray-04** instead of Gray-08, so grey text on it passes 4.5:1.',
      '**Success and Warning messages use darker colours**, Leaf Green 100 and Sun Orange 120. Contrast went from 3.2:1 to 5.0:1, and from 2.1:1 to 4.7:1.',
    ],
    issues: [
      '**Focus is only a 1px colour change**, which is easy to miss next to Hover.',
      '**Disabled fields still show a coloured info message.** It should look disabled too.',
    ],
  }) } } },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES: Array<[string, string]> = [['', 'Default'], ['is-hover', 'Hover'], ['is-focus', 'Focused'], ['error', 'Error'], ['disabled', 'Disabled'], ['readonly', 'Read-only']];
export const AllStates: Story = {
  name: 'All states',
  parameters: { controls: { disable: true }, fullWidth: true },
  render: () => <>
    <StateTable cols={['No value entered', 'Value entered']} rows={STATES.map(([st, l]) => ({ label: l, cells: [false, true].map(v => (
      <div style={{ width: 220 }}><Input label="Label" required hint="More about this field" leadingIcon prefix="Prefix" suffix="Suffix" placeholder="Placeholder" message="info message" showCounter
        defaultValue={v ? 'Value' : undefined} className={st.startsWith('is-') ? st : undefined} error={st === 'error' ? 'error message' : undefined} disabled={st === 'disabled'} readOnly={st === 'readonly'} /></div>)) }))} />
    <h3 style={{ font: '500 14px var(--font-family-sans)', margin: '32px 0 12px' }}>Assistive message types</h3>
    <div style={{ display: 'flex', gap: 32, fontSize: 11, lineHeight: '16px' }}>{(['info', 'success', 'error', 'warning'] as const).map(t => <AssistiveMessage key={t} type={t}>{t} message</AssistiveMessage>)}</div>
  </>,
};
