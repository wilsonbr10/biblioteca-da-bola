import { useState } from "react"
import { books } from "@/data/books"
import Header from "@/components/Header"
import BookGrid from "@/components/BookGrid"
import Footer from "@/components/Footer"

export default function App() {
  const [dark, setDark] = useState(false)

  return (
    // a classe dark fica no ancestral, assim o dark: funciona nos filhos
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-green-50 text-green-950 dark:bg-green-950 dark:text-green-50">
        <Header
          totalEmprestimos={0}
          dark={dark}
          onToggleTema={() => setDark((d) => !d)}
        />
        <main className="py-6">
          <BookGrid books={books} />
        </main>
        <Footer />
      </div>
    </div>
  )
}