export default function Footer() {
  return (
    // empilha no celular (flex-col) e fica em linha a partir de sm
    <footer className="mt-8 flex flex-col gap-2 border-t border-green-200 px-4 py-6 text-sm text-green-900 sm:flex-row sm:justify-between dark:border-green-900 dark:text-green-100">
      <p>Seg a sex: 8h às 18h · Sáb: 8h às 12h</p>
      <nav className="flex gap-4">
        <a href="#" className="hover:underline focus:underline">Regulamento</a>
        <a href="#" className="hover:underline focus:underline">Contato</a>
      </nav>
    </footer>
  )
}