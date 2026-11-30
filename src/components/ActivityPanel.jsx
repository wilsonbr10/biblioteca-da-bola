import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { subscribe } from "@/lib/eventBus"

export default function ActivityPanel() {
  // começa vazio, as atividades chegam pelo event bus (sem props)
  const [atividades, setAtividades] = useState([])

  useEffect(() => {
    // se inscreve ao montar o painel
    const cancelar = subscribe((evento) => {
      // atualização funcional e imutável, guarda só as 5 últimas
      setAtividades((anteriores) => [evento, ...anteriores].slice(0, 5))
    })

    // cleanup: ao desmontar, cancela a inscrição pra não duplicar eventos
    return cancelar
  }, []) // [] porque só precisa se inscrever uma vez

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade recente</CardTitle>
      </CardHeader>
      <CardContent>
        {atividades.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma atividade ainda.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {atividades.map(({ id, mensagem }) => (
              // o id do evento é único, serve de key
              <li key={id}>• {mensagem}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}