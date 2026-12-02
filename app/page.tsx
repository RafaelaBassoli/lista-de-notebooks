import { Laptop } from 'lucide-react'
import { NotebookManager } from '@/components/notebooks/notebook-manager'

export default function Home() {
  return (
    <div className="min-h-dvh bg-muted/40">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Laptop className="size-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold leading-tight">Cadastro de Notebooks</span>
            <span className="text-xs text-muted-foreground">Gerenciamento de registros</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Notebooks</h1>
          <p className="text-muted-foreground text-pretty">
            Cadastre, visualize, edite e exclua os notebooks do inventário.
          </p>
        </div>
        <NotebookManager />
      </main>
    </div>
  )
}
