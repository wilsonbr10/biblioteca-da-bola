import { useState } from "react"
import { books } from "@/data/books"
import { emit } from "@/lib/eventBus"
import Header from "@/components/Header"
import FilterBar from "@/components/FilterBar"
import BookGrid from "@/components/BookGrid"
import LoanPanel from "@/components/LoanPanel"
import ReservationForm from "@/components/ReservationForm"
import ActivityPanel from "@/components/ActivityPanel"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"

export default function App() {
  const [dark, setDark] = useState(false)
  // o gênero mora aqui no App e é repassado por props (lifting state up)
  const [generoAtivo, setGeneroAtivo] = useState("Todos")
  const [emprestimos, setEmprestimos] = useState([])
  const [mostrarAtividade, setMostrarAtividade] = useState(true)

  function escolherGenero(genero) {
    setGeneroAtivo(genero)
    // avisa o painel pelo event bus, sem passar props
    emit(`Filtro aplicado: ${genero}`)
  }

  function emprestar(book) {
    if (!book.available) return
    // atualização funcional e imutável: cria um array novo com spread
    // e não duplica se o livro já estiver na lista
    setEmprestimos((atual) =>
      atual.some((e) => e.id === book.id) ? atual : [...atual, book]
    )
    emit(`Livro emprestado: "${book.title}"`)
  }

  function devolver(id) {
    const livro = emprestimos.find((e) => e.id === id)
    // filter devolve um array novo sem o livro devolvido
    setEmprestimos((atual) => atual.filter((e) => e.id !== id))
    if (livro) emit(`Livro devolvido: "${livro.title}"`)
  }

  return (
    // a classe dark fica no ancestral, assim o dark: funciona nos filhos
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-green-50 text-green-950 dark:bg-green-950 dark:text-green-50">
        <Header
          totalEmprestimos={emprestimos.length}
          dark={dark}
          onToggleTema={() => setDark((d) => !d)}
        />
        <FilterBar generoAtivo={generoAtivo} onEscolherGenero={escolherGenero} />
        <main className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-[1fr_320px]">
          <BookGrid
            books={books}
            generoAtivo={generoAtivo}
            emprestimos={emprestimos}
            onEmprestar={emprestar}
          />
          <aside className="space-y-4 px-4 lg:pl-0">
            <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
            <ReservationForm />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMostrarAtividade((v) => !v)}
            >
              {mostrarAtividade ? "Ocultar atividade" : "Mostrar atividade"}
            </Button>
            {/* ao ocultar, o painel desmonta e o cleanup cancela a inscrição */}
            {mostrarAtividade && <ActivityPanel />}
          </aside>
        </main>
        <Footer />
      </div>
    </div>
  )
}