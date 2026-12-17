import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  framework: { name: '@storybook/react-vite', options: {} },
  features: { docgenServer: false },
  typescript: { reactDocgen: 'react-docgen-typescript' },
  storySorts: [{ order: ['Introduction', 'Foundations', ['Colors', 'Typography', 'Icons'], 'Components', ['Button', 'Button Group', 'Input', 'Text Area', 'Select', 'Toggle', 'Tabs', 'Checkbox', 'Radio', 'File Upload', 'Date Picker']] }],
};
export default config;
