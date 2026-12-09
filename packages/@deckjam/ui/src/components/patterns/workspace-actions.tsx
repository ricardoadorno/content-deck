import { useRef, useState } from 'react'
import { Archive, Ellipsis } from 'lucide-react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from '#components/ui/alert-dialog'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuTrigger } from '#components/ui/dropdown-menu'
import { useToastManager } from '#components/ui/toast'

export function ArchiveExample() {
  const toast = useToastManager()
  const cancel = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [archived, setArchived] = useState(false)

  function archive() {
    setOpen(false)
    setArchived(true)
    const notification = toast.add({
      title: 'Espaço arquivado',
      description: 'As entregas continuam disponíveis no histórico.',
      type: 'success',
      timeout: 8000,
      actionProps: {
        children: 'Desfazer',
        onClick: () => {
          setArchived(false)
          toast.close(notification)
        },
      },
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog open={open} onOpenChange={(nextOpen) => {
        if (!nextOpen || !archived) setOpen(nextOpen)
      }}>
        <AlertDialogTrigger render={<Button variant="outline" className="aria-disabled:opacity-50" disabled={archived} focusableWhenDisabled />}>
          <Archive data-icon="inline-start" aria-hidden="true" /> Arquivar espaço
        </AlertDialogTrigger>
        <AlertDialogContent initialFocus={cancel}>
          <AlertDialogHeader>
            <AlertDialogMedia><Archive aria-hidden="true" /></AlertDialogMedia>
            <AlertDialogTitle>Arquivar este espaço?</AlertDialogTitle>
            <AlertDialogDescription>O espaço sai da lista ativa e pode ser restaurado pelo histórico. As entregas e os relatórios continuam disponíveis.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel ref={cancel}>Cancelar</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={archive}>Confirmar arquivamento</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {archived && <Badge variant="secondary">Arquivado</Badge>}
    </div>
  )
}

export function WorkspaceActionMenu() {
  const [following, setFollowing] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          <Ellipsis data-icon="inline-start" aria-hidden="true" /> Ações do espaço
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Preferências</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={following} onCheckedChange={setFollowing}>Acompanhar atividade</DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm text-muted-foreground">
        {following ? 'Você acompanha a atividade deste espaço.' : 'Acompanhamento de atividade desativado.'}
      </p>
    </div>
  )
}
