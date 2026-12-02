export type Notebook = {
  id: number
  marca: string
  modelo: string
}

export type NotebookInput = Omit<Notebook, 'id'>

export const notebooksIniciais: Notebook[] = [
  { id: 1, marca: 'Dell', modelo: 'Inspiron 15 3520' },
  { id: 2, marca: 'Lenovo', modelo: 'IdeaPad Slim 3' },
  { id: 3, marca: 'Apple', modelo: 'MacBook Air M2' },
  { id: 4, marca: 'Acer', modelo: 'Aspire 5' },
]
