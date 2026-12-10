# CHG-003 — Importação e exportação do Studio

## Identidade

- Necessidades ativas [N03 Representação e manipulação](../refinement/problems/PRB-001-content-deck.md#n03-representação-e-manipulação), [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade) e [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação).

## Context

O usuário traz rascunhos de um agente externo por JSONC, escolhe o que importar e resolve conflitos antes de alterar o acervo. Também escolhe o que levar em JSON, a partir de todo o acervo do Studio.

- **Situação.** Engenharia definiu o formato de intercâmbio Studio v1 e o protocolo de prévia, revalidação e confirmação atômica. A integração usa o acervo e as operações da CHG-001. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** A importação e a exportação usam o acervo local e as regras de identificação e estado. O conflito com um concluído depende da reabertura na página do item, da [CHG-001](../CHG-001-escrita-e-revisao-studio/change.md#context). A seleção de arquivos cobre o acervo independentemente da paginação das listas.
- **Referências.** [Dados de negócio para importação e exportação](../refinement/problems/PRB-001-content-deck.md#dados-de-negócio-para-importação-e-exportação) · [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Importar e exportar conteúdos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#importar-e-exportar-conteúdos-do-studio)

- **Validação atual.** Accepted. A troca seletiva por arquivos, o bloqueio por estado e a revalidação de conflitos passaram no Chromium. [Veredito e publicação](#closure)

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
| BATCH-026 | related | [Validação independente do recorte](#validation) e [evidências](#evidence) |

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

### Execution

A rota inicial do Studio reúne as ações de importar e exportar. O Module `studio-files` concentra o codec, o esquema gerado do modelo Zod e os diálogos. O Module Studio oferece as operações de confirmação e de leitura consistente sobre o acervo e o catálogo de tags. A prévia reage a mudanças em outra aba, e a confirmação relê presença, revisão e estado na transação. [Importação](tickets.md#resultado-de-execução-do-tkt-003-01) · [Exportação](tickets.md#resultado-de-execução-do-tkt-003-02)

#### Resultado de execução do VAL-003

A jornada Playwright usa uma amostra JSONC, o build servido e IndexedDB real. Reabre um conflito em outra aba, confirma a seleção e baixa um JSON para reimportá-lo em contexto limpo. Os casos complementares cobrem o bloqueio do lote diante de nova revisão, arquivo ilegível, entrada inválida e IDs repetidos. O roteiro descreve os resultados observáveis, as quatro capturas, a comparação visual e o JSON anexado. [Teste](../../apps/web/tests/studio-exchange.spec.ts) · [Amostra](../../apps/web/tests/fixtures/studio-exchange.jsonc) · [Roteiro](../../apps/web/tests/studio-exchange.md) · [Referência de conflito](../../apps/web/tests/studio-exchange.spec.ts-snapshots/studio-conflito-bloqueado-chromium-linux.png)

Sobre `9328f2f` com as alterações em trabalho, passaram a instalação congelada offline, `pnpm check` com 12 testes Vitest e `pnpm test:e2e --repeat-each=3` com 51 execuções. As três repetições da jornada geraram as quatro capturas, o arquivo exportado e o resultado da comparação no relatório HTML. A referência foi exercitada em Chromium Linux com Playwright 1.65.2, Node 26.14.0, pnpm 12.26.0 e as bibliotecas e fontes locais. A comparação permite até 0,2% de pixels diferentes. O build conserva o aviso anterior sobre o tamanho do pacote do editor Markdown.

### Validation

**Accepted.** A avaliação confirmou a [aceitação dos arquivos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-dos-arquivos-do-studio), o [contrato Studio v1](../../docs/contracts/intercambio-local.md#arquivo-studio-versão-1) e o [VAL-003](validation-ticket.md). A prévia de JSONC preservou a versão local e manteve os novos itens fora do acervo até a confirmação. Com Tab e Enter, o link abriu a versão local em outra aba. A substituição ficou bloqueada enquanto o item estava Concluído. Reabri-lo atualizou a prévia e liberou uma nova escolha.

Na confirmação, a seleção incluiu a substituição e o novo item marcado. O terceiro ficou de fora. Uma escrita concorrente invalidou a substituição escolhida e nenhuma parte do lote foi aplicada antes de nova confirmação. Um arquivo ilegível não abriu a prévia seletiva. IDs duplicados e entradas inválidas ficaram inelegíveis, preservando as independentes. Os três itens exportados, incluindo uma revisão fora da primeira página, entraram em um contexto limpo com seu conteúdo, estado, tags e datas.

## Evidence

[Roteiro VAL-003 e esquema publicado](../../apps/web/tests/studio-exchange.md) · [Identidade, ambiente e comandos](/tmp/content-deck-validator.d0rEEX/evidence/README.md) · [Relatório Chromium](/tmp/content-deck-validator.d0rEEX/evidence/playwright-report/index.html). Passaram os três testes de `studio-exchange.spec.ts`. Conferi as duas versões legíveis, ação bloqueada no conflito e habilitada após reabertura nas [capturas](/tmp/content-deck-validator.d0rEEX/evidence/attachments/). O recorte do conflito bloqueado correspondeu pixel a pixel à referência. O [JSON baixado](/tmp/content-deck-validator.d0rEEX/evidence/attachments/studio-arquivo-exportado) contém exatamente `ensaio-local`, `artigo-novo` e `revisao-apoio-6`. Preservou os marcadores Markdown, os instantes fornecidos e a omissão das datas ausentes.

O [ensaio complementar](/tmp/content-deck-validator.d0rEEX/evidence/verify-browser-results.json) importou um Concluído com `2024-02-29`, rejeitou o dia inexistente `2026-02-29`, conferiu a proteção da escrita e a deduplicação das duas grafias da mesma tag. O [JSON reexportado](/tmp/content-deck-validator.d0rEEX/evidence/chg-003-datas-exportadas.json) preservou o identificador sensível a maiúsculas, a fonte, a publicação e a grafia original do instante `2024-02-29T23:20:00-03:00`. O `pnpm check` também verificou a equivalência entre o esquema de entrada publicado e o modelo executável.

## Closure

Accepted. A prova cobre o intercâmbio seletivo entre contextos do Chromium, a preservação dos campos e os conflitos concorrentes exercitados.

Publicação pendente. A árvore avaliada inclui mudanças locais e segue sem commit ou PR desta avaliação.
