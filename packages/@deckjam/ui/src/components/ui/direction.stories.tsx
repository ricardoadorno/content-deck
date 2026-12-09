import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { DirectionProvider, useDirection } from './direction'

const meta = preview.meta({ component: DirectionProvider })
export default meta

function DirectionalLabel() {
  const direction = useDirection()
  return <p dir={direction} lang="ar" className="max-w-72 border-s-2 border-primary ps-3">مراجعة المشروع</p>
}

export const Exemplo = meta.story({
  render: () => (
    <DirectionProvider direction="rtl">
      <DirectionalLabel />
    </DirectionProvider>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('مراجعة المشروع')).toHaveAttribute('dir', 'rtl')
  },
})
