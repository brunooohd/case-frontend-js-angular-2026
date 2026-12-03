let tarefas = [
  { id: 1, titulo: 'TAREFA 1', prioridade: 'alta', concluida: false },
  { id: 2, titulo: 'TAREFA 2', prioridade: 'media', concluida: true },
  { id: 3, titulo: 'TAREFA 3', prioridade: 'baixa', concluida: false },
];

let filtroAtual = 'todas';
let ordemAtual = 'padrao';
let proximoId = 4;

const formTarefa = document.querySelector('#form-tarefa');
const inputTitulo = document.querySelector('#input-titulo');
const selectPrioridade = document.querySelector('#select-prioridade');
const mensagemEl = document.querySelector('#mensagem');
const selectOrdem = document.querySelector('#select-ordem');
const resumoEl = document.querySelector('#resumo');
const listaEl = document.querySelector('#lista-tarefas');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

// TODO (Tarefa 4 - localStorage): carregar estado salvo ao iniciar a aplicação, se existir
function carregarEstado() {}

// TODO (Tarefa 4 - localStorage): salvar estado no localStorage ao alterar tarefas/controles
function salvarEstado() {}

formTarefa.addEventListener('submit', (event) => {
  event.preventDefault();

  const titulo = inputTitulo.value.trim();
  const prioridade = selectPrioridade.value;

  if (!titulo) {
    mensagemEl.textContent = 'Digite um título para a tarefa.';
    inputTitulo.focus();
    return;
  }

  mensagemEl.textContent = '';

  tarefas.push({
    id: proximoId++,
    titulo,
    prioridade,
    concluida: false,
  });

  inputTitulo.value = '';
  selectPrioridade.value = 'media';
  inputTitulo.focus();

  renderizar();
});

// TODO (Tarefa 1 - Filtros): implementar filtros de "pendentes" e "concluídas" (além de "todas") e destacar o botão ativo
botoesFiltro.forEach((botao) => {
  botao.addEventListener('click', () => {
    filtroAtual = botao.dataset.filtro;
    renderizar();
  });
});

selectOrdem.addEventListener('change', () => {
  ordemAtual = selectOrdem.value;
  renderizar();
});

function alternarTarefa(id) {
  tarefas = tarefas.map((tarefa) =>
    tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
  );
  renderizar();
}

// TODO (Tarefa 3 - Exclusão): implementar exclusão da tarefa pelo id
function removerTarefa(id) {}

// TODO (Tarefa 1 e Tarefa 2 - Filtro e Sort): implementar filtro (pendentes / concluídas) e ordenações (título e prioridade) sem mutar `tarefas`
function obterTarefasProcessadas() {
  return [...tarefas];
}

function criarItemTarefa(tarefa) {
  const li = document.createElement('li');
  li.className = `item-tarefa${tarefa.concluida ? ' concluida' : ''}`;

  const info = document.createElement('div');

  const spanTitulo = document.createElement('span');
  spanTitulo.className = 'titulo-tarefa';
  spanTitulo.textContent = tarefa.titulo;

  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = tarefa.prioridade;

  info.append(spanTitulo, ' ', badge);

  const acoes = document.createElement('div');
  acoes.className = 'acoes-item';

  const btnConcluir = document.createElement('button');
  btnConcluir.type = 'button';
  btnConcluir.textContent = tarefa.concluida ? 'Reabrir' : 'Concluir';
  btnConcluir.addEventListener('click', () => alternarTarefa(tarefa.id));

  const btnRemover = document.createElement('button');
  btnRemover.type = 'button';
  btnRemover.textContent = 'Remover';
  btnRemover.addEventListener('click', () => removerTarefa(tarefa.id));

  acoes.append(btnConcluir, btnRemover);
  li.append(info, acoes);

  return li;
}

function renderizar() {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.concluida).length;
  resumoEl.textContent = `Total: ${total} | Concluídas: ${concluidas}`;

  const exibidas = obterTarefasProcessadas();
  listaEl.replaceChildren();

  if (exibidas.length === 0) {
    const vazio = document.createElement('li');
    vazio.className = 'item-tarefa';
    vazio.textContent = 'Nenhuma tarefa encontrada.';
    listaEl.appendChild(vazio);
    return;
  }

  const fragmento = document.createDocumentFragment();
  exibidas.forEach((tarefa) => {
    fragmento.appendChild(criarItemTarefa(tarefa));
  });

  listaEl.appendChild(fragmento);
}

renderizar();