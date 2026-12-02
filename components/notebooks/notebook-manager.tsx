'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { notebooksIniciais, type Notebook, type NotebookInput } from '@/lib/notebooks'
import { DeleteNotebookDialog } from './delete-notebook-dialog'
import { EditNotebookDialog } from './edit-notebook-dialog'
import { NotebookForm } from './notebook-form'
import { NotebookTable } from './notebook-table'

export function NotebookManager() {
  const [notebooks, setNotebooks] = useState<Notebook[]>(notebooksIniciais)
  const [proximoId, setProximoId] = useState(notebooksIniciais.length + 1)
  const [emEdicao, setEmEdicao] = useState<Notebook | null>(null)
  const [emExclusao, setEmExclusao] = useState<Notebook | null>(null)

  function cadastrar(dados: NotebookInput) {
    setNotebooks((atuais) => [...atuais, { id: proximoId, ...dados }])
    setProximoId((id) => id + 1)
    toast.success('Notebook cadastrado', { description: `${dados.marca} ${dados.modelo}` })
  }

  function salvarEdicao(id: number, dados: NotebookInput) {
    setNotebooks((atuais) => atuais.map((n) => (n.id === id ? { ...n, ...dados } : n)))
    setEmEdicao(null)
    toast.success('Alterações salvas', { description: `${dados.marca} ${dados.modelo}` })
  }

  function excluir(id: number) {
    const removido = notebooks.find((n) => n.id === id)
    setNotebooks((atuais) => atuais.filter((n) => n.id !== id))
    setEmExclusao(null)
    if (removido) {
      toast('Notebook excluído', { description: `${removido.marca} ${removido.modelo}` })
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start">
      <Card className="lg:sticky lg:top-6">
        <CardHeader>
          <CardTitle>Novo notebook</CardTitle>
          <CardDescription>Preencha os campos para cadastrar um registro.</CardDescription>
        </CardHeader>
        <CardContent>
          <NotebookForm textoBotao="Cadastrar" limparAoEnviar onSubmit={cadastrar} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Notebooks cadastrados</CardTitle>
            <Badge variant="secondary" aria-label={`${notebooks.length} registros`}>
              {notebooks.length}
            </Badge>
          </div>
          <CardDescription>Edite ou exclua os registros existentes.</CardDescription>
        </CardHeader>
        <CardContent>
          <NotebookTable
            notebooks={notebooks}
            onEditar={setEmEdicao}
            onExcluir={setEmExclusao}
          />
        </CardContent>
      </Card>

      <EditNotebookDialog
        notebook={emEdicao}
        onFechar={() => setEmEdicao(null)}
        onSalvar={salvarEdicao}
      />
      <DeleteNotebookDialog
        notebook={emExclusao}
        onFechar={() => setEmExclusao(null)}
        onConfirmar={excluir}
      />
    </div>
  )
}
