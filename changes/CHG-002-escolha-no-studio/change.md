# CHG-002 — Escolha do próximo trabalho no Studio

## Identidade

- Necessidades ativas [N01 Workspace](../refinement/problems/PRB-001-content-deck.md#n01-workspace) na abertura da aplicação, [N05 Escolha e curadoria](../refinement/problems/PRB-001-content-deck.md#n05-escolha-e-curadoria), [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação) e [N09 Continuidade cognitiva e contextual](../refinement/problems/PRB-001-content-deck.md#n09-continuidade-cognitiva-e-contextual).

## Context

Ao abrir o Studio, o usuário identifica o próximo trabalho nas tabelas ou na Busca, consulta sua descrição e chega à página do item em um clique. A ordem visual define prioridade e cada lista tem paginação própria. As preferências de organização persistem.

- **Situação.** As regras aprovadas de listas e busca estão na Spec. Engenharia definiu as fronteiras de leitura, derivação e preferências. A integração real usa a rota e as superfícies da CHG-001. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** Para uso com o acervo real, as listas leem conteúdos, estados, datas, descrições e tags da [CHG-001](../CHG-001-escrita-e-revisao-studio/change.md#context) e abrem a página do item. A priorização pode ser avaliada com um acervo preparado, independentemente da origem dos itens.
- **Referências.** [Listas e prioridade no Studio](../refinement/problems/PRB-001-content-deck.md#listas-e-prioridade-no-studio) · [Escolher trabalho no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escolher-trabalho-no-studio)

### Linhagem contextual

| Batch no [registro](../registry/batches.yaml) | Relação | Contribuição |
| --- | --- | --- |
| BATCH-001 | co-refined | [Caso de uso — Studio como página inicial](../refinement/problems/PRB-001-content-deck.md#caso-de-uso--studio-como-página-inicial) |
| BATCH-002 e BATCH-003 | co-refined | [Exploração da escolha no Studio](../refinement/problems/PRB-001-content-deck.md#exploração-da-escolha-no-studio) · [Foco e frequência de escrita](../refinement/problems/PRB-001-content-deck.md#foco-e-frequência-de-escrita) |
| BATCH-006, BATCH-008, BATCH-009 e BATCH-010 | co-refined | [Listas e prioridade no Studio](../refinement/problems/PRB-001-content-deck.md#listas-e-prioridade-no-studio) · [Retorno sobre a grade do Studio](../refinement/problems/PRB-001-content-deck.md#retorno-sobre-a-grade-do-studio) |
| BATCH-012 | co-refined | [Necessidades de UX confirmadas no protótipo](../refinement/problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo) |
| BATCH-013 | co-refined | [Escolher trabalho no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escolher-trabalho-no-studio) |
| BATCH-021 | co-refined | [CHG-002 Listas, busca e preferências](../refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências) |
| BATCH-022 | co-refined | [VAL-002 Validar a escolha de trabalho no Studio](validation-ticket.md) |
| BATCH-023 | co-refined | [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução) |

## Registro da transformação

### Problem & Requirements

Listas visíveis, urgência de revisão e descrição sob demanda reduzem o esforço de decidir onde trabalhar. A mesma regra de prioridade vale antes e depois de paginar. Ver [comportamento das listas e da busca](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-das-listas-e-da-busca) e [pendências das listas e da busca](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#pendências-das-listas-e-da-busca).

### Engineering

A escolha usa leitura reativa do acervo e das tags, derivação determinística e preferências versionadas. As regras aprovadas continuam na Spec. A fronteira permite verificar a derivação com dados preparados e integrar pela rota pública do conteúdo.

[Leitura e preferências](../../docs/contracts/acervo-local.md#leitura-e-preferências-da-escolha) · [Escolha e navegação](../../docs/flows/primeiro-recorte.md#escolha-e-navegação) · [Passagem por ticket](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-002](validation-ticket.md).

[Unidades de execução da CHG-002](tickets.md).

Ver [CHG-002 Listas, busca e preferências](../refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências) para os mecanismos táticos, a verificação e as propostas de produto deste recorte.
