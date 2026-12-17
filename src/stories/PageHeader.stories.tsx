import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ButtonGroup } from '../components/Button';
import { PageHeader } from '../components/Header';
import { notes } from './helpers';

const one = <Button variant="secondary" leadingIcon>Share</Button>;
const three = <ButtonGroup><Button variant="secondary" leadingIcon>Edit</Button><Button variant="secondary" leadingIcon>Download</Button>{one}</ButtonGroup>;
const meta = {
  title: 'Components/Page Header',
  component: PageHeader,
  args: { title: 'Spring campaign report', subtitle: <a href="#reports">Saved reports</a>, onBack: () => {}, actions: three },
  argTypes: { subtitle: { control: false }, onBack: { control: false }, actions: { control: 'inline-radio', options: ['three buttons', 'one button', 'none'], mapping: { 'three buttons': three, 'one button': one, none: undefined } } },
  parameters: { layout: 'fullscreen', docs: { description: { component: notes('Shows where the person is: the title of the page, a way back, and the page actions. It sits right under the Header. Called "Secondary Heading" in Figma.', {
    decisions: [
      '**The title is the only H1 on the page.**',
      '**The subtitle is plain text or a link** to the parent page. Links are Electric Indigo.',
    ],
  }) } } },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'grid', gap: 24, padding: '24px 0' }}>
    <PageHeader title="Back button, link and actions" subtitle={<a href="#reports">Saved reports</a>} onBack={() => {}} actions={three} />
    <PageHeader title="Plain subtitle and one action" subtitle="Updated today" onBack={() => {}} actions={one} />
    <PageHeader title="Title only" />
  </div>,
};
