# CHG-003 — Importação e exportação do Studio

## Identidade

- Necessidades ativas [N03 Representação e manipulação](../refinement/problems/PRB-001-content-deck.md#n03-representação-e-manipulação), [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade) e [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação).

## Context

O usuário traz rascunhos de um agente externo por JSONC, escolhe o que importar e resolve conflitos antes de alterar o acervo. Também escolhe o que levar em JSON, a partir de todo o acervo do Studio.

- **Situação.** Engenharia definiu o formato de intercâmbio Studio v1 e o protocolo de prévia, revalidação e confirmação atômica. A integração usa o acervo e as operações da CHG-001. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** A importação e a exportação usam o acervo local e as regras de identificação e estado. O conflito com um concluído depende da reabertura na página do item, da [CHG-001](../CHG-001-escrita-e-revisao-studio/change.md#context). A seleção de arquivos cobre o acervo independentemente da paginação das listas.
- **Referências.** [Dados de negócio para importação e exportação](../refinement/problems/PRB-001-content-deck.md#dados-de-negócio-para-importação-e-exportação) · [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Importar e exportar conteúdos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#importar-e-exportar-conteúdos-do-studio)

### Linhagem contextual

| Batch no [registro](../registry/batches.yaml) | Relação | Contribuição |
| --- | --- | --- |
| BATCH-001 | co-refined | [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio) · [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade) |
| BATCH-005 e BATCH-006 | co-refined | [Dados de negócio para importação e exportação](../refinement/problems/PRB-001-content-deck.md#dados-de-negócio-para-importação-e-exportação) · [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) |
| BATCH-010 e BATCH-012 | co-refined | [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Necessidades de UX confirmadas no protótipo](../refinement/problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo) |
| BATCH-013 | inherited | [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados) · [Escrever e revisar no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio) |
| BATCH-014 | co-refined | [Importar e exportar conteúdos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#importar-e-exportar-conteúdos-do-studio) |
| BATCH-021 | co-refined | [CHG-003 Intercâmbio do Studio](../refinement/SPEC-001-primeiro-recorte.md#chg-003-intercâmbio-do-studio) |
| BATCH-022 | co-refined | [VAL-003 Validar a troca de arquivos do Studio](validation-ticket.md) |
| BATCH-023 | co-refined | [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução) |

## Registro da transformação

### Problem & Requirements

O arquivo é a ponte com o agente externo e permite preservar ou trocar itens escolhidos. A [aceitação dos arquivos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-dos-arquivos-do-studio) cobre seleção, conflitos e preservação de datas.

### Engineering

O formato Studio v1 compartilha um envelope entre entrada JSONC e saída JSON. A prévia é leitura. A confirmação relê revisões e bloqueio de Concluído e grava o lote e as tags atomicamente.

[Arquivo Studio v1](../../docs/contracts/intercambio-local.md#arquivo-studio-versão-1) · [Confirmação e concorrência](../../docs/contracts/intercambio-local.md#confirmação-e-concorrência) · [Passagem por ticket](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-003](validation-ticket.md).

[Unidades de execução da CHG-003](tickets.md).

Ver [CHG-003 Intercâmbio do Studio](../refinement/SPEC-001-primeiro-recorte.md#chg-003-intercâmbio-do-studio) para os mecanismos táticos, a verificação e as propostas de produto deste recorte.
