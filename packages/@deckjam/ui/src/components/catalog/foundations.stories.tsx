import preview from '../../../.storybook/preview'
import Color from 'colorjs.io'
import { expect } from 'storybook/test'
import { Colors, Geometry, Iconography, Interaction, Spacing, Typography } from './foundations'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

function verifyPairs(container: HTMLElement) {
  const pairs = container.querySelectorAll<HTMLElement>('[data-color-pair]')
  expect(pairs).toHaveLength(18)
  for (const pair of pairs) {
    const { backgroundColor, color } = getComputedStyle(pair)
    const contrast = new Color(color).contrastWCAG21(backgroundColor)
    expect(contrast, pair.dataset.colorPair).toBeGreaterThanOrEqual(4.5)
  }
}

export const Cor = meta.story({ render: () => <Colors />, play: ({ canvasElement }) => verifyPairs(canvasElement) })
export const CorEmTelaEstreita = meta.story({
  render: () => <div className="mx-auto max-w-64"><Colors /></div>,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { name: 'Escalas tonais' })).toBeVisible()
    for (const family of ['Electric Indigo', 'Digital Jade', 'Electric Orange', 'Midnight Ink', 'Warm Cloud']) {
      await expect(canvas.getByRole('list', { name: new RegExp(family) })).toBeVisible()
    }
    expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth)
    verifyPairs(canvasElement)
  },
})
export const Tipografia = meta.story({ render: () => <Typography /> })
export const Espacamento = meta.story({ name: 'Espaçamento', render: () => <Spacing /> })
export const Geometria = meta.story({ render: () => <Geometry /> })
export const Iconografia = meta.story({ render: () => <Iconography /> })
export const Interacao = meta.story({ name: 'Interação', render: () => <Interaction /> })
