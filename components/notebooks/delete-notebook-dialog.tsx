'use client'

import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Spinner } from '@/components/ui/spinner'
import type { Notebook } from '@/lib/notebooks'

type DeleteNotebookDialogProps = {
  notebook: Notebook | null
  onFechar: () => void
  onConfirmar: (notebook: Notebook) => Promise<void>
}

export function DeleteNotebookDialog({ notebook, onFechar, onConfirmar }: DeleteNotebookDialogProps) {
  const [excluindo, setExcluindo] = useState(false)

  async function confirmar(event: React.MouseEvent) {
    event.preventDefault()
    if (!notebook || excluindo) return
    setExcluindo(true)
    await onConfirmar(notebook)
    setExcluindo(false)
  }

  return (
    <AlertDialog
      open={notebook !== null}
      onOpenChange={(aberto) => !aberto && !excluindo && onFechar()}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir notebook?</AlertDialogTitle>
          <AlertDialogDescription>
            {notebook ? (
              <>
                O registro <span className="font-medium text-foreground">{notebook.marca} {notebook.modelo}</span>{' '}
                será removido permanentemente. Esta ação não pode ser desfeita.
              </>
            ) : (
              'Esta ação não pode ser desfeita.'
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={excluindo}>Cancelar</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={confirmar} disabled={excluindo}>
            {excluindo && <Spinner aria-hidden="true" />}
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
