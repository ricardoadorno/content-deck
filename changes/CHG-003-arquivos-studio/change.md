# CHG-003 — Importação e exportação do Studio

## Identidade

- Necessidades ativas [N03 Representação e manipulação](../refinement/problems/PRB-001-content-deck.md#n03-representação-e-manipulação), [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade) e [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação).

## Context

O usuário traz rascunhos de um agente externo por JSONC, escolhe o que importar e resolve conflitos antes de alterar o acervo. Também escolhe o que levar em JSON, a partir de todo o acervo do Studio.

- **Situação.** Engenharia definiu o formato de intercâmbio Studio v1 e o protocolo de prévia, revalidação e confirmação atômica. A integração usa o acervo e as operações da CHG-001. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** A importação e a exportação usam o acervo local e as regras de identificação e estado. O conflito com um concluído depende da reabertura na página do item, da [CHG-001](../CHG-001-escrita-e-revisao-studio/change.md#context). A seleção de arquivos cobre o acervo independentemente da paginação das listas.
- **Referências.** [Dados de negócio para importação e exportação](../refinement/problems/PRB-001-content-deck.md#dados-de-negócio-para-importação-e-exportação) · [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Importar e exportar conteúdos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#importar-e-exportar-conteúdos-do-studio)

- **Validação atual.** Accepted. A ida e volta do Studio preservou os instantes testados, inclusive segundos intercalares confirmados. [Veredito atual](#veredito-do-batch-030)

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
| BATCH-027 | related | [Revalidação independente](#revalidação-batch-027) e [evidência do batch](#evidência-do-batch-027) |
| BATCH-028 | co-refined | [Encaminhamento de Engenharia](#encaminhamento-de-engenharia-do-batch-028) |
| BATCH-030 | related | [Revalidação dos ajustes](#revalidação-batch-030) e [evidência](#evidência-do-batch-030) |

## Registro da transformação

### Problem & Requirements

O arquivo é a ponte com o agente externo e permite preservar ou trocar itens escolhidos. A [aceitação dos arquivos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-dos-arquivos-do-studio) cobre seleção, conflitos e preservação de datas.

### Engineering

O formato Studio v1 compartilha um envelope entre entrada JSONC e saída JSON. A prévia é leitura. A confirmação relê revisões e bloqueio de Concluído e grava o lote e as tags atomicamente.

[Arquivo Studio v1](../../docs/contracts/intercambio-local.md#arquivo-studio-versão-1) · [Confirmação e concorrência](../../docs/contracts/intercambio-local.md#confirmação-e-concorrência) · [Passagem por ticket](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)

#### Encaminhamento de Engenharia do BATCH-028

Manter a compatibilidade de instantes RFC 3339 no arquivo Studio v1, incluindo frações abaixo de 1 ms e segundos intercalares confirmados. Preservar a string integral, usar o interpretador comum na validação e alinhar o esquema publicado. [Ajustes e critérios para o Executor](../refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor)

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-003](validation-ticket.md).

[Unidades de execução da CHG-003](tickets.md).

Ver [CHG-003 Intercâmbio do Studio](../refinement/SPEC-001-primeiro-recorte.md#chg-003-intercâmbio-do-studio) para os mecanismos táticos, a verificação e as propostas de produto deste recorte.

### Execution

A rota inicial do Studio reúne as ações de importar e exportar. O Module `studio-files` concentra o codec, o esquema gerado do modelo Zod e os diálogos. O Module Studio oferece as operações de confirmação e de leitura consistente sobre o acervo e o catálogo de tags. A prévia reage a mudanças em outra aba, e a confirmação relê presença, revisão e estado na transação. [Importação](tickets.md#resultado-de-execução-do-tkt-003-01) · [Exportação](tickets.md#resultado-de-execução-do-tkt-003-02)

#### Resultado de execução do VAL-003

A jornada Playwright usa uma amostra JSONC, o build servido e IndexedDB real. Reabre um conflito em outra aba, confirma a seleção e baixa um JSON para reimportá-lo em contexto limpo. Os casos complementares cobrem o bloqueio do lote diante de nova revisão, arquivo ilegível, entrada inválida e IDs repetidos. O roteiro descreve os resultados observáveis, as quatro capturas, a comparação visual e o JSON anexado. [Teste](../../apps/web/tests/studio-exchange.spec.ts) · [Amostra](../../apps/web/tests/fixtures/studio-exchange.jsonc) · [Roteiro](../../apps/web/tests/studio-exchange.md) · [Referência de conflito](../../apps/web/tests/studio-exchange.spec.ts-snapshots/studio-conflito-bloqueado-chromium-linux.png)

Sobre `9328f2f` com as alterações em trabalho, passaram a instalação congelada offline, `pnpm check` com 12 testes Vitest e `pnpm test:e2e --repeat-each=3` com 51 execuções. As três repetições da jornada geraram as quatro capturas, o arquivo exportado e o resultado da comparação no relatório HTML. A referência foi exercitada em Chromium Linux com Playwright 1.65.2, Node 26.14.0, pnpm 12.26.0 e as bibliotecas e fontes locais. A comparação permite até 0,2% de pixels diferentes. O build conserva o aviso anterior sobre o tamanho do pacote do editor Markdown.

#### Correções do BATCH-028

O codec e o esquema Studio v1 usam a forma estrutural do interpretador RFC 3339. O runtime verifica calendário, offset e segundo intercalar usando a tabela local do IERS até o Bulletin C 72. O JSON exportado conserva as strings decodificadas da entrada e as omissões dos campos. Um segundo intercalar fora da cobertura recebe diagnóstico no próprio campo. [Passagem para o Executor](../refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor)

Na base `fa001af49d66ea71db178d351b224dc3fd605b4a` com as alterações locais, `pnpm check` passou com 18 testes Vitest, e `pnpm test:e2e` passou com 22 cenários Chromium sobre o build servido. Ambiente Debian WSL, Node 26.14.0, pnpm 12.26.0 e Playwright 1.65.2, com bibliotecas e fontes locais. O build preserva o aviso de tamanho do pacote Markdown. O SHA-256 do manifesto de hashes dos arquivos rastreados e novos em `apps/web/src` e `apps/web/tests`, ordenados por caminho, é `d727ff80102a02675d5bc80d7bb6e423322364b2f45388b6cc85d5d65eb987df`.

Reexecutar VAL-003 e o cenário dirigido com segundos intercalares, frações longas, offsets, letras minúsculas e valores ausentes. Conferir a rejeição por campo de data impossível, offset inválido e segundo intercalar sem evento confirmado, com as demais entradas selecionáveis. [Codec e esquema](../../apps/web/src/modules/studio-files/studio-codec.test.ts) · [Importação e exportação](../../apps/web/tests/studio-exchange.spec.ts)

### Validation

**Accepted.** A avaliação confirmou a [aceitação dos arquivos do Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-dos-arquivos-do-studio), o [contrato Studio v1](../../docs/contracts/intercambio-local.md#arquivo-studio-versão-1) e o [VAL-003](validation-ticket.md). A prévia de JSONC preservou a versão local e manteve os novos itens fora do acervo até a confirmação. Com Tab e Enter, o link abriu a versão local em outra aba. A substituição ficou bloqueada enquanto o item estava Concluído. Reabri-lo atualizou a prévia e liberou uma nova escolha.

Na confirmação, a seleção incluiu a substituição e o novo item marcado. O terceiro ficou de fora. Uma escrita concorrente invalidou a substituição escolhida e nenhuma parte do lote foi aplicada antes de nova confirmação. Um arquivo ilegível não abriu a prévia seletiva. IDs duplicados e entradas inválidas ficaram inelegíveis, preservando as independentes. Os três itens exportados, incluindo uma revisão fora da primeira página, entraram em um contexto limpo com seu conteúdo, estado, tags e datas.

#### Revalidação BATCH-027

O VAL-003 passou em prévia, seleção, conflito, reabertura em outra aba e ida e volta. O ensaio dirigido confirmou que `2016-12-31T23:59:60Z` torna inelegível uma entrada que o contrato de instantes RFC 3339 prevê aceitar. A janela de corrida é coberta na fronteira de armazenamento e o navegador cobre a invalidação reativa. [Matriz de critérios](../registry/evidence/BATCH-027/README.md#matriz-de-critérios)

#### Revalidação BATCH-030

O cenário do BATCH-027 deixou de falhar. O codec e o esquema foram exercitados com frações longas, offsets equivalentes, segundo intercalar e valores ausentes. O ciclo de exportação preservou a grafia recebida. Data impossível, offset inválido e segundo intercalar inelegível receberam erro por campo, com seleção preservada para as demais entradas. [Critérios e resultados](../registry/evidence/BATCH-030/README.md#critérios-e-resultados)

## Evidence

[Roteiro VAL-003 e esquema publicado](../../apps/web/tests/studio-exchange.md) · [Identidade, ambiente e comandos](/tmp/content-deck-validator.d0rEEX/evidence/README.md) · [Relatório Chromium](/tmp/content-deck-validator.d0rEEX/evidence/playwright-report/index.html). Passaram os três testes de `studio-exchange.spec.ts`. Conferi as duas versões legíveis, ação bloqueada no conflito e habilitada após reabertura nas [capturas](/tmp/content-deck-validator.d0rEEX/evidence/attachments/). O recorte do conflito bloqueado correspondeu pixel a pixel à referência. O [JSON baixado](/tmp/content-deck-validator.d0rEEX/evidence/attachments/studio-arquivo-exportado) contém exatamente `ensaio-local`, `artigo-novo` e `revisao-apoio-6`. Preservou os marcadores Markdown, os instantes fornecidos e a omissão das datas ausentes.

O [ensaio complementar](/tmp/content-deck-validator.d0rEEX/evidence/verify-browser-results.json) importou um Concluído com `2024-02-29`, rejeitou o dia inexistente `2026-02-29`, conferiu a proteção da escrita e a deduplicação das duas grafias da mesma tag. O [JSON reexportado](/tmp/content-deck-validator.d0rEEX/evidence/chg-003-datas-exportadas.json) preservou o identificador sensível a maiúsculas, a fonte, a publicação e a grafia original do instante `2024-02-29T23:20:00-03:00`. O `pnpm check` também verificou a equivalência entre o esquema de entrada publicado e o modelo executável.

### Evidência do BATCH-027

Revisão avaliada `fa001af49d66ea71db178d351b224dc3fd605b4a`. [Execução e relatórios](../registry/evidence/BATCH-027/README.md#revisão-e-execução) · [Comparação com o protótipo](../registry/evidence/BATCH-027/README.md#protótipo-executável-e-aplicação) · [Adoção do DeckJam UI](../registry/evidence/BATCH-027/README.md#adoção-do-deckjam-ui)

### Evidência do BATCH-030

Base `fa001af49d66ea71db178d351b224dc3fd605b4a` com alterações locais identificadas no manifesto. [Execução e manifesto](../registry/evidence/BATCH-030/README.md#escopo-e-revisão) · [Resultados](../registry/evidence/BATCH-030/README.md#critérios-e-resultados)

## Closure

### Veredito do BATCH-030

Accepted na árvore reavaliada. O intercâmbio atende ao handoff de Engenharia e ao perfil RFC 3339 documentado. Publicação pendente, sem commit ou PR desta avaliação.

### Veredito do BATCH-027

Revision. Retornar ao Executor a aceitação de instantes válidos segundo o contrato vigente. Qualquer restrição ao formato depende de decisão explícita de Engenharia e atualização do contrato. A publicação desta avaliação segue pendente, sem commit ou PR.

### Registro anterior

Accepted. A prova cobre o intercâmbio seletivo entre contextos do Chromium, a preservação dos campos e os conflitos concorrentes exercitados.

Publicação pendente. A árvore avaliada inclui mudanças locais e segue sem commit ou PR desta avaliação.
