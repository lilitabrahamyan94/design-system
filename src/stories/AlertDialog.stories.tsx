import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../components/Button';
import { AlertDialog, type AlertDialogProps } from '../components/Overlay';
import { notes } from './helpers';

function Demo({ open: _open, onClose: _close, onConfirm: _confirm, ...args }: AlertDialogProps) {
  const [open, setOpen] = useState(false);
  return <><Button onClick={() => setOpen(true)}>Delete report</Button><AlertDialog {...args} open={open} onClose={() => setOpen(false)} onConfirm={() => setOpen(false)} /></>;
}
const args = { title: 'Delete this report?', children: 'People who have the link will lose access. You can\'t undo this.', confirmLabel: 'Delete', cancelLabel: 'Keep it' };
const meta = {
  title: 'Components/Alert Dialog',
  component: AlertDialog,
  args: { ...args, open: false, onClose: () => {}, onConfirm: () => {} },
  argTypes: { children: { name: 'text', control: 'text' }, open: { control: false }, onClose: { control: false }, onConfirm: { control: false }, inline: { table: { disable: true } } },
  render: a => <Demo {...a} />,
  parameters: { docs: { description: { component: notes('Interrupts the person to confirm an important decision. Called "Alert Message" in Figma. Ask a clear question in the title, say what will happen in the text, and name the buttons after the action: "Delete", not "OK".', {
    decisions: [
      '**There is no close icon.** The person has to choose one of the two buttons. Esc counts as cancel.',
      '**The warning icon is Sun Orange 120.** The Figma yellow is too light on the yellow background.',
    ],
  }) } } },
} satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
    <AlertDialog {...args} inline open onClose={() => {}} onConfirm={() => {}} />
    <AlertDialog inline open title="Leave without saving?" confirmLabel="Leave" cancelLabel="Stay" onClose={() => {}} onConfirm={() => {}} />
  </div>,
};
