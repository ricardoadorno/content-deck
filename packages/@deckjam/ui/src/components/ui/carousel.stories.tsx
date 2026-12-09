import preview from '../../../.storybook/preview'
import { expect, waitFor } from 'storybook/test'
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from './carousel'

const meta = preview.meta({ component: Carousel })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Carousel opts={{ duration: 0 }} className="mx-12 max-w-64" aria-label="Etapas da entrega">
      <CarouselContent>
        <CarouselItem><p className="rounded-card bg-muted p-4">Planejamento</p></CarouselItem>
        <CarouselItem><p className="rounded-card bg-muted p-4">Revisão final</p></CarouselItem>
      </CarouselContent>
      <CarouselPrevious aria-label="Etapa anterior" />
      <CarouselNext aria-label="Próxima etapa" />
    </Carousel>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Próxima etapa' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Próxima etapa' })).toBeDisabled())
  },
})
