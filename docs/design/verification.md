# Estratégia de verificação

| Evidência | Responsabilidade | Primeira aplicação |
| --- | --- | --- |
| Formatação, análise estática e tipos | Prettier, ESLint e TypeScript verificam código e configuração pertinentes. | Checkout limpo executa os mesmos comandos em desenvolvimento e CI. |
| Grafo de dependências | dependency-cruiser analisa imports resolvidos. | Exemplos representativos exercitam direção, alcance, fronteira pública e ciclos entre unidades conforme existirem. |
| Unidade e integração | Vitest e, quando necessário, Testing Library e user-event. | Cobrir APIs ou composição reais. Testes de futuras capacidades ficam próximos à unidade. |
| Navegador | Playwright verifica o build servido e axe complementa os testes de acessibilidade. | A superfície técnica renderiza UI oficial, responde ao teclado e mantém navegação após acesso direto e recarga. |
| Persistência futura | fake-indexeddb em testes isolados e IndexedDB real em navegador. | Exercitar reabertura, migrações e alterações entre abas nos recortes que dependem dessas garantias. |

## Evidência inicial da UI

A verificação integrada do scaffold deve confirmar estilos e fontes oficiais, estilos do consumidor, modo claro/escuro, foco visível, ordem do teclado e comportamento básico em tela estreita. Axe cobre regras automatizáveis. A navegação por teclado exige interação observável no teste. Regressões por imagem entram com composição estável.

O [plano](../../changes/CHG-005-scaffold-tecnico/plan.md#consumo-de-deckjam-ui) registra o build isolado do pacote local. A [validação da CHG-005](../../changes/CHG-005-scaffold-tecnico/change.md#validation) registra os testes no checkout do scaffold, a execução local do Chromium com bibliotecas do sistema extraídas temporariamente e o bloqueio histórico da instalação via Git. A estratégia atual exige instalação congelada com a cópia do Package incluída no checkout e usa as dependências de sistema do Playwright no runner. As verificações específicas da biblioteca usam os [comandos filtrados](../flows/README.md#playground-e-catálogo-da-ui). O resultado da migração está no [registro de integração](../../changes/CHG-005-scaffold-tecnico/change.md#integração-da-ui-no-workspace). O resultado de validação e o estado de publicação são registrados conforme o [fluxo ADE](../../.agents/WORKFLOW.md#descriptive-status-and-publication).
