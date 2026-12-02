'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Notebook, NotebookInput } from '@/lib/notebooks'
import { NotebookForm } from './notebook-form'

type EditNotebookDialogProps = {
  notebook: Notebook | null
  onFechar: () => void
  onSalvar: (id: string, dados: NotebookInput) => Promise<boolean>
}

export function EditNotebookDialog({ notebook, onFechar, onSalvar }: EditNotebookDialogProps) {
  return (
    <Dialog open={notebook !== null} onOpenChange={(aberto) => !aberto && onFechar()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Editar notebook</DialogTitle>
          <DialogDescription>
            {notebook
              ? `Altere os dados do registro #${String(notebook.id).padStart(3, '0')}.`
              : 'Altere os dados do registro.'}
          </DialogDescription>
        </DialogHeader>
        {notebook && (
          <NotebookForm
            key={notebook.id}
            valoresIniciais={{ marca: notebook.marca, modelo: notebook.modelo }}
            textoBotao="Salvar alterações"
            onSubmit={(dados) => onSalvar(notebook.id, dados)}
            onCancelar={onFechar}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
