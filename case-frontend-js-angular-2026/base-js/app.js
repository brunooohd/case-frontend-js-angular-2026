// Estado inicial da aplicação
let itens = [];

const form = document.querySelector('#form-item');
const inputTitulo = document.querySelector('#titulo-item');
const feedbackEl = document.querySelector('#mensagem-feedback');
const listaEl = document.querySelector('#lista-itens');

// TODO [Nível 1 - JS]:
// 1. Escutar o submit do formulário e evitar recarregamento da página (event.preventDefault()).
// 2. Validar se o título está vazio após trim(); se estiver vazio, mostrar mensagem em feedbackEl e focar o input.
// 3. Criar o item, adicionar à lista e atualizar a tela.

// TODO [Nível 2 - JS]:
// 1. Manter o array `itens` como fonte da verdade (com id, titulo, categoria e horas/valor).
// 2. Implementar filtros por texto e categoria usando `filter`.
// 3. Calcular totais com `reduce` e renderizar os cards de forma limpa (sem acumular listeners duplicados).
// 4. Permitir marcar/concluir ou remover um item atualizando o estado.

// TODO [Nível 3 - JS]:
// 1. Criar função `debounce` para atrasar a filtragem durante a digitação na busca.
// 2. Criar função assíncrona `carregarItensIniciais()` com `async/await` e `try/catch` (pode simular uma Promise com
//    delay/erro ou buscar de um JSON/endpoint mockado), controlando estados de loading, erro e dados vazios.
// 3. Normalizar strings (ex.: minúsculas e remoção de acentos) na busca e evitar inserção de HTML bruto (usar textContent).

function renderizar() {
  // Implemente a renderização de acordo com o nível alcançado
}