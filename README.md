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