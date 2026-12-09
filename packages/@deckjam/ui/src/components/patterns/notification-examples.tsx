import { Button } from '#components/ui/button'
import { useToastManager } from '#components/ui/toast'

const examples = [
  { label: 'Sucesso', type: 'success', title: 'Entrega publicada', description: 'A equipe já pode consultar a nova versão.' },
  { label: 'Informação', type: 'info', title: 'Nova revisão recebida', description: 'Há comentários para ler no painel de entregas.' },
  { label: 'Aviso', type: 'warning', title: 'Prazo se aproximando', description: 'A revisão termina amanhã.' },
  { label: 'Erro', type: 'error', title: 'A sincronização falhou', description: 'As alterações locais foram mantidas. Tente novamente.' },
]

export function NotificationExamples() {
  const toast = useToastManager()

  return (
    <div className="flex flex-wrap gap-2">
      {examples.map(({ label, type, title, description }) => (
        <Button key={type} variant="outline" onClick={() => toast.add({ type, title, description })}>{label}</Button>
      ))}
    </div>
  )
}
