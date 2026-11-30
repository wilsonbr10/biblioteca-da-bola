import { Button } from "@/components/ui/button"

export default function Header({ totalEmprestimos, dark, onToggleTema }) {
  return (
    <header className="flex items-center justify-between gap-2 border-b border-green-800 bg-green-700 px-4 py-4 text-white dark:border-green-950 dark:bg-green-950">
      <div>
        <h1 className="text-xl font-bold text-yellow-300">⚽ Biblioteca da Bola</h1>
        {/* some no celular e aparece a partir de sm */}
        <span className="hidden text-sm text-green-100 sm:inline">
          Leia sobre os maiores craques do mundo.
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* o total vem do estado do App, aqui só mostro com template string */}
        <span className="rounded-full bg-yellow-400 px-3 py-1 text-sm font-semibold text-green-950">
          {`Empréstimos (${totalEmprestimos})`}
        </span>
        <Button
          variant="outline"
          onClick={onToggleTema}
          className="border-yellow-300 bg-transparent text-yellow-300 hover:bg-yellow-300 hover:text-green-950 focus:ring-2 focus:ring-yellow-300"
        >
          {dark ? "☀️ Claro" : "🌙 Escuro"}
        </Button>
      </div>
    </header>
  )
}