# CHG-003 — Importação e exportação do Studio

## Identidade

- Necessidades ativas [N03 Representação e manipulação](../refinement/problems/PRB-001-content-deck.md#n03-representação-e-manipulação), [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade) e [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação).

## Context

O usuário traz rascunhos de um agente externo por JSONC, escolhe o que importar e resolve conflitos antes de alterar o acervo. Também escolhe o que levar em JSON, a partir de todo o acervo do Studio.

- **Situação.** Fluxo e regras de conflito delimitados para Engenharia. O contrato de arquivo ainda será definido. Produto precisa confirmar a eventual utilidade de um prazo distinto da revisão e de uma especificação separada no arquivo.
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

## Registro da transformação

### Problem & Requirements

O arquivo é a ponte com o agente externo e permite preservar ou trocar itens escolhidos. A [aceitação dos arquivos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-dos-arquivos-do-studio) cobre seleção, conflitos e preservação de datas.
