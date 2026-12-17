import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import { Tooltip } from '../components/Overlay';
import { Icon } from '../icons';
import { notes } from './helpers';

const long = <>The average price is <b>$11.28</b>. It is above the market average, so the product stays a <b>premium brand</b>.</>;
const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: { content: 'Updated every Monday', size: 's', side: 'top', children: <Button variant="secondary">Hover or focus me</Button> },
  argTypes: { size: { control: 'inline-radio', options: ['s', 'l'] }, side: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] }, content: { control: 'text' }, children: { control: false }, icon: { control: false }, open: { control: 'boolean' }, actionLabel: { control: 'text' } },
  decorators: [S => <div style={{ display: 'grid', placeItems: 'center', minHeight: 220 }}><S /></div>],
  parameters: { docs: { description: { component: notes('Tooltips explain an element in a few words. **S** holds one short hint. **L** can have an icon, several lines and a button.\n\n**Keyboard:** opens on focus, closes on Esc.', {
    decisions: [
      '**The surface is Amethyst (#333333).** The kit keeps this dark surface for small elements that must stand out.',
      '**The shadow is neutral black.** The Figma shadow has a pink tint from the old brand colour.',
      '**The tooltip stays open when the pointer moves onto it,** so people can select text or press its button.',
    ],
    issues: ['**It doesn\'t change side by itself** near the edge of the screen. Pick a side with enough space.', '**Touch screens have no hover.** Don\'t hide important information in a tooltip.'],
  }) } } },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } }, decorators: [S => <div style={{ width: 900 }}><S /></div>],
  render: () => <div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', placeItems: 'center', height: 180 }}>
      {(['top', 'right', 'bottom', 'left'] as const).map(s => <Tooltip key={s} side={s} open content="Small tooltip"><Button variant="secondary" size="s">{s}</Button></Tooltip>)}
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', placeItems: 'end center', height: 260 }}>
      <Tooltip open content="Small tooltip with a button" actionLabel="Learn more"><Button variant="secondary" size="s">With a button</Button></Tooltip>
      <Tooltip open size="l" icon={<Icon name="ui-24pt/ai" />} content={long} actionLabel="Show sources"><Button variant="secondary" size="s">Large</Button></Tooltip>
    </div>
  </div>,
};
