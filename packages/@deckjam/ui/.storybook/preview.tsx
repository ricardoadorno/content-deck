import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { useLayoutEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { applyTheme } from '../src/lib/theme'
import type { Theme } from '../src/lib/theme'
import { createToastManager, Toaster } from '../src/components/ui/toast'
import '../src/index.css'

function ThemePreview({ theme, children }: { theme: Theme; children: ReactNode }) {
  const [toastManager] = useState(createToastManager)
  useLayoutEffect(() => {
    document.documentElement.lang = 'pt-BR'
    applyTheme(theme)
  }, [theme])
  return <Toaster toastManager={toastManager}>{children}</Toaster>
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Tema da interface',
      toolbar: {
        title: 'Tema',
        icon: 'circlehollow',
        items: [{ value: 'light', title: 'Claro' }, { value: 'dark', title: 'Escuro' }],
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [(Story, { globals }) => (
    <ThemePreview theme={globals.theme === 'dark' ? 'dark' : 'light'}><Story /></ThemePreview>
  )],
  parameters: {
    layout: 'padded',
    a11y: { test: 'error' },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
