import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { ButtonExamples } from '../catalog/component-showcase'
import { Button } from './button'

const meta = preview.meta({ component: Button, tags: ['ai-generated'] })
export default meta

export const Variantes = meta.story({ render: () => <ButtonExamples /> })

export const Interacao = meta.story({
  name: 'Interação',
  args: { children: 'Salvar', onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Salvar' })
    button.focus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
})

export const CssCheck = meta.story({
  args: { children: 'Ação primária' },
  play: async ({ canvas, globals }) => {
    const button = canvas.getByRole('button', { name: 'Ação primária' })
    const primaryColor = globals.theme === 'dark' ? 'rgb(182, 192, 243)' : 'rgb(41, 68, 200)'
    await expect(getComputedStyle(button).backgroundColor).toBe(primaryColor)
    await expect(getComputedStyle(button).height).toBe('40px')
  },
})
