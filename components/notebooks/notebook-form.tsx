'use client'

import { useId, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import type { NotebookInput } from '@/lib/notebooks'

type NotebookFormProps = {
  valoresIniciais?: NotebookInput
  textoBotao: string
  textoEnviando?: string
  limparAoEnviar?: boolean
  onSubmit: (dados: NotebookInput) => Promise<boolean>
  onCancelar?: () => void
}

type Erros = Partial<Record<keyof NotebookInput, string>>

function validar(dados: NotebookInput): Erros {
  const erros: Erros = {}
  if (!dados.marca) erros.marca = 'Informe a marca.'
  if (!dados.modelo) erros.modelo = 'Informe o modelo.'
  return erros
}

export function NotebookForm({
  valoresIniciais = { marca: '', modelo: '' },
  textoBotao,
  textoEnviando = 'Salvando...',
  limparAoEnviar = false,
  onSubmit,
  onCancelar,
}: NotebookFormProps) {
  const idBase = useId()
  const [marca, setMarca] = useState(valoresIniciais.marca)
  const [modelo, setModelo] = useState(valoresIniciais.modelo)
  const [erros, setErros] = useState<Erros>({})
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (enviando) return
    const dados = { marca: marca.trim(), modelo: modelo.trim() }
    const novosErros = validar(dados)
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    setEnviando(true)
    const sucesso = await onSubmit(dados)
    setEnviando(false)
    if (sucesso && limparAoEnviar) {
      setMarca('')
      setModelo('')
    }
  }

  const marcaId = `${idBase}-marca`
  const modeloId = `${idBase}-modelo`

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor={marcaId}>Marca</Label>
        <Input
          id={marcaId}
          name="marca"
          placeholder="Ex.: Dell, Lenovo, Apple"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          maxLength={60}
          autoComplete="off"
          aria-invalid={Boolean(erros.marca)}
          aria-describedby={erros.marca ? `${marcaId}-erro` : undefined}
        />
        {erros.marca && (
          <p id={`${marcaId}-erro`} className="text-sm text-destructive">
            {erros.marca}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={modeloId}>Modelo</Label>
        <Input
          id={modeloId}
          name="modelo"
          placeholder="Ex.: Inspiron 15 3520"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          maxLength={80}
          autoComplete="off"
          aria-invalid={Boolean(erros.modelo)}
          aria-describedby={erros.modelo ? `${modeloId}-erro` : undefined}
        />
        {erros.modelo && (
          <p id={`${modeloId}-erro`} className="text-sm text-destructive">
            {erros.modelo}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancelar && (
          <Button type="button" variant="outline" onClick={onCancelar} disabled={enviando}>
            Cancelar
          </Button>
        )}
        <Button type="submit" className={onCancelar ? '' : 'w-full'} disabled={enviando}>
          {enviando && <Spinner aria-hidden="true" />}
          {enviando ? textoEnviando : textoBotao}
        </Button>
      </div>
    </form>
  )
}
