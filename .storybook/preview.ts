import type { Preview } from '@storybook/react-vite';
import type { ArgTypesEnhancer } from 'storybook/internal/types';
import '../src/styles/index.css';

/**
 * Puts every control in a "Properties" group, with "state" as its first row.
 * Storybook lists ungrouped controls before grouped ones, so every control
 * gets the group, and the argTypes are reordered so "state" comes first.
 */
const stateFirst: ArgTypesEnhancer = ({ argTypes, initialArgs }) => {
  const all = { ...argTypes };
  // args with no argType yet (e.g. native "disabled", "children") would be listed ungrouped, above "state"
  // Storybook's own inferArgTypes runs after this and moves args with no `type` to the top, so give each one a type
  for (const [key, value] of Object.entries(initialArgs ?? {})) {
    if (all[key]?.type) continue;
    const kind = typeof value === 'boolean' ? 'boolean' : typeof value === 'number' ? 'number' : typeof value === 'string' ? 'string' : 'object';
    const control = kind === 'string' ? 'text' : kind;
    all[key] = {
      name: key, control: { type: control }, ...all[key],
      type: kind === 'object' ? { name: 'object', value: {} } : { name: kind },
    } as (typeof all)[string];
  }
  const entries = Object.entries(all).map(([key, t]) =>
    [key, { ...t, table: { ...t.table, category: t.table?.category ?? 'Properties' } }] as const);
  const isState = ([, t]: (typeof entries)[number]) => t.name === 'state';
  return Object.fromEntries([...entries.filter(isState), ...entries.filter(e => !isState(e))]);
};
// run after Storybook has added the argTypes it infers from args
stateFirst.secondPass = true;

// Keep copied snippets clean: drop internal keys and props that equal their default.
const cleanSnippet = (code: string) =>
  code
    .replace(/\s+key=(?:"[^"]*"|\{[^}]*\})/g, '')
    .replace(/\s+\w+=\{(?:false|undefined)\}/g, '')
    .replace(/\s+\w+=""/g, '');

const preview: Preview = {
  argTypesEnhancers: [stateFirst],
  parameters: {
    docs: { source: { transform: cleanSnippet } },
    layout: 'padded',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: { test: 'todo' },
    backgrounds: { options: { papyrus: { name: 'Papyrus', value: '#fafafa' }, paper: { name: 'Paper', value: '#ffffff' } } },
  },
  initialGlobals: { backgrounds: { value: 'paper', grid: true } },
  tags: ['autodocs'],
};
export default preview;
