# Desafio Bônus — Angular (Opcional)

Este desafio é opcional e recomendado caso você tenha ambiente Angular configurado na sua máquina e queira demonstrar experiência prática no framework após concluir a base em JavaScript.

## O que fazer
Implemente uma versão do painel de atividades (com criação, filtro por texto/categoria, conclusão/remoção e carregamento assíncrono com estado de erro/carregamento) em um componente ou conjunto de componentes Angular.

## O que vamos observar na entrevista
1. **Ciclo de vida (`Lifecycle`):**
   - Onde você inicializa dados ou assinaturas (`ngOnInit` vs. `constructor`).
   - Como você libera recursos, assinaturas ou timers ao destruir o componente (`ngOnDestroy`, `takeUntilDestroyed`, `DestroyRef` ou `unsubscribe`) para evitar memory leaks.
2. **Reatividade e estado:**
   - Como você gerencia o estado reativo (por exemplo, `Observable`s com `async` pipe / operadores RxJS ou `Signals` / `computed`).
   - Imutabilidade na atualização de listas e filtros.
3. **Comunicação e template:**
   - Separação de responsabilidades entre componente, serviço e template.
   - Uso de `track` / `trackBy` em listas e prevenção de chamadas pesadas diretamente no template.