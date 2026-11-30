import { Button } from "@/components/ui/button"
import { genres } from "@/data/books"

export default function FilterBar({ generoAtivo, onEscolherGenero }) {
  return (
    <nav className="flex flex-wrap gap-2 px-4 pt-6" aria-label="Filtrar por gênero">
      {genres.map((genero) => {
        const ativo = genero === generoAtivo
        return (
          // aria-pressed avisa o leitor de tela qual botão está ativo
          <Button
            key={genero}
            aria-pressed={ativo}
            variant={ativo ? "default" : "outline"}
            onClick={() => onEscolherGenero(genero)}
            className="focus:ring-2 focus:ring-yellow-400"
          >
            {genero}
          </Button>
        )
      })}
    </nav>
  )
}