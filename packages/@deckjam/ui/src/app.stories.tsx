import preview from '../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { WorkspaceLayout } from './app'

const meta = preview.meta({
  component: WorkspaceLayout,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: { onThemeChange: fn(), path: '/', theme: 'light' },
  argTypes: { theme: { control: false } },
  render: (args, { globals }) => <WorkspaceLayout {...args} theme={globals.theme === 'dark' ? 'dark' : 'light'} />,
})
export default meta

export const Workspace = meta.story({
  play: async ({ args, canvas, globals, userEvent }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Workspace' })).toBeVisible()
    await expect(canvas.getByRole('navigation', { name: 'Referências do sistema' })).toBeVisible()
    const isDark = globals.theme === 'dark'
    await userEvent.click(canvas.getByRole('button', { name: isDark ? 'Ativar tema claro' : 'Ativar tema escuro' }))
    await expect(args.onThemeChange).toHaveBeenCalledWith(isDark ? 'light' : 'dark')
  },
})

export const Catalogo = meta.story({
  args: { path: '/catalogo' },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('heading', { level: 1, name: 'Catálogo de componentes' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'Catálogo', current: 'page' })).toHaveAttribute('href', '/catalogo')
  },
})

export const Laboratorio = meta.story({
  args: { path: '/laboratorio' },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('heading', { level: 1, name: 'Laboratório visual' }, { timeout: 5000 })).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'Laboratório', current: 'page' })).toHaveAttribute('href', '/laboratorio')
  },
})
