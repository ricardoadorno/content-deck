import Color from 'colorjs.io'
import { expect, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { DeliveryTable } from '#components/patterns/delivery-table'
import { featuredDelivery, sampleDeliveries } from './delivery-samples'
import FormDemos from './pages/form-demos'

type Superficie = 'Referência' | 'Candidata'

function EstudoDeCamadas({ superficie, exemplo }: {
  superficie: Superficie
  exemplo: 'select' | 'combobox' | 'sheet'
}) {
  return (
    <div className="mx-auto max-w-4xl">
      {superficie === 'Referência' && (
        // Os três conteúdos são portais. A regra vive apenas no iframe desta amostra.
        <style>{`
          [data-slot="select-content"],
          [data-slot="combobox-content"],
          [data-slot="sheet-content"] { --popover: var(--card); }
        `}</style>
      )}
      {exemplo === 'sheet' ? <DeliveryTable deliveries={sampleDeliveries} /> : <FormDemos entryId={exemplo} />}
    </div>
  )
}

const meta = preview.meta({
  component: EstudoDeCamadas,
  args: { superficie: 'Referência', exemplo: 'select' },
  argTypes: {
    superficie: { control: 'inline-radio', options: ['Referência', 'Candidata'] },
    exemplo: { control: false },
  },
  parameters: {
    docs: {
      story: { inline: false, height: '540px' },
      description: {
        component: 'Compare a camada herdada da cor do cartão com a superfície elevada em uso. Borda, sombra, foco e seleção usam a mesma composição.',
      },
    },
  },
  tags: ['ai-generated'],
})
export default meta

function conferirSuperficie(elemento: HTMLElement, superficie: Superficie) {
  const token = superficie === 'Referência' ? '--card' : '--popover'
  const tokensDoTema = getComputedStyle(elemento.ownerDocument.documentElement)
  const estilo = getComputedStyle(elemento)
  const fundo = new Color(estilo.backgroundColor)
  expect(fundo.toString({ format: 'hex' })).toBe(new Color(tokensDoTema.getPropertyValue(token).trim()).toString({ format: 'hex' }))
  expect(new Color(estilo.color).contrastWCAG21(fundo)).toBeGreaterThanOrEqual(4.5)
}

export const SelectReferencia = meta.story({
  name: 'Select · referência',
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Canal atual' })
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    const portal = within(canvasElement.ownerDocument.body)
    const lista = await portal.findByRole('listbox')
    const opcoes = within(lista)
    const selecionada = opcoes.getByRole('option', { name: 'Design' })
    await waitFor(() => expect(selecionada).toHaveFocus())
    await userEvent.keyboard('{End}')
    await expect(selecionada).toHaveAttribute('aria-selected', 'true')
    await waitFor(() => expect(opcoes.getByRole('option', { name: 'Infraestrutura, operações e sistemas internos' })).toHaveFocus())
    conferirSuperficie(lista.closest<HTMLElement>('[data-slot="select-content"]')!, args.superficie)
  },
})

export const SelectCandidata = SelectReferencia.extend({
  name: 'Select · candidata',
  args: { superficie: 'Candidata' },
})

export const EquipeReferencia = meta.story({
  name: 'Busca com resultado · referência',
  args: { exemplo: 'combobox' },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const busca = canvas.getByRole('combobox', { name: 'Equipe responsável' })
    await userEvent.type(busca, 'pesq')
    await userEvent.keyboard('{ArrowDown}')
    const opcao = await within(canvasElement.ownerDocument.body).findByRole('option', { name: 'Pesquisa' })
    await expect(opcao).toBeVisible()
    await expect(busca).toHaveFocus()
    conferirSuperficie(opcao.closest<HTMLElement>('[data-slot="combobox-content"]')!, args.superficie)
  },
})

export const EquipeCandidata = EquipeReferencia.extend({
  name: 'Busca com resultado · candidata',
  args: { superficie: 'Candidata' },
})

export const AcoesDaBusca = meta.story({
  name: 'Abrir, selecionar e limpar equipe',
  args: { exemplo: 'combobox', superficie: 'Candidata' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const busca = canvas.getByRole('combobox', { name: 'Equipe responsável' })
    await userEvent.click(canvas.getByRole('button', { name: 'Mostrar opções' }))
    const portal = within(canvasElement.ownerDocument.body)
    const pesquisa = await portal.findByRole('option', { name: 'Pesquisa' })
    await userEvent.click(pesquisa)
    await expect(busca).toHaveValue('Pesquisa')
    const limpar = await canvas.findByRole('button', { name: 'Limpar seleção' })
    await userEvent.click(limpar)
    await expect(busca).toHaveValue('')
    await expect(busca).toHaveFocus()
  },
})

export const BuscaVaziaReferencia = meta.story({
  name: 'Busca sem resultado · referência',
  args: { exemplo: 'combobox' },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const busca = canvas.getByRole('combobox', { name: 'Equipe responsável' })
    await userEvent.type(busca, 'equipe inexistente')
    const portal = within(canvasElement.ownerDocument.body)
    const mensagem = await portal.findByText('Nenhuma equipe encontrada.')
    await expect(mensagem).toBeVisible()
    await expect(portal.queryAllByRole('option')).toHaveLength(0)
    conferirSuperficie(mensagem.closest<HTMLElement>('[data-slot="combobox-content"]')!, args.superficie)
  },
})

export const BuscaVaziaCandidata = BuscaVaziaReferencia.extend({
  name: 'Busca sem resultado · candidata',
  args: { superficie: 'Candidata' },
})

export const DetalheReferencia = meta.story({
  name: 'Detalhe da entrega · referência',
  args: { exemplo: 'sheet' },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const trigger = canvas.getByRole('button', { name: `Abrir detalhes de ${featuredDelivery.title}` })
    const portal = within(canvasElement.ownerDocument.body)
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const dialogo = { name: featuredDelivery.title }
    const primeiroPainel = await portal.findByRole('dialog', dialogo)
    await waitFor(() => expect(primeiroPainel).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.keyboard('{Enter}')
    const painel = await portal.findByRole('dialog', dialogo)
    await expect(within(painel).getByRole('progressbar', { name: 'Tarefas concluídas' })).toHaveAttribute('aria-valuenow', '60')
    conferirSuperficie(painel, args.superficie)
  },
})

export const DetalheCandidata = DetalheReferencia.extend({
  name: 'Detalhe da entrega · candidata',
  args: { superficie: 'Candidata' },
})
