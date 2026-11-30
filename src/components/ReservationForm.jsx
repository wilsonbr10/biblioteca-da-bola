import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { emit } from "@/lib/eventBus"

/**
 * Confere o formato simples de e-mail: tem "@" e um "." depois dele.
 * @param {string} valor
 * @returns {boolean}
 */
function emailValido(valor) {
  const arroba = valor.indexOf("@")
  const ponto = valor.indexOf(".", arroba)
  return arroba > 0 && ponto > arroba + 1 && !valor.endsWith(".")
}

export default function ReservationForm() {
  // input controlado: o valor do campo vem deste estado
  const [email, setEmail] = useState("")
  const [erro, setErro] = useState("")
  const [confirmacao, setConfirmacao] = useState("")

  function enviar(event) {
    // sem isso a página recarrega e o estado se perde
    event.preventDefault()

    // trim tira os espaços, então só espaços conta como vazio
    const limpo = email.trim()

    if (!limpo || !emailValido(limpo)) {
      setErro("Digite seu e-mail para continuar.")
      setConfirmacao("")
      return
    }

    setErro("")
    setConfirmacao(`Reserva registrada para ${limpo}!`)
    // avisa o painel de atividade pelo event bus
    emit(`Reserva enviada para ${limpo}`)
    setEmail("")
  }

  function aoDigitar(event) {
    setEmail(event.target.value)
    // o erro some assim que o usuário começa a corrigir
    if (erro) setErro("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar por e-mail</CardTitle>
      </CardHeader>
      <CardContent>
        {/* noValidate deixa a validação por nossa conta, não do navegador */}
        <form onSubmit={enviar} noValidate className="flex flex-col gap-2">
          <Input
            type="email"
            placeholder="seu@email.com"
            aria-label="E-mail"
            value={email}
            onChange={aoDigitar}
            className="focus:ring-2 focus:ring-yellow-400"
          />
          {erro && (
            <p role="alert" className="text-sm text-red-600">
              {erro}
            </p>
          )}
          {confirmacao && (
            <p className="text-sm text-green-700 dark:text-green-300">{confirmacao}</p>
          )}
          <Button type="submit" className="hover:bg-green-800 focus:ring-2 focus:ring-yellow-400">
            Reservar
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}