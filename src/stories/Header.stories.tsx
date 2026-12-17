import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Header, type HeaderProps } from '../components/Header';
import { notes } from './helpers';

const Logo = () => <svg width="72" height="20" viewBox="0 0 72 20" role="img" aria-label="Your logo"><rect width="20" height="20" rx="6" fill="var(--color-electric-indigo-080)" /><circle cx="10" cy="10" r="4" fill="#fff" /><text x="27" y="15" fontSize="14" fontWeight="700" fill="var(--color-gray-96)" fontFamily="var(--font-family-sans)">LOGO</text></svg>;
const NAMES = ['Home', 'Reports', 'Campaigns', 'Audience', 'Budget', 'Library', 'Glossary', 'Settings', 'Exports', 'Archive'];
const nav = (n: number) => NAMES.slice(0, n).map(label => ({ id: label, label }));
const Live = (p: HeaderProps) => { const [c, setC] = useState('Home'); return <Header {...p} current={c} onNavigate={setC} />; };
type Args = HeaderProps & { count: number; apps: boolean; help: boolean };
const meta: Meta<Args> = {
  title: 'Components/Header',
  component: Header,
  args: { appName: 'Media reports', count: 5, apps: true, help: true, compactUser: false, logo: <Logo />, user: { name: 'Anna Smith' } },
  argTypes: {
    count: { name: 'number of menu items', control: { type: 'range', min: 0, max: 10, step: 1 }, table: { category: 'Preview' } }, apps: { name: 'all applications button', table: { category: 'Preview' } }, help: { name: 'help button', table: { category: 'Preview' } },
    logo: { control: false }, items: { table: { disable: true } }, current: { table: { disable: true } },
  },
  render: ({ count, apps, help, ...a }) => <Live {...a} items={nav(count)} onAppsClick={apps ? () => {} : undefined} onHelpClick={help ? () => {} : undefined} />,
  parameters: { layout: 'fullscreen', docs: { description: { component: notes('The main bar at the top of every page. From left to right: all applications, logo, application name, menu, help and account. The menu has up to 10 items and scrolls sideways on narrow screens.', {
    decisions: [
      '**The line under the open section is Electric Indigo.** Figma uses the old brand pink.',
      '**The logo is a slot.** Pass your own image, so the component works for any product.',
      '**Under 900px the names are hidden** and only the logo, menu and avatar stay.',
    ],
  }) } } },
};
export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: 'All states', parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24, padding: '24px 0', background: 'var(--color-gray-04)' }}>
    {[3, 5, 8].map(n => <Live key={n} logo={<Logo />} appName="Media reports" items={nav(n)} onAppsClick={() => {}} onHelpClick={() => {}} user={{ name: 'Anna Smith' }} compactUser={n === 8} />)}
    <Header logo={<Logo />} onHelpClick={() => {}} user={{}} />
  </div>,
};
