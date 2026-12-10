# CHG-004 — Acervo básico de referências da Library

## Identidade

- Necessidades ativas [N02 Library](../refinement/problems/PRB-001-content-deck.md#n02-library), [N03 Representação e manipulação](../refinement/problems/PRB-001-content-deck.md#n03-representação-e-manipulação), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade) e [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação).

## Context

O usuário guarda referências de texto e imagem no dispositivo, vê os dois tipos no mural e reutiliza as tags do Studio. O recorte inclui importação e exportação próprias da Library.

- **Situação.** Engenharia definiu as variantes de referência, a persistência de imagens e o formato Library v1. A integração do mural e da troca utiliza o catálogo da CHG-001. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** A integração com o Studio requer um acervo local e tags de identidade compartilhada. O mural e a representação das referências podem avançar sem o fluxo de arquivos do Studio.
- **Referências.** [Library e troca de arquivos](../refinement/problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Guardar referências na Library](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#guardar-referências-na-library) · [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados)

- **Validação atual.** Accepted. O mural, as tags compartilhadas e a troca seletiva de texto e imagem passaram na revisão avaliada. [Veredito e publicação](#closure)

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
| BATCH-026 | related | [Validação independente do recorte](#validation) e [evidências](#evidence) |
| BATCH-027 | related | [Revalidação independente](#revalidação-batch-027) e [evidência do batch](#evidência-do-batch-027) |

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

### Execution

O Module Library foi integrado ao App com armazenamento de referências no IndexedDB v4. O mural usa cartões DeckJam UI e associa cada referência aos IDs do catálogo de tags. O intercâmbio usa JSON estrito, valida as imagens antes da prévia e aplica a seleção em transação protegida por revisão. [Mural](tickets.md#resultado-de-execução-do-tkt-004-01) · [Intercâmbio](tickets.md#resultado-de-execução-do-tkt-004-02)

#### Resultado de execução do VAL-004

A jornada Playwright usa o build servido, IndexedDB real, seleção de um PNG, outra aba para renomeação de tag e um contexto limpo para a reimportação. Os cenários complementares exercitam imagens inválidas e uma substituição desatualizada pela gravação de outra aba. O roteiro descreve as quatro capturas, o JSON anexado e a verificação de conteúdo e mídia. [Teste](../../apps/web/tests/library-flow.spec.ts) · [Roteiro](../../apps/web/tests/library-flow.md) · [Referência de desktop](../../apps/web/tests/library-flow.spec.ts-snapshots/library-mural-desktop-chromium-linux.png)

Sobre `9328f2f` com as alterações em trabalho, passaram a instalação congelada offline, `pnpm check` com 16 testes Vitest, o seletivo do VAL-004 com três cenários e `pnpm test:e2e --repeat-each=3` com 60 execuções. As três repetições da jornada geraram as quatro capturas, a comparação visual, o JSON exportado e o resultado de verificação de conteúdo e mídia no relatório HTML. O teste rodou com Node 26.14.0, pnpm 12.26.0 e Playwright 1.65.2 em Chromium Linux com bibliotecas e fontes locais. A referência de desktop foi exercitada nesse ambiente e admite até 0,2% de pixels diferentes. O build ainda mostra o aviso anterior de tamanho do pacote Markdown.

### Validation

**Accepted.** A avaliação confirmou a [aceitação da Library](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-da-library), o [contrato Library v1](../../docs/contracts/intercambio-local.md#arquivo-library-versão-1) e o [VAL-004](validation-ticket.md). A entrada direta guardou texto sem título e imagem com título. Ambos persistiram após recarga. A renomeação no Studio apareceu nos dois cartões e manteve as associações. O mural exibiu alturas variadas em desktop e uma coluna a 320 px com foco visível.

A exportação incorporou a imagem e o texto selecionados, deixando a terceira referência no acervo de origem. Em contexto limpo entraram apenas os dois registros escolhidos. Um novo conflito manteve o texto local e substituiu a imagem, que continuou disponível após recarga. Mídia truncada ou incompatível ficou inelegível e o concorrente desatualizado exigiu nova confirmação antes de aplicar o lote.

#### Revalidação BATCH-027

O VAL-004 passou em criação, recarga, propagação de tag, portabilidade, seleção, conflitos e mídia inválida. O ensaio com oito referências confirmou quatro colunas a 1280 px, alturas variadas e uma coluna a 320 px. Os cartões usam o Card oficial e um invólucro próprio para foco e medição do mural. [Matriz de critérios](../registry/evidence/BATCH-027/README.md#matriz-de-critérios)

## Evidence

[Roteiro VAL-004 e amostras](../../apps/web/tests/library-flow.md) · [Identidade, ambiente e comandos](/tmp/content-deck-validator.d0rEEX/evidence/README.md) · [Relatório Chromium](/tmp/content-deck-validator.d0rEEX/evidence/playwright-report/index.html). Passaram os três testes de `library-flow.spec.ts`. Conferi os anexos do mural, foco a 320 px, seleção e versões em conflito. O mural desktop correspondeu pixel a pixel à referência. A suíte também verificou axe no mural estreito. No [JSON baixado](/tmp/content-deck-validator.d0rEEX/evidence/attachments/library-arquivo-exportado) os bytes do PNG de 160 × 100 coincidiram com a amostra e a referência textual omitiu o título. Após a resolução, a imagem de 92 × 132 reapareceu na recarga.

No [ensaio complementar](/tmp/content-deck-validator.d0rEEX/evidence/verify-browser-results.json), JPEG e WebP foram reconhecidos pelos bytes, apesar da extensão genérica, exportados sem mudar os bytes e renderizados a 37 × 69 após recarga. A imagem acima de 10 MiB foi recusada com mensagem e o acervo continuou com oito cartões. A [captura complementar](/tmp/content-deck-validator.d0rEEX/evidence/chg-004-mural-oito-cartoes.png) mostra quatro colunas e alturas diferentes em 1360 px. O navegador não solicitou recursos de origens externas no ensaio.

### Evidência do BATCH-027

Revisão avaliada `fa001af49d66ea71db178d351b224dc3fd605b4a`. [Execução e relatórios](../registry/evidence/BATCH-027/README.md#revisão-e-execução) · [Comparação com o protótipo](../registry/evidence/BATCH-027/README.md#protótipo-executável-e-aplicação) · [Adoção do DeckJam UI](../registry/evidence/BATCH-027/README.md#adoção-do-deckjam-ui)

## Closure

### Veredito do BATCH-027

Accepted no escopo de LIB-01 e LIB-02. As jornadas, os contratos e a composição aprovada do mural têm evidência na revisão avaliada. A publicação desta avaliação segue pendente, sem commit ou PR.

### Registro anterior

Accepted. A prova cobre a criação e troca seletiva de referências, as mídias exercitadas e a integridade dos casos de conflito observados no Chromium.

Publicação pendente. A árvore avaliada inclui mudanças locais e segue sem commit ou PR desta avaliação.
