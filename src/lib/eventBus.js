// aqui ficam guardadas as funções que querem ouvir os eventos
// usei Set pra não correr o risco de inscrever a mesma função duas vezes
const ouvintes = new Set()

// contador só pra dar um id diferente pra cada evento
let contador = 0

/**
 * Inscreve uma função para receber os eventos.
 * @param {(evento: {id: number, mensagem: string}) => void} fn
 * @returns {() => void} função para cancelar a inscrição
 */
export function subscribe(fn) {
  ouvintes.add(fn)

  // retorna o unsubscribe, o useEffect vai usar isso no cleanup
  return () => {
    ouvintes.delete(fn)
  }
}

/**
 * Avisa todos os ouvintes que uma ação aconteceu.
 * @param {string} mensagem
 */
export function emit(mensagem) {
  contador += 1

  // o id vai servir de key quando o painel listar as atividades
  const evento = { id: contador, mensagem }

  ouvintes.forEach((fn) => fn(evento))
}