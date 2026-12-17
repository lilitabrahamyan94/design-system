import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarGroup } from '../components/Header';
import { StateTable, notes } from './helpers';

const people = ['Lia Adams', 'Maria Lopez', 'Daniel Owen', 'Sam Field', 'Nora Kent', 'Ivan Petrov', 'Emma Stone', 'Leo Brandt'].map(name => ({ name }));
const photo = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#bbe7f9"/><circle cx="16" cy="13" r="6" fill="#5a2882"/><ellipse cx="16" cy="30" rx="11" ry="9" fill="#5a2882"/></svg>');
const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Lia Adams', size: 'm' },
  argTypes: { size: { control: 'inline-radio', options: ['m', 's'] }, src: { control: 'text' } },
  parameters: { docs: { description: { component: notes('Shows a person: a photo, or initials on a coloured circle. Use `AvatarGroup` when several people share something. It shows the first 3 and then "+N".', {
    decisions: [
      '**The colour depends on the name,** so a person has the same colour on every page.',
      '**Avatars in a group overlap by 5px.** Figma uses 8px, which covers the initials.',
      '**All colours are dark enough for white text.** The light pink from Figma is not.',
    ],
  }) } } },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <>
    <StateTable cols={['Initials', 'Photo', 'Unknown user']} rows={(['m', 's'] as const).map(size => ({ label: size === 'm' ? 'M, 32px' : 'S, 24px', cells: [<Avatar size={size} name="Lia Adams" />, <Avatar size={size} name="Maria Lopez" src={photo} />, <Avatar size={size} />] }))} />
    <StateTable cols={['2 people', '3 people', '8 people']} rows={[{ label: 'Group', cells: [2, 3, 8].map(n => <AvatarGroup people={people.slice(0, n)} />) }]} />
  </>,
};
