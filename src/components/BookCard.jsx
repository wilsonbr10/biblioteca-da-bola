import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// classes completas pra o Tailwind conseguir enxergar cada uma
const coresPorGenero = {
  Biografias: "bg-green-600",
  "Copas do Mundo": "bg-yellow-500",
  "Táticas e Treino": "bg-blue-600",
  "Clubes e Torcidas": "bg-red-600",
  Infantojuvenil: "bg-orange-500",
}

export default function BookCard({ book, jaEmprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book

  return (
    // group deixa a capa reagir quando o mouse passa no card inteiro
    <Card className="group transition-shadow hover:shadow-lg">
      <CardHeader>
        <div
          className={`flex h-32 items-center justify-center rounded-md text-5xl font-bold text-white transition-transform group-hover:scale-105 ${coresPorGenero[genre] ?? "bg-gray-500"}`}
        >
          {title[0]}
        </div>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {author} · {genre} · {pages} págs.
        </p>
      </CardHeader>
      <CardFooter>
        {/* desabilitado se o livro não está disponível ou já foi emprestado */}
        <Button
          onClick={() => onEmprestar(book)}
          disabled={!available || jaEmprestado}
          className="hover:bg-green-800 focus:ring-2 focus:ring-yellow-400"
        >
          {jaEmprestado ? "Emprestado" : available ? "Emprestar" : "Indisponível"}
        </Button>
      </CardFooter>
    </Card>
  )
}