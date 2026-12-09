import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": [
    { directory: '../src', files: 'app.stories.tsx', titlePrefix: 'Workspace' },
    { directory: '../src/components/catalog', files: '*.stories.tsx', titlePrefix: 'Fundamentos' },
    { directory: '../src/components/catalog/pages', files: '*.stories.tsx', titlePrefix: 'Catálogo' },
    { directory: '../src/components/ui', files: '*.stories.tsx', titlePrefix: 'Componentes' },
    { directory: '../src/components/patterns', files: '*.stories.tsx', titlePrefix: 'Padrões' },
    { directory: '../src/features', files: '**/*.stories.tsx', titlePrefix: 'Playground' }
  ],
  "addons": [
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite",
  core: { disableTelemetry: true }
});
