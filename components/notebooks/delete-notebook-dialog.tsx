'use client'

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
import type { Notebook } from '@/lib/notebooks'

type DeleteNotebookDialogProps = {
  notebook: Notebook | null
  onFechar: () => void
  onConfirmar: (id: number) => void
}

export function DeleteNotebookDialog({ notebook, onFechar, onConfirmar }: DeleteNotebookDialogProps) {
  return (
    <AlertDialog open={notebook !== null} onOpenChange={(aberto) => !aberto && onFechar()}>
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
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => notebook && onConfirmar(notebook.id)}
          >
            Excluir
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
