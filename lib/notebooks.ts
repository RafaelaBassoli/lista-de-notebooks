export type Notebook = {
  id: string
  marca: string
  modelo: string
}

export type NotebookInput = Omit<Notebook, 'id'>

type NotebookApi = {
  id: string
  Marca: string
  Modelo: string
}

export const NOTEBOOKS_URL = 'https://6b109c291d9340df4e95d094.mockapi.io/Notebooks'

function daApi(registro: NotebookApi): Notebook {
  return {
    id: String(registro.id),
    marca: registro.Marca ?? '',
    modelo: registro.Modelo ?? '',
  }
}

function paraApi(dados: NotebookInput) {
  return { Marca: dados.marca, Modelo: dados.modelo }
}

async function requisitar<T>(url: string, init?: RequestInit): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(url, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    })
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique sua conexão.')
  }

  if (!resposta.ok) {
    if (resposta.status === 404) throw new Error('Registro não encontrado na API.')
    if (resposta.status === 429) throw new Error('Muitas requisições. Aguarde alguns segundos.')
    throw new Error(`A API respondeu com erro (${resposta.status}).`)
  }

  return (await resposta.json()) as T
}

export async function listarNotebooks(): Promise<Notebook[]> {
  const registros = await requisitar<NotebookApi[]>(NOTEBOOKS_URL, { cache: 'no-store' })
  return registros.map(daApi).sort((a, b) => Number(a.id) - Number(b.id))
}

export async function criarNotebook(dados: NotebookInput): Promise<Notebook> {
  const criado = await requisitar<NotebookApi>(NOTEBOOKS_URL, {
    method: 'POST',
    body: JSON.stringify(paraApi(dados)),
  })
  return daApi(criado)
}

export async function atualizarNotebook(id: string, dados: NotebookInput): Promise<Notebook> {
  const atualizado = await requisitar<NotebookApi>(`${NOTEBOOKS_URL}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(paraApi(dados)),
  })
  return daApi(atualizado)
}

export async function excluirNotebook(id: string): Promise<void> {
  await requisitar<NotebookApi>(`${NOTEBOOKS_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export function mensagemDeErro(erro: unknown) {
  return erro instanceof Error ? erro.message : 'Ocorreu um erro inesperado.'
}
