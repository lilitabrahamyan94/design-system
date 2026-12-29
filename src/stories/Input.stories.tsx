import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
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
  parameters: { docs: { description: { component: notes('Input takes a single line of text or numbers, like a name, email or password. It uses a real `<input>`, so all native attributes work (`type`, `inputMode`, `autoComplete`...).\n\n**Anatomy:** asterisk (required) · label · field description (info icon) · leading icon · prefix/suffix · placeholder · value · assistive message · symbol counter.', 'Input') } } },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { parameters: { layout: 'centered' } };

/** A disabled field greys out its assistive message, counter and hint icon too. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Value' },
  parameters: { layout: 'centered' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeDisabled();
    await expect(canvas.getByText('info message').closest('.field__msg')).toHaveClass('field__msg--disabled');
  },
};

/** The hint opens in a Tooltip on hover or keyboard focus of the info icon, and closes on Esc. */
export const Hint: Story = {
  args: { hint: 'Used to sign in and for receipts' },
  parameters: { layout: 'centered' },
  decorators: [S => <div style={{ paddingTop: 48 }}><S /></div>],
  play: async ({ canvas, userEvent }) => {
    const icon = canvas.getByRole('button', { name: 'About Label' });
    await userEvent.hover(icon);
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Used to sign in and for receipts');
    await userEvent.unhover(icon);
    await expect(canvas.queryByRole('tooltip')).not.toBeInTheDocument();
    await userEvent.tab();
    await expect(document.activeElement).toBe(icon);
    await expect(canvas.getByRole('tooltip')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(canvas.queryByRole('tooltip')).not.toBeInTheDocument();
  },
};

const STATES: Array<[string, string]> = [['', 'Default'], ['is-hover', 'Hover'], ['is-focus', 'Focused'], ['error', 'Error'], ['disabled', 'Disabled'], ['readonly', 'Read-only']];
export const AllStates: Story = {
  name: 'All states', tags: ['!dev'],
  parameters: { controls: { disable: true }, fullWidth: true },
  render: () => <>
    <StateTable cols={['No value entered', 'Value entered']} rows={STATES.map(([st, l]) => ({ label: l, cells: [false, true].map(v => (
      <div style={{ width: 220 }}><Input label="Label" required hint="More about this field" leadingIcon prefix="Prefix" suffix="Suffix" placeholder="Placeholder" message="info message" showCounter
        defaultValue={v ? 'Value' : undefined} className={st.startsWith('is-') ? st : undefined} error={st === 'error' ? 'error message' : undefined} disabled={st === 'disabled'} readOnly={st === 'readonly'} /></div>)) }))} />
    <h3 style={{ font: '500 14px var(--font-family-sans)', margin: '32px 0 12px' }}>Assistive message types</h3>
    <div style={{ display: 'flex', gap: 32, fontSize: 11, lineHeight: '16px' }}>{(['info', 'success', 'error', 'warning'] as const).map(t => <AssistiveMessage key={t} type={t}>{t} message</AssistiveMessage>)}<AssistiveMessage disabled>disabled message</AssistiveMessage></div>
  </>,
};
