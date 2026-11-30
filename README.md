# Biblioteca da Bola

Catálogo de uma biblioteca digital com livros sobre futebol e seus maiores craques.
Projeto do Trabalho 02 de Programação e Tecnologias para Aplicações Cliente (IFMS),
feito com React + Vite + Tailwind CSS v4 + shadcn/ui.

Os livros do catálogo são fictícios e foram criados só para o trabalho.

## Como rodar

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

## O que o projeto faz

- Catálogo com 12 livros em 5 gêneros, com filtro por gênero.
- Empréstimo e devolução de livros, com contador no cabeçalho.
- Reserva por e-mail com validação.
- Consulta de disponibilidade com resposta demorada.
- Painel de atividade com as 5 últimas ações.
- Tema claro e escuro.

## Decisões técnicas

- **Dados separados da interface:** o catálogo fica em `src/data/books.js`.
- **Lifting state up:** o gênero ativo e os empréstimos ficam no `App` e vão por props para os filhos.
- **Estado mínimo:** o contador `Empréstimos (n)` é calculado a partir de `emprestimos.length`, sem segundo estado. A lista filtrada também é calculada a cada render.
- **Atualização imutável:** uso spread e `filter` nos arrays do estado, nunca `push` ou `splice`.
- **Dark mode por classe:** a classe `dark` fica no elemento raiz do `App`, e o Tailwind v4 declara a estratégia com `@custom-variant dark` no `index.css`.
- **Observer:** o painel de atividade recebe os eventos por um event bus (`src/lib/eventBus.js`), sem props.
- **shadcn/ui:** uso `Button`, `Input` e `Card`.

## RF7: ordem de execução no console

Pergunta: o que aparece primeiro no console, o `console.log('sincrono')`, o `console.log('microtask')` (dentro de um `Promise.then`) ou o `console.log('macrotask')` (dentro de um `setTimeout`)? Por quê?

```js
console.log('sincrono')
Promise.resolve().then(() => console.log('microtask'))
setTimeout(() => console.log('macrotask'), 0)
```

Ordem no console: **sincrono → microtask → macrotask**.

- O `console.log('sincrono')` é código normal e roda direto na **call stack**, por isso sai primeiro.
- O callback do `Promise.then` vai para a fila de **microtasks**. O event loop esvazia essa fila assim que a call stack fica vazia, antes de pegar qualquer outra coisa.
- O callback do `setTimeout` vai para a fila de **macrotasks** (callback queue). Ela só é atendida depois que a call stack está vazia e as microtasks acabaram, mesmo com o tempo em 0 ms.

No projeto, `consultarDisponibilidade` (`src/lib/consulta.js`) usa `Promise` e `setTimeout` de 800 ms para simular a resposta de um servidor. Enquanto espera, o card mostra "Consultando..." e depois exibe o resultado.

## Diagrama do Observer

O painel de atividade não recebe props. Quem faz a ação publica um evento no event bus, e o painel, que se inscreveu, recebe.

```mermaid
flowchart LR
  A[App: filtro, empréstimo, devolução] -->|emit| B((eventBus))
  C[ReservationForm: reserva] -->|emit| B
  D[BookCard: consulta] -->|emit| B
  B -->|evento| E[ActivityPanel]
  E -->|subscribe no useEffect| B
```

| Quem | O que faz |
| --- | --- |
| `App`, `ReservationForm`, `BookCard` | chamam `emit(mensagem)` quando algo acontece |
| `eventBus` (`src/lib/eventBus.js`) | guarda os ouvintes num `Set` e avisa todos a cada `emit` |
| `ActivityPanel` | chama `subscribe` dentro de um `useEffect` e guarda as 5 últimas ações |
| cleanup do `useEffect` | chama o unsubscribe ao desmontar, evitando eventos duplicados |

## Capturas de tela

**Desktop**

![Desktop](docs/desktop.png)

**Celular**

![Celular](docs/celular.png)

**Tema escuro**

![Tema escuro](docs/escuro.png)

## Commits

```
38b3a75 docs: capturas de tela no README
71c4e8d docs: adiciona capturas de tela
bcb6687 docs: capturas de tela
b631814 fix: botão de tema legível no tema escuro
71f094e docs: resposta do RF7 e diagrama do Observer no README
b4ced67 docs: README com instruções e decisões técnicas
7876d05 chore: remove App.css não utilizado
be89ff4 feat: consulta de disponibilidade com Promise e setTimeout
5f4b792 feat: painel de atividade com observer e useEffect
4027ce2 feat: formulário de reserva com validação
f25cf01 feat: empréstimos com contador e devolução
456d59b feat: filtro por gênero com estado elevado
a9e5d4e feat: header, footer e grade responsiva de livros
a968524 feat: catálogo de livros, event bus e simulação de consulta
403d197 chore: shadcn/ui configurado com button, input e card
337299d chore: tailwind v4 configurado
6daa5d2 chore: projeto vite com react criado
cb26bfb Initial commit
```