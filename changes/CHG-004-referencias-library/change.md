# CHG-004 — Acervo básico de referências da Library

## Identidade

- Necessidades ativas [N02 Library](../refinement/problems/PRB-001-content-deck.md#n02-library), [N03 Representação e manipulação](../refinement/problems/PRB-001-content-deck.md#n03-representação-e-manipulação), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade) e [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação).

## Context

O usuário guarda referências de texto e imagem no dispositivo, vê os dois tipos no mural e reutiliza as tags do Studio. O recorte inclui importação e exportação próprias da Library.

- **Situação.** Engenharia definiu as variantes de referência, a persistência de imagens e o formato Library v1. A integração do mural e da troca utiliza o catálogo da CHG-001. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** A integração com o Studio requer um acervo local e tags de identidade compartilhada. O mural e a representação das referências podem avançar sem o fluxo de arquivos do Studio.
- **Referências.** [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Guardar referências na Library](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#guardar-referências-na-library) · [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados)

### Linhagem contextual

| Batch no [registro](../registry/batches.yaml) | Relação | Contribuição |
| --- | --- | --- |
| BATCH-001 | co-refined | [N02 Library](../refinement/problems/PRB-001-content-deck.md#n02-library) |
| BATCH-006 e BATCH-009 | co-refined | [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Tabelas visíveis e mural da Library](../refinement/problems/PRB-001-content-deck.md#tabelas-visíveis-e-mural-da-library) |
| BATCH-011 | inherited | [Calendário direto e estado de sincronização](../refinement/problems/PRB-001-content-deck.md#calendário-direto-e-estado-de-sincronização), no que trata das tags compartilhadas |
| BATCH-012 | co-refined | [Necessidades de UX confirmadas no protótipo](../refinement/problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo) |
| BATCH-013 | inherited | [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados) |
| BATCH-015 | co-refined | [Guardar referências na Library](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#guardar-referências-na-library) |
| BATCH-021 | co-refined | [CHG-004 Acervo e intercâmbio da Library](../refinement/SPEC-001-primeiro-recorte.md#chg-004-acervo-e-intercâmbio-da-library) |
| BATCH-022 | co-refined | [VAL-004 Validar o acervo e a troca da Library](validation-ticket.md) |
| BATCH-023 | co-refined | [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução) |

## Registro da transformação

### Problem & Requirements

O repertório inicial precisa reunir texto e imagem em uma superfície de consulta e permitir que o usuário traga e leve referências. Ver [comportamento da Library](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-da-library) e [pendências da Library](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#pendências-da-library).

### Engineering

A Library guarda referências de texto ou imagem com Blob na mesma linha, usa as tags do catálogo comum e tem arquivo JSON v1 com imagens incorporadas. O contrato define mídia, limites e a confirmação atômica por revisão.

[Referências](../../docs/contracts/acervo-local.md#referências-da-library) · [Arquivo Library v1](../../docs/contracts/intercambio-local.md#arquivo-library-versão-1) · [Mídia e limites](../../docs/contracts/intercambio-local.md#mídia-e-limites-da-library) · [Passagem por ticket](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-004](validation-ticket.md).

[Unidades de execução da CHG-004](tickets.md).

Ver [CHG-004 Acervo e intercâmbio da Library](../refinement/SPEC-001-primeiro-recorte.md#chg-004-acervo-e-intercâmbio-da-library) para os mecanismos táticos, a verificação e as propostas de produto deste recorte.
