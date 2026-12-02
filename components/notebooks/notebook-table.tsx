import { Laptop, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { Notebook } from '@/lib/notebooks'

type NotebookTableProps = {
  notebooks: Notebook[]
  onEditar: (notebook: Notebook) => void
  onExcluir: (notebook: Notebook) => void
}

export function NotebookTable({ notebooks, onEditar, onExcluir }: NotebookTableProps) {
  if (notebooks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-6 py-14 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Laptop className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-medium">Nenhum notebook cadastrado</p>
          <p className="text-sm text-muted-foreground">
            Use o formulário para adicionar o primeiro registro.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-20 pl-4">ID</TableHead>
            <TableHead>Marca</TableHead>
            <TableHead>Modelo</TableHead>
            <TableHead className="w-28 pr-4 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {notebooks.map((notebook) => (
            <TableRow key={notebook.id}>
              <TableCell className="pl-4 font-mono text-muted-foreground">
                {String(notebook.id).padStart(3, '0')}
              </TableCell>
              <TableCell className="font-medium">{notebook.marca}</TableCell>
              <TableCell>{notebook.modelo}</TableCell>
              <TableCell className="pr-4">
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEditar(notebook)}
                    aria-label={`Editar ${notebook.marca} ${notebook.modelo}`}
                  >
                    <Pencil aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => onExcluir(notebook)}
                    aria-label={`Excluir ${notebook.marca} ${notebook.modelo}`}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
