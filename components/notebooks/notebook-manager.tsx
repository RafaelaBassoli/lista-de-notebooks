'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { toast } from 'sonner'
import { RefreshCw } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  NOTEBOOKS_URL,
  atualizarNotebook,
  criarNotebook,
  excluirNotebook,
  listarNotebooks,
  mensagemDeErro,
  type Notebook,
  type NotebookInput,
} from '@/lib/notebooks'
import { DeleteNotebookDialog } from './delete-notebook-dialog'
import { EditNotebookDialog } from './edit-notebook-dialog'
import { NotebookForm } from './notebook-form'
import { NotebookTable } from './notebook-table'

export function NotebookManager() {
  const { data, error, isLoading, isValidating, mutate } = useSWR(NOTEBOOKS_URL, listarNotebooks, {
    revalidateOnFocus: false,
  })
  const notebooks = data ?? []
  const [emEdicao, setEmEdicao] = useState<Notebook | null>(null)
  const [emExclusao, setEmExclusao] = useState<Notebook | null>(null)

  async function cadastrar(dados: NotebookInput) {
    try {
      const criado = await criarNotebook(dados)
      await mutate()
      toast.success('Notebook cadastrado', { description: `${criado.marca} ${criado.modelo}` })
      return true
    } catch (erro) {
      toast.error('Não foi possível cadastrar', { description: mensagemDeErro(erro) })
      return false
    }
  }

  async function salvarEdicao(id: string, dados: NotebookInput) {
    try {
      const atualizado = await atualizarNotebook(id, dados)
      await mutate()
      setEmEdicao(null)
      toast.success('Alterações salvas', {
        description: `${atualizado.marca} ${atualizado.modelo}`,
      })
      return true
    } catch (erro) {
      toast.error('Não foi possível salvar', { description: mensagemDeErro(erro) })
      return false
    }
  }

  async function excluir(notebook: Notebook) {
    try {
      await excluirNotebook(notebook.id)
      await mutate()
      setEmExclusao(null)
      toast.success('Notebook excluído', { description: `${notebook.marca} ${notebook.modelo}` })
    } catch (erro) {
      toast.error('Não foi possível excluir', { description: mensagemDeErro(erro) })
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
          <NotebookForm
            textoBotao="Cadastrar"
            textoEnviando="Cadastrando..."
            limparAoEnviar
            onSubmit={cadastrar}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Notebooks cadastrados</CardTitle>
            {data && (
              <Badge variant="secondary" aria-label={`${notebooks.length} registros`}>
                {notebooks.length}
              </Badge>
            )}
          </div>
          <CardDescription>Edite ou exclua os registros existentes.</CardDescription>
          <CardAction>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => mutate()}
              disabled={isValidating}
              aria-label="Atualizar lista"
            >
              <RefreshCw className={isValidating ? 'animate-spin' : ''} aria-hidden="true" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <NotebookTable
            notebooks={notebooks}
            carregando={isLoading}
            erro={error && !data ? mensagemDeErro(error) : null}
            onTentarNovamente={() => mutate()}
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
