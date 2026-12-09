import { useId, useRef, useState } from 'react'
import type { FormEvent, ReactElement } from 'react'
import { Button } from '#components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '#components/ui/dialog'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '#components/ui/field'
import { Input } from '#components/ui/input'
import { Textarea } from '#components/ui/textarea'
import { FormActions } from '#components/patterns/form-actions'

export function NewProjectDialog({ trigger, onCreate }: {
  trigger: ReactElement
  onCreate: (project: { name: string; description: string }) => void
}) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [invalid, setInvalid] = useState(false)
  const nameInput = useRef<HTMLInputElement>(null)
  const id = useId()

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) {
      setName('')
      setDescription('')
      setInvalid(false)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setInvalid(true)
      nameInput.current?.focus()
      return
    }
    onCreate({ name: trimmedName, description: description.trim() })
    handleOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={trigger} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Novo projeto</DialogTitle>
          <DialogDescription>Adicione um projeto ao seu espaço de trabalho.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate>
          <FieldGroup>
            <Field data-invalid={invalid || undefined}>
              <FieldLabel htmlFor={`${id}-name`}>Nome do projeto</FieldLabel>
              <Input id={`${id}-name`} ref={nameInput} value={name} required maxLength={100}
                aria-invalid={invalid || undefined} aria-describedby={invalid ? `${id}-error` : undefined}
                onChange={(event) => {
                  setName(event.target.value)
                  if (event.target.value.trim()) setInvalid(false)
                }} />
              {invalid && <FieldError id={`${id}-error`}>Informe um nome para continuar.</FieldError>}
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-description`}>Descrição <span className="font-normal text-muted-foreground">(opcional)</span></FieldLabel>
              <Textarea id={`${id}-description`} rows={3} maxLength={240} value={description}
                aria-describedby={`${id}-hint`} onChange={(event) => setDescription(event.target.value)} />
              <FieldDescription id={`${id}-hint`}>Até 240 caracteres.</FieldDescription>
            </Field>
          </FieldGroup>
          <div className="mt-6">
            <FormActions>
              <DialogClose render={<Button variant="outline" />}>Cancelar</DialogClose>
              <Button type="submit">Criar projeto</Button>
            </FormActions>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
