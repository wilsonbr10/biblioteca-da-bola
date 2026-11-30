import { useState } from "react"
import { books } from "@/data/books"
import Header from "@/components/Header"
import FilterBar from "@/components/FilterBar"
import BookGrid from "@/components/BookGrid"
import Footer from "@/components/Footer"

export default function App() {
  const [dark, setDark] = useState(false)
  // o gênero mora aqui no App e é repassado por props (lifting state up)
  const [generoAtivo, setGeneroAtivo] = useState("Todos")

  return (
    // a classe dark fica no ancestral, assim o dark: funciona nos filhos
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-green-50 text-green-950 dark:bg-green-950 dark:text-green-50">
        <Header
          totalEmprestimos={0}
          dark={dark}
          onToggleTema={() => setDark((d) => !d)}
        />
        <FilterBar generoAtivo={generoAtivo} onEscolherGenero={setGeneroAtivo} />
        <main className="py-6">
          <BookGrid books={books} generoAtivo={generoAtivo} />
        </main>
        <Footer />
      </div>
    </div>
  )
}