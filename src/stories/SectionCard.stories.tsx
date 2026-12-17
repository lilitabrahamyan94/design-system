import type { Meta, StoryObj } from '@storybook/react-vite';
import { SectionCard } from '../components/Card';
import { StateTable, notes, stateControl } from './helpers';

const args = { title: 'Saved reports', description: 'Open the reports you set up before, or change their markets, dates and goals.', icon: 'section/saved-report-setups', disabled: false };
const meta = {
  title: 'Components/Section Card',
  component: SectionCard,
  args: { ...args, className: 'default', onInfoClick: () => {} },
  argTypes: { className: stateControl(['hover', 'focus']), icon: { control: 'select', options: ['section/saved-report-setups', 'section/media-report', 'section/finance', 'ui-32pt/placeholder'] }, onInfoClick: { control: false } },
  decorators: [S => <div style={{ maxWidth: 304 }}><S /></div>],
  parameters: { docs: { description: { component: notes('Section cards are entry points on a home page. Each one leads to a part of the app. The whole card is clickable.', {
    decisions: [
      '**The title is the real link or button.** Its click area covers the card, so screen readers hear one short name.',
      '**The info button is separate** and stays clickable on top of the card.',
      '**The shadow appears only on hover.** The kit asks to use elevation only for the element in focus.',
    ],
  }) } } },
} satisfies Meta<typeof SectionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } }, decorators: [S => <div style={{ width: 1200 }}><S /></div>],
  render: () => <StateTable cols={['Default', 'Hover', 'Disabled']} rows={[{ label: 'Section card', cells: ['', 'is-hover', 'disabled'].map(s => <div style={{ width: 304 }}><SectionCard {...args} onInfoClick={() => {}} className={s === 'is-hover' ? s : undefined} disabled={s === 'disabled'} /></div>) }]} />,
};
