# Desafio Angular: Monitor de Tempo com Lifecycle e RxJS

## Objetivo
**Ciclo de vida do Angular** (`OnInit`, `OnDestroy` ou `DestroyRef`) e **RxJS** (`interval`, `map`, `shareReplay`, `takeUntil`) para controlar streams de tempo, sincronização entre instâncias e limpeza de memória.

## Requisitos
1. **Adicionar Cronômetro (5 min):** Insere um rótulo rosa com contagem regressiva individual de 1 minutos (`01:00` até `00:00`). Cada cronômetro deve iniciar seu próprio fluxo no ciclo de vida do componente e encerrá-lo ao ser removido/destruído.
2. **Adicionar Hora Atual:** Insere um rótulo azul exibindo o horário atual (`HH:mm:ss`). Todas as instâncias ativas devem compartilhar o **mesmo stream RxJS** e exibir exatamente o mesmo instante.
3. **Remover Item:** Cada rótulo deve ter um botão para removê-lo da tela, garantindo que sua assinatura RxJS seja encerrada sem memory leaks.
4. **Performance:** Todos os componentes devem utilizar `ChangeDetectionStrategy.OnPush`.

## Tarefas (`TODO`s)
- **TODO 1 (`src/app/services/clock.service.ts`):** Criar um stream compartilhado (`shareReplay`) que emita a hora atual sincronizada a cada segundo apenas enquanto houver inscritos.
- **TODO 2 (`src/app/components/countdown-label/countdown-label.component.ts`):** Iniciar a contagem regressiva de 60 segundos (`01:00`) no `ngOnInit` e encerrar a assinatura no `ngOnDestroy`.
- **TODO 3 (`src/app/components/clock-label/clock-label.component.ts`):** Consumir o stream compartilhado do `ClockService` mantendo `ChangeDetectionStrategy.OnPush`.
- **TODO 4 (`src/app/app.component.ts`):** Implementar a adição e remoção de itens sem recriar ou resetar os contadores já ativos na tela.

## Como rodar
```bash
npm install
npm start
```
