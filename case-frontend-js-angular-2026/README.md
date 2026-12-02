# Case Técnico — Frontend (HTML, CSS, JavaScript & Bônus Angular)

Bem-vindo(a)! Este case avalia fundamentos de desenvolvimento web na prática: estrutura semântica, layout e responsividade, manipulação de estado e assincronia em JavaScript, além de um **desafio bônus em Angular** caso você tenha ambiente configurado e queira aprofundar.

## Como executar sem instalar nada
1. Abra o `index.html` no navegador ou use extensões como **Live Server** (VS Code).
2. Se preferir, cole o conteúdo de `index.html`, `styles.css` e `app.js` em plataformas online como **CodePen**, **JSFiddle** ou **StackBlitz**.
3. Durante a entrevista técnica, podemos pedir que você compartilhe a tela, explique suas escolhas e faça uma pequena evolução ao vivo.

## Etapas do desafio (JavaScript puro)

### Nível 1 — Básico
- **HTML:** Completar a marcação semântica e acessibilidade básica (`<label>` associado a `<input>`, botões com tipo explícito).
- **CSS:** Estruturar o cabeçalho e o formulário com **Flexbox**, estilizar estados de foco/hover e aplicar uma regra simples de **responsividade** (`@media`).
- **JavaScript:** Adicionar itens válidos à lista, exibir mensagem simples quando o campo estiver vazio e atualizar a interface no DOM.

### Nível 2 — Médio
- **HTML:** Incluir controles de filtro (busca por texto e seleção de categoria) e área de resumo/estado vazio.
- **CSS:** Organizar os itens em **CSS Grid**, usar variáveis CSS (`:root`) e manter o layout adaptável em telas menores.
- **JavaScript:** Manter um **array de estado** como fonte única da verdade, aplicar `filter` e `reduce` (ex.: total de itens visíveis e soma de valores/horas), e evitar duplicação de eventos na renderização.

### Nível 3 — Difícil
- **HTML/Acessibilidade:** Garantir feedback acessível para estado vazio, carregamento e erro, além de foco visível.
- **CSS:** Lidar com textos longos sem quebrar os cards e manter animações/transições leves.
- **JavaScript:**
  - Aplicar **debounce** no campo de busca.
  - Carregar dados iniciais de forma assíncrona (`async`/`await` com `try`/`catch`), simulando atraso/falha e tratando estados de `loading` e erro.
  - Tratar casos de borda (busca ignorando maiúsculas/acentos, lista vazia e prevenção de inserção de HTML não escapado).

## Desafio Bônus — Angular
Veja as instruções detalhadas em `bonus-angular/README-BONUS.md`. Este bônus serve para verificar seu domínio prático de Angular (ciclo de vida, reatividade, estado e organização de componentes).

## Critérios de avaliação
- Clareza, legibilidade e organização do código.
- Domínio de fundamentos da web antes de depender de abstrações.
- Tratamento de casos de borda e experiência do usuário.
- Capacidade de explicar trade-offs durante a conversa técnica.