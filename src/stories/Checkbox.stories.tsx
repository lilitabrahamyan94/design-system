import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox } from '../components/Choice';
import { StateTable, notes, stateControl } from './helpers';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: 'Label', defaultChecked: false, indeterminate: false, disabled: false, className: 'default' },
  argTypes: { className: stateControl(['hover']), defaultChecked: { name: 'checked' }, indeterminate: { name: 'partly selected' } },
  render: args => <Checkbox key={String(args.defaultChecked)} {...args} />,
  parameters: { docs: { description: { component: notes('Use checkboxes to pick any number of options, or to confirm a single statement. `indeterminate` shows the dash for a select-all checkbox when only some items are selected.', {
    decisions: [
      '**The checked border uses the Checkbox/Stroke token** (#C2C2C2), the same as the unchecked one. Figma has a separate hard-coded grey.',
    ],
    issues: [
      '**The border is 1.8:1 on white.** WCAG asks for 3:1 for control borders.',
    ],
  }) } } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function SelectAll() {
  const regions = ['EMEA', 'APAC', 'Americas'];
  const [on, setOn] = useState<string[]>(['EMEA', 'Americas']);
  const all = on.length === regions.length;
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <Checkbox label="All regions" checked={all} indeterminate={!all && on.length > 0} onChange={() => setOn(all ? [] : regions)} />
      <div style={{ display: 'grid', gap: 10, paddingLeft: 24 }}>{regions.map(r => <Checkbox key={r} label={r} checked={on.includes(r)} onChange={() => setOn(o => o.includes(r) ? o.filter(x => x !== r) : [...o, r])} />)}</div>
    </div>
  );
}
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <>
    <StateTable cols={['Default', 'Hover', 'Disabled']} rows={[['Unchecked', {}], ['Checked', { defaultChecked: true }], ['Partly selected', { indeterminate: true }]].map(([l, p]) => ({ label: l as string, cells: ['', 'is-hover', 'disabled'].map(st => <Checkbox aria-label={`${l} ${st || 'default'}`} {...(p as object)} disabled={st === 'disabled'} className={st === 'is-hover' ? st : undefined} />) }))} />
    <h3 style={{ font: '500 14px var(--font-family-sans)', margin: '32px 0 12px' }}>Select all (live)</h3>
    <SelectAll />
  </>,
};
