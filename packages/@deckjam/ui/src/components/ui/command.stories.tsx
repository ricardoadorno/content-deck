import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { useState } from 'react'
import { Command, CommandInput, CommandList, CommandGroup, CommandItem, CommandEmpty } from './command'

const meta = preview.meta({ component: Command })
export default meta

function CommandExample() {
  const [action, setAction] = useState('')
  return (
    <div className="max-w-72">
      <Command label="Buscar ação">
        <CommandInput />
        <CommandList>
          <CommandEmpty>Nenhuma ação encontrada</CommandEmpty>
          <CommandGroup heading="Projeto">
            <CommandItem onSelect={() => setAction('Renomear projeto')}>Renomear projeto</CommandItem>
            <CommandItem onSelect={() => setAction('Arquivar projeto')}>Arquivar projeto</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p role="status">{action}</p>
    </div>
  )
}

export const Exemplo = meta.story({
  render: () => (
    <CommandExample />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: 'Buscar ação' }), 'arquivar')
    await expect(canvas.getByRole('option', { name: 'Arquivar projeto' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Arquivar projeto')
    await userEvent.clear(canvas.getByRole('combobox', { name: 'Buscar ação' }))
  },
})
