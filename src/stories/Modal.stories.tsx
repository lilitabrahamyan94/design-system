import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, ButtonGroup } from '../components/Button';
import { Input, Select } from '../components/Field';
import { Modal, type ModalProps } from '../components/Overlay';
import { notes } from './helpers';

const footer = <ButtonGroup><Button variant="secondary">Cancel</Button><Button>Save</Button></ButtonGroup>;
type Args = ModalProps & { back: boolean };
function Demo({ back, open: _open, onClose: _close, ...args }: Args) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <Button onClick={() => setOpen(true)}>Open the popup</Button>
    <Modal {...args} open={open} onClose={close} onBack={back ? close : undefined} footer={<ButtonGroup><Button variant="secondary" onClick={close}>Cancel</Button><Button onClick={close}>Save</Button></ButtonGroup>}>
      <div style={{ display: 'grid', gap: 12 }}><Select label="Document format" placeholder="Choose a format" required options={['PDF', 'PowerPoint', 'Excel']} /><Input label="Title for document" required defaultValue="Monthly report" /></div>
    </Modal>
  </>;
}
const meta: Meta<Args> = {
  title: 'Components/Modal',
  component: Modal,
  args: { size: 's', title: 'Download', back: false, open: false, onClose: () => {} },
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 's', 'm', 'l'] }, back: { name: 'back button', table: { category: 'Preview' } },
    open: { control: false }, onClose: { control: false }, inline: { table: { disable: true } }, children: { control: false }, footer: { control: false }, search: { control: false },
  },
  render: args => <Demo {...args} />,
  parameters: { docs: { description: { component: notes('A popup window for a focused task: upload a file, fill in a short form, pick from a list. Put the main action on the right. Add **Back** only when the popup has several steps.\n\n**Keyboard:** focus stays inside, Esc closes.', {
    decisions: [
      '**It uses the native `<dialog>` element.** The browser blocks the page behind and returns focus after closing.',
      '**Sizes set the width and the minimum height.** Long content scrolls, and the title and buttons stay in place.',
      '**The background is Gray 80 at 16%,** as in the kit.',
    ],
  }) } } },
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
const sizes = { xs: 'Extra small, 320', s: 'Small, 480', m: 'Medium, 640', l: 'Large, 960' };
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'grid', gap: 24 }}>
    {(['xs', 's', 'm', 'l'] as const).map(s => <Modal key={s} inline open size={s} title={sizes[s]} onClose={() => {}} onBack={() => {}} footer={<Button>Next</Button>}>Content goes here.</Modal>)}
    <Modal inline open size="xs" title="With search" onClose={() => {}} search={<Input label="Search" placeholder="Type a name" />} footer={footer}>The search stays in place while the list scrolls.</Modal>
  </div>,
};
