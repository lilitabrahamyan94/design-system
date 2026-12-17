import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Menu, type MenuItem } from '../components/Overlay';
import { notes } from './helpers';

const items: MenuItem[] = [
  { id: 'edit', label: 'Edit', icon: 'ui-16pt/edit' }, { id: 'download', label: 'Download', icon: 'ui-16pt/download' }, { id: 'pin', label: 'Pin', icon: 'ui-16pt/pin' }, { id: 'settings', label: 'Settings', icon: 'ui-16pt/settings', disabled: true },
  { id: 'trash', label: 'Delete', icon: 'ui-16pt/trash', danger: true, group: 'Be careful' },
];
const meta = {
  title: 'Components/Menu',
  component: Menu,
  args: { items, label: 'Report actions' },
  argTypes: { items: { control: 'object' } },
  parameters: { docs: { description: { component: notes('The list of actions that opens from a button or a split button. Called "Button Dropdown" in Figma. Use groups when there are more than 5 or 6 actions. For choosing a value in a form, use Select.\n\n**Keyboard:** ↑/↓, Home, End, Enter. Esc closes.', {
    decisions: [
      '**The selected item is Electric Indigo 020.** Figma uses the old light blue.',
      '**Group names are #ADADAD.** Figma uses #707070, which is 2.6:1 on the dark surface.',
    ],
  }) } } },
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function Live() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); btn.current?.querySelector<HTMLButtonElement>('.btn__menu')?.focus(); };
  return <div ref={btn} style={{ position: 'relative', height: 290 }}>
    <Button menu menuLabel="Report actions" onMenuClick={() => setOpen(!open)}>Open report</Button>
    {open && <div style={{ position: 'absolute', top: 40, left: 0 }}><Menu autoFocus items={items} label="Report actions" onSelect={close} onClose={close} /></div>}
  </div>;
}
const langs: MenuItem[] = [{ id: 'en', label: 'English', selected: true }, { id: 'hy', label: 'Armenian', selected: false }, { id: 'ru', label: 'Russian', selected: false }];
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
    <Menu items={items} label="Actions" /><Menu items={langs} label="Language" />
    <div><h3 style={{ font: '500 14px var(--font-family-sans)', margin: '0 0 12px' }}>Try it: press the arrow</h3><Live /></div>
  </div>,
};
