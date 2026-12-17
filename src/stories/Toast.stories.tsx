import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, ButtonGroup } from '../components/Button';
import { Toast, ToastRegion, type MessageTone } from '../components/Message';
import { Icon } from '../icons';
import { StateTable, notes } from './helpers';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  args: { type: 'success', title: 'The report setup has been saved', children: 'You can manage it on the "Saved reports" page.', onClose: () => {} },
  argTypes: { type: { control: 'inline-radio', options: ['success', 'info', 'warning', 'error'] }, children: { name: 'subtext', control: 'text' }, icon: { control: false }, duration: { control: 'number' } },
  parameters: { docs: { description: { component: notes('Toasts confirm a change or report an error, then go away. They are 320px wide and the height depends on the text. Put them in a `ToastRegion`: it stacks them in the top right corner.', {
    decisions: [
      '**The timer stops while the pointer or focus is on the toast,** so nobody has to read in a hurry.',
      '**Errors are announced at once** by screen readers. Other types wait until the person is idle.',
      '**The warning icon is Sun Orange 120.** The Figma orange is about 2:1 on white.',
    ],
    issues: ['**Don\'t put important actions in a toast.** It disappears. Use a Notification or an Alert Dialog.'],
  }) } } },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function Live() {
  const [list, setList] = useState<Array<{ id: number; type: MessageTone }>>([]);
  const add = (type: MessageTone) => setList(l => [...l, { id: (l.at(-1)?.id ?? 0) + 1, type }]);
  const text = { success: 'The report has been saved', info: 'New data is available', warning: 'The report is out of date', error: 'The report could not be saved' };
  return <>
    <ButtonGroup aria-label="Show a toast">{(['success', 'info', 'warning', 'error'] as const).map(t => <Button key={t} variant="secondary" onClick={() => add(t)}>Show {t}</Button>)}</ButtonGroup>
    <ToastRegion>{list.map(t => <Toast key={t.id} type={t.type} title={text[t.type]} duration={5000} onClose={() => setList(l => l.filter(x => x.id !== t.id))} />)}</ToastRegion>
  </>;
}
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <>
    <StateTable cols={['With subtext', 'Title only']} rows={[...(['success', 'info', 'error', 'warning'] as const).map(t => ({ label: t[0].toUpperCase() + t.slice(1), cells: [true, false].map(s => <div style={{ width: 320 }}><Toast type={t} title="Title goes here" onClose={() => {}}>{s && 'New features have been added to the dashboard. The message can be longer than one line.'}</Toast></div>) })),
      { label: 'Custom icon', cells: [<div style={{ width: 320 }}><Toast title="Your file is ready" icon={<Icon name="ui-24pt/ppt" />} onClose={() => {}}>Q3 results.pptx, 2.4 MB</Toast></div>] }]} />
    <h3 style={{ font: '500 14px var(--font-family-sans)', margin: '32px 0 12px' }}>Try it: closes after 5 seconds</h3>
    <Live />
  </>,
};
