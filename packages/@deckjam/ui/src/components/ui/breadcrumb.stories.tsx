import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from './breadcrumb'

const meta = preview.meta({ component: Breadcrumb })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Breadcrumb aria-label="Localização" className="max-w-72">
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#projetos">Projetos</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Revisão do plano de entregas</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Revisão do plano de entregas')).toHaveAttribute('aria-current', 'page')
  },
})
