import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoanPanel({ emprestimos, onDevolver }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Meus empréstimos</CardTitle>
      </CardHeader>
      <CardContent>
        {/* renderização condicional: mensagem quando não há nenhum livro */}
        {emprestimos.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum livro emprestado.</p>
        ) : (
          <ul className="space-y-2">
            {emprestimos.map(({ id, title }) => (
              <li key={id} className="flex items-center justify-between gap-2 text-sm">
                <span>{title}</span>
                <Button size="sm" variant="outline" onClick={() => onDevolver(id)}>
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}