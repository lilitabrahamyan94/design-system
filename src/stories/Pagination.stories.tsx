import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Pagination, type PaginationProps } from '../components/Table';
import { StateTable, notes } from './helpers';

const Live = (p: Omit<PaginationProps, 'onChange'>) => { const [page, setPage] = useState(p.page); return <Pagination {...p} page={Math.min(page, p.pages)} onChange={setPage} />; };
const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  args: { pages: 12, page: 1, disabled: false, onChange: () => {} },
  argTypes: { pages: { control: { type: 'range', min: 1, max: 30 } }, page: { control: 'number' }, onChange: { control: false }, label: { description: 'Name read by screen readers, not visible on screen', control: false }, className: { table: { disable: true } } },
  render: a => <Live key={a.page} {...a} />,
  parameters: { docs: { description: { component: notes('Splits a long list into pages. Up to 7 pages are all visible. With more, the middle is shortened to "...".', 'Pagination') } } },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { parameters: { layout: 'centered' } };
export const AllStates: Story = {
  name: 'All states', tags: ['!dev'], parameters: { controls: { disable: true } },
  render: () => <StateTable cols={['Example']} rows={[['Few pages', { pages: 5, page: 2 }], ['First page', { pages: 12, page: 1 }], ['Middle', { pages: 12, page: 6 }], ['Last page', { pages: 12, page: 12 }], ['Disabled', { pages: 5, page: 2, disabled: true }]].map(([l, p]) => ({ label: l as string, cells: [<Live label={l as string} {...(p as PaginationProps)} />] }))} />,
};
