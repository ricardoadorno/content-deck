import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext } from './pagination'

const meta = preview.meta({ component: Pagination })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Pagination aria-label="Páginas de entregas" className="max-w-72">
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#pagina-1" aria-label="Página anterior" text="Anterior" /></PaginationItem>
        <PaginationItem><PaginationLink href="#pagina-1" aria-label="Página 1">1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#pagina-2" aria-label="Página 2" isActive>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="#pagina-3" aria-label="Próxima página" text="Próxima" /></PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page')
  },
})
