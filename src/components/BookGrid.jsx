import BookCard from "./BookCard"

export default function BookGrid({ books, generoAtivo, emprestimos, onEmprestar }) {
  // a lista filtrada é só calculada a cada render, não vira outro estado
  const visiveis =
    generoAtivo === "Todos"
      ? books
      : books.filter((book) => book.genre === generoAtivo)

  return (
    // mobile-first: 1 coluna base, 2 no sm e 3 no md
    <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-3">
      {visiveis.map((book) => (
        // key com o id do livro, que é único e estável
        <BookCard
          key={book.id}
          book={book}
          jaEmprestado={emprestimos.some((e) => e.id === book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  )
}