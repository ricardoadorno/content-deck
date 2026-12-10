# CHG-002 — Escolha do próximo trabalho no Studio

## Identidade

- Necessidades ativas [N01 Workspace](../refinement/problems/PRB-001-content-deck.md#n01-workspace) na abertura da aplicação, [N05 Escolha e curadoria](../refinement/problems/PRB-001-content-deck.md#n05-escolha-e-curadoria), [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação) e [N09 Continuidade cognitiva e contextual](../refinement/problems/PRB-001-content-deck.md#n09-continuidade-cognitiva-e-contextual).

## Context

Ao abrir o Studio, o usuário identifica o próximo trabalho nas tabelas ou na Busca, consulta sua descrição e chega à página do item em um clique. A ordem visual define prioridade e cada lista tem paginação própria. As preferências de organização persistem.

- **Situação.** As regras aprovadas de listas e busca estão na Spec. Engenharia definiu as fronteiras de leitura, derivação e preferências. A integração real usa a rota e as superfícies da CHG-001. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** Para uso com o acervo real, as listas leem conteúdos, estados, datas, descrições e tags da [CHG-001](../CHG-001-escrita-e-revisao-studio/change.md#context) e abrem a página do item. A priorização pode ser avaliada com um acervo preparado, independentemente da origem dos itens.
- **Referências.** [Listas e prioridade no Studio](../refinement/problems/PRB-001-content-deck.md#listas-e-prioridade-no-studio) · [Escolher trabalho no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escolher-trabalho-no-studio)

- **Validação atual.** Accepted. Ordenação por instante, paginação, projeção de dia e critérios das listas passaram na árvore reavaliada. [Veredito atual](#veredito-do-batch-030)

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
| BATCH-026 | related | [Validação independente do recorte](#validation) e [evidências](#evidence) |
| BATCH-027 | related | [Revalidação independente](#revalidação-batch-027) e [evidência do batch](#evidência-do-batch-027) |
| BATCH-028 | co-refined | [Encaminhamento de Engenharia](#encaminhamento-de-engenharia-do-batch-028) |
| BATCH-030 | related | [Revalidação dos ajustes](#revalidação-batch-030) e [evidência](#evidência-do-batch-030) |

## Registro da transformação

### Problem & Requirements

Listas visíveis, urgência de revisão e descrição sob demanda reduzem o esforço de decidir onde trabalhar. A mesma regra de prioridade vale antes e depois de paginar. Ver [comportamento das listas e da busca](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-das-listas-e-da-busca) e [pendências das listas e da busca](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#pendências-das-listas-e-da-busca).

### Engineering

A escolha usa leitura reativa do acervo e das tags, derivação determinística e preferências versionadas. As regras aprovadas continuam na Spec. A fronteira permite verificar a derivação com dados preparados e integrar pela rota pública do conteúdo.

[Leitura e preferências](../../docs/contracts/acervo-local.md#leitura-e-preferências-da-escolha) · [Escolha e navegação](../../docs/flows/primeiro-recorte.md#escolha-e-navegação) · [Passagem por ticket](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)

#### Encaminhamento de Engenharia do BATCH-028

Ordenar a atividade com a chave RFC 3339 exata, com desempate por ID somente para instantes iguais. Usar a mesma interpretação na janela de recência e na célula de data. Adotar Collapsible público nos critérios das listas. [Ajustes e critérios para o Executor](../refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor)

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-002](validation-ticket.md).

[Unidades de execução da CHG-002](tickets.md).

Ver [CHG-002 Listas, busca e preferências](../refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências) para os mecanismos táticos, a verificação e as propostas de produto deste recorte.

### Execution

O App integra as listas e a Busca em `/`, com carregamento da interface do módulo sob demanda. A composição registra a versão 3 do banco para a tabela `studioPreferences`, preservando conteúdos e tags. As superfícies públicas do Studio, do catálogo e do DeckJam UI sustentam a leitura, os rótulos e a navegação. [TKT-002-01](tickets.md#resultado-de-execução-do-tkt-002-01) · [TKT-002-02](tickets.md#resultado-de-execução-do-tkt-002-02)

#### Resultado de execução do VAL-002

O [roteiro](../../apps/web/tests/studio-selection.md) e a [suíte seletiva](../../apps/web/tests/studio-selection.spec.ts) usam a página real do Studio e um acervo sintético instalado em IndexedDB. As quatro capturas nomeadas estão no relatório HTML para cada repetição da jornada. A referência da grade usa Chromium em Linux e tolerância de 0,2% de pixels. A inspeção local incluiu foco, largura de 320 px, ausência de rolagem horizontal e axe.

Sobre a base `9328f2f` com as alterações em trabalho, em Node 26.14.0, pnpm 12.26.0 e Playwright 1.65.2, passaram `pnpm check` com oito testes Vitest, `pnpm test:e2e apps/web/tests/studio-selection.spec.ts` com três cenários e a regressão `pnpm test:e2e --repeat-each=3` com 42 de 42 execuções. Chromium usou as bibliotecas locais e Fontconfig. O build conserva o aviso de tamanho do módulo Markdown.

#### Correções do BATCH-028

A escolha deriva uma chave exata de atividade por item com `updatedAt ?? createdAt`. A chave ordena as listas e a Geral e fornece a projeção de dia para recência e apresentação. Os critérios das listas usam Collapsible público do DeckJam UI e começam recolhidos de forma independente. [Passagem para o Executor](../refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor)

Na base `fa001af49d66ea71db178d351b224dc3fd605b4a` com as alterações locais, `pnpm check` passou com 18 testes Vitest, e `pnpm test:e2e` passou com 22 cenários Chromium sobre o build servido. Ambiente Debian WSL, Node 26.14.0, pnpm 12.26.0 e Playwright 1.65.2, com bibliotecas e fontes locais. O build preserva o aviso de tamanho do pacote Markdown. O SHA-256 do manifesto de hashes dos arquivos rastreados e novos em `apps/web/src` e `apps/web/tests`, ordenados por caminho, é `d727ff80102a02675d5bc80d7bb6e423322364b2f45388b6cc85d5d65eb987df`.

Reexecutar VAL-002 e o cenário RFC 3339 compartilhado com a CHG-003. Conferir os critérios recolhidos, o foco e os valores preservados, a fronteira de página com frações submilissegundo, a Geral, a preferência por `updatedAt`, o desempate de instantes equivalentes e a projeção em Bahia e UTC. [Listas e critérios](../../apps/web/tests/studio-selection.spec.ts) · [Ordenação e projeção](../../apps/web/tests/studio-exchange.spec.ts)

### Validation

**Accepted.** A avaliação confirmou a [aceitação das listas e da busca](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-das-listas-e-da-busca), os [padrões aprovados](../refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências) e o [VAL-002](validation-ticket.md). Com seis revisões, a sexta permaneceu na segunda página de Revisão e fora da Geral. A troca da precedência entre listas sobrepostas mudou a atribuição sem duplicatas. A ordem, o limite e os filtros reapareceram após recarga, inclusive com a tag renomeada.

O acervo fixo verificou os limites de sete e 30 dias, os itens sem data e a recalculação na virada do dia local. O termo normalizado, o estado e as duas tags restringiram o saldo da Geral. Foco e ponteiro mostraram a descrição integral. Teclado e clique nas células de data e estado abriram o item correspondente.

#### Revalidação BATCH-027

O VAL-002 passou em grade, precedência, paginação, urgência, descrição, busca e preferências. Por importação na interface, dois rascunhos com instantes de criação diferentes abaixo de 1 ms foram aceitos e apareceram na ordem inversa da atividade. O desempate por ID foi acionado embora os instantes fossem distintos. [Matriz de critérios](../registry/evidence/BATCH-027/README.md#matriz-de-critérios)

#### Revalidação BATCH-030

A ordem de atividade preserva diferenças abaixo de 1 ms e usa o ID nos empates reais. A jornada cobriu a fronteira de página, o saldo da Geral, a projeção de dia em Bahia e UTC e o uso de updatedAt. Os dois mecanismos de escolha, listas e busca, passaram. Os critérios configuráveis usam Collapsible oficial e preservam a edição quando recolhidos. [Critérios e resultados](../registry/evidence/BATCH-030/README.md#critérios-e-resultados)

## Evidence

[Roteiro VAL-002 e identidades da amostra](../../apps/web/tests/studio-selection.md) · [Identidade, ambiente e comandos](/tmp/content-deck-validator.d0rEEX/evidence/README.md) · [Relatório Chromium](/tmp/content-deck-validator.d0rEEX/evidence/playwright-report/index.html). Passaram os três testes de `studio-selection.spec.ts`. O acervo sintético entrou no IndexedDB antes da jornada. A listagem e os filtros foram exercitados pela interface. O [anexo inicial](/tmp/content-deck-validator.d0rEEX/evidence/attachments/studio-listas-iniciais.png) mostra Revisão e Concluídos lado a lado, marcações Vencido e Próximo e largura integral de Rascunhos e Busca. A região das listas passou na comparação visual. Os anexos de filtros, tooltip e tela estreita mostram os controles legíveis e o foco a 320 px. A suíte também verificou axe nessa largura.

O [ensaio complementar](/tmp/content-deck-validator.d0rEEX/evidence/verify-browser-results.json) preparou dois rascunhos pela importação da interface. `HORARIO catalogo` encontrou termos no corpo e na tag, e `escolher PÚBLICA` encontrou termos na descrição e no título. Ambas as consultas retornaram apenas o mesmo item na Geral. A segunda sobreviveu à recarga, e o clique na célula de estado abriu `/studio/nota_publica`.

### Evidência do BATCH-027

Revisão avaliada `fa001af49d66ea71db178d351b224dc3fd605b4a`. [Execução e relatórios](../registry/evidence/BATCH-027/README.md#revisão-e-execução) · [Comparação com o protótipo](../registry/evidence/BATCH-027/README.md#protótipo-executável-e-aplicação) · [Adoção do DeckJam UI](../registry/evidence/BATCH-027/README.md#adoção-do-deckjam-ui)

### Evidência do BATCH-030

Base `fa001af49d66ea71db178d351b224dc3fd605b4a` com alterações locais identificadas no manifesto. [Execução e manifesto](../registry/evidence/BATCH-030/README.md#escopo-e-revisão) · [Resultados](../registry/evidence/BATCH-030/README.md#critérios-e-resultados)

## Closure

### Veredito do BATCH-030

Accepted na árvore reavaliada. Os ajustes de ordenação e de critérios das listas cumpriram o handoff vigente. Publicação pendente, sem commit ou PR desta avaliação.

### Veredito do BATCH-027

Revision. Retornar ao Executor a comparação por instante com a precisão aceita pelo formato. Revalidar ordenação, desempate por ID e paginação. A publicação desta avaliação segue pendente, sem commit ou PR.

### Registro anterior

Accepted. A prova cobre a jornada com acervo sintético, navegação, preferências persistidas e virada do dia no Chromium.

Publicação pendente. A árvore avaliada inclui mudanças locais e segue sem commit ou PR desta avaliação.
