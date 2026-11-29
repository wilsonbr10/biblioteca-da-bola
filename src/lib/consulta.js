/**
 * Finge que faz uma consulta no servidor, demora 800 ms pra responder.
 * @param {{available: boolean}} book
 * @returns {Promise<boolean>}
 */
export function consultarDisponibilidade(book) {
  return new Promise((resolve) => {
    // o setTimeout joga o resolve pra fila de macrotasks,
    // por isso a resposta só chega depois do código normal terminar
    setTimeout(() => resolve(book.available), 800)
  })
}