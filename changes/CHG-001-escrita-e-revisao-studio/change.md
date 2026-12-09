# CHG-001 — Escrita e revisão no Studio

## Identidade

- Necessidades ativas [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade), [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação) e [N09 Continuidade cognitiva e contextual](../refinement/problems/PRB-001-content-deck.md#n09-continuidade-cognitiva-e-contextual).

## Context

O usuário consegue criar, retomar, editar e guardar um rascunho local, organizar suas tags e avançar por Revisão, Concluído e reabertura na própria página do conteúdo.

- **Situação.** Escopo delimitado para Engenharia. Permanecem o limite de descrição, o detalhamento do badge de salvamento e a eventual inclusão de Markdown.
- **Dependências operacionais.** A garantia de persistência local e a identidade compartilhada das tags fazem parte do recorte. O editor pode ser avaliado a partir de um rascunho novo ou existente. Listas, arquivos e mural têm escopos próprios.
- **Referências.** [Criação e revisão no Studio](../refinement/problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Escrever e revisar no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio) · [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados)

### Linhagem contextual

| Batch no [registro](../registry/batches.yaml) | Relação | Contribuição |
| --- | --- | --- |
| BATCH-001 | co-refined | [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio) e necessidades acima |
| BATCH-003 | co-refined | [Foco e frequência de escrita](../refinement/problems/PRB-001-content-deck.md#foco-e-frequência-de-escrita) |
| BATCH-010 e BATCH-011 | co-refined | [Criação e revisão no Studio](../refinement/problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Calendário direto e estado de sincronização](../refinement/problems/PRB-001-content-deck.md#calendário-direto-e-estado-de-sincronização) |
| BATCH-012 | co-refined | [Necessidades de UX confirmadas no protótipo](../refinement/problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo) |
| BATCH-013 | co-refined | [Escrever e revisar no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio) |

## Registro da transformação

### Problem & Requirements

A primeira rotina de escrita precisa funcionar a partir de um rascunho vazio e preservar o trabalho entre sessões. Os comportamentos observáveis do editor e das transições estão nos [requisitos do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) e na [aceitação do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-do-editor).
