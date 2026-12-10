# CHG-001 — Escrita e revisão no Studio

## Identidade

- Necessidades ativas [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade), [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação) e [N09 Continuidade cognitiva e contextual](../refinement/problems/PRB-001-content-deck.md#n09-continuidade-cognitiva-e-contextual).

## Context

O usuário consegue criar, retomar, editar e guardar um rascunho local, organizar suas tags e avançar por Revisão, Concluído e reabertura na própria página do conteúdo.

- **Situação.** Engenharia fechou rotas, leitura e escrita, Markdown no próprio campo e catálogo compartilhado. A descrição permanece integral. Os contratos orientam os quatro tickets do Studio. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** A garantia de persistência local e a identidade compartilhada das tags fazem parte do recorte. O editor pode ser avaliado a partir de um rascunho novo ou existente. Listas, arquivos e mural têm escopos próprios.
- **Revisão de intenção posterior.** [ESC-01 e saída lateral](../refinement/requirements/REQ-002-mesa-editorial.md#reconciliação-de-compromissos) substituem os detalhes de seta permanente e retorno dedicado; Engenharia deve reconciliar o fluxo técnico e os consumidores; o usuário autorizou a execução direta preservando as garantias de gravação, conforme a [CHG-006](../CHG-006-mesa-editorial/change.md#operational-dependencies). O veredito histórico continua restrito à árvore avaliada.
- **Referências.** [Criação e revisão no Studio](../refinement/problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Escrever e revisar no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio) · [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados)

- **Validação atual.** Accepted. A associação sobrevive à saída rápida, e os gestos de renomeação e associação passaram. [Veredito atual](#veredito-do-batch-031)

### Linhagem contextual

| Batch no [registro](../registry/batches.yaml) | Relação | Contribuição |
| --- | --- | --- |
| BATCH-001 | co-refined | [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio) e necessidades acima |
| BATCH-003 | co-refined | [Foco e frequência de escrita](../refinement/problems/PRB-001-content-deck.md#foco-e-frequência-de-escrita) |
| BATCH-010 e BATCH-011 | co-refined | [Criação e revisão no Studio](../refinement/problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Calendário direto e estado de sincronização](../refinement/problems/PRB-001-content-deck.md#calendário-direto-e-estado-de-sincronização) |
| BATCH-012 | co-refined | [Necessidades de UX confirmadas no protótipo](../refinement/problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo) |
| BATCH-013 | co-refined | [Escrever e revisar no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio) |
| BATCH-019 | co-refined | [Refinamento para planejamento](#refinamento-para-planejamento) |
| BATCH-020 | co-refined | [Diretrizes de produto para o editor](#diretrizes-de-produto-para-o-editor) |
| BATCH-021 | co-refined | [CHG-001 Editor e persistência](../refinement/SPEC-001-primeiro-recorte.md#chg-001-editor-e-persistência) |
| BATCH-022 | co-refined | [VAL-001 Validar a jornada de escrita no Studio](validation-ticket.md) |
| BATCH-023 | co-refined | [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução) |
| BATCH-026 | related | [Validação independente do recorte](#validation) e [evidências](#evidence) |
| BATCH-027 | related | [Revalidação independente](#revalidação-batch-027) e [evidência do batch](#evidência-do-batch-027) |
| BATCH-028 | co-refined | [Encaminhamento de Engenharia](#encaminhamento-de-engenharia-do-batch-028) |
| BATCH-030 | related | [Revalidação dos ajustes](#revalidação-batch-030) e [evidência](#evidência-do-batch-030) |
| BATCH-031 | related | [Revalidação da saída rápida](#revalidação-batch-031) e [evidência](#evidência-do-batch-031) |

## Registro da transformação

### Problem & Requirements

A primeira rotina de escrita precisa funcionar a partir de um rascunho vazio e preservar o trabalho entre sessões. Os comportamentos observáveis do editor e das transições estão nos [requisitos do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) e na [aceitação do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-do-editor).

### Engineering

A Engenharia definiu as superfícies de acervo e tags, transições com datas civis e confirmação de escrita por revisão. A descrição permanece integral. CodeMirror usa a fonte Markdown com formatação na apresentação do próprio campo.

[Operações de conteúdo](../../docs/contracts/acervo-local.md#operações-de-conteúdo-do-studio) · [Tags](../../docs/contracts/acervo-local.md#superfície-compartilhada-de-tags) · [Escrita e transições](../../docs/flows/primeiro-recorte.md#escrita-local-e-transições) · [Markdown](../../docs/flows/primeiro-recorte.md#markdown-no-campo) · [Passagem por ticket](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)

#### Encaminhamento de Engenharia do BATCH-028

Adotar Collapsible público na descrição. Manter a composição Badge e Input e corrigir a edição no lugar e as associações consecutivas. Usar a projeção comum de dia nos metadados de instantes importados. [Ajustes e critérios para o Executor](../refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor)

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-001](validation-ticket.md).

[Unidades de execução da CHG-001](tickets.md).

O refinamento conjunto detalha as interfaces de acervo, tags e persistência em [CHG-001 Editor e persistência](../refinement/SPEC-001-primeiro-recorte.md#chg-001-editor-e-persistência).

#### Refinamento para planejamento

Os [requisitos do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) permitem organizar a verificação em três resultados:

| Resultado | Verificação proposta |
| --- | --- |
| Criar e retomar escrita local | Criar dois rascunhos vazios distintos, editar um deles e recuperar a edição ao recarregar. Digitar `## Ideia`, verificar a formatação automática e voltar à linha para editar os marcadores. Exercitar uma falha de escrita e confirmar que uma gravação anterior não sinaliza sucesso para a edição mais recente. |
| Avançar e reabrir no editor | Abrir o calendário diretamente em cada ação. Conferir as datas após concluir e reabrir, a proteção dos campos em Concluído e a retomada da escrita em Revisão. |
| Organizar tags compartilhadas | Criar, associar, desassociar e renomear tags, inclusive em Concluído. Conferir que a renomeação conserva as associações e propaga o nome onde a mesma tag é usada. |

- **Engenharia.** Definir como o autosave local confirma a edição mais recente, trata falhas e alimenta o badge. A [direção de persistência](../../docs/design/persistence.md#unidade-de-autoridade) distingue pendência, confirmação e erro.
- **Engenharia.** Detalhar o contrato que sustenta as transições com data e a identidade compartilhada das tags. A verificação da propagação pode usar consumidores já disponíveis ou o contrato compartilhado, conforme o desenho aprovado para o recorte.

O próximo insumo para a decomposição em Specs e Tickets é a estratégia da CHG-001. Os resultados acima são uma proposta de organização da verificação baseada nos requisitos existentes.

#### Diretrizes de produto para o editor

- **Corpo.** A pessoa escreve texto e digita os símbolos de Markdown para aplicar formatação automaticamente no próprio campo. Ao digitar `## Ideia`, o campo formata a linha como título e oculta o `##`. Ao voltar à linha, o marcador reaparece e pode ser editado. Todas as alterações acontecem nesse campo, sem barra de formatação. A experiência é a prioridade para avaliar o mecanismo técnico. [Direção técnica de texto](../../docs/design/content-processing.md#texto-editável)
- **Descrição.** Campo de uso livre para sinopses, contexto e outras anotações. O refinamento ainda não estabeleceu um limite de caracteres.
- **Autosave.** O tratamento se restringe à gravação local. Produto indicou repetir tentativas de gravação quando houver recuperação possível e registrar erros de implementação no console. Engenharia detalha as condições de tentativa e o vínculo com o badge existente.
- **Conclusão.** A data de publicação pode ser passada ou futura. A escolha da data muda o estado para Concluído imediatamente, conforme ESC-04. A aceitação de datas passadas substitui a orientação inicial de datas exclusivamente futuras.

#### Passagem para planejamento

- **Handoff.** Incorporar as diretrizes de produto ao [comportamento do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) e à [aceitação do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-do-editor). Registrar a aplicação imediata de Concluído ao escolher uma data passada ou futura.
- **Engenharia.** Definir o mecanismo do Markdown no próprio campo, a regra de tamanho da descrição, o comportamento do autosave local e o contrato de estados, datas e tags. Se a regra de tamanho restringir o uso livre da descrição, confirmar o impacto com Produto.
- **Specs.** Após a definição da estratégia técnica, converter os três resultados do [refinamento](#refinamento-para-planejamento) em Specs verificáveis e decompor a execução em Tickets da CHG-001.

### Execution

TKT-001-03 e TKT-001-04 integraram as transições atômicas, o calendário e o catálogo compartilhado. A sessão coordena retorno, transição e associação com a escrita pendente. A migração v2 preserva a base de rascunhos e acrescenta tags. As verificações locais passaram com oito testes Vitest e 27 execuções Playwright. [Transições](tickets.md#resultado-de-execução-do-tkt-001-03) · [Tags](tickets.md#resultado-de-execução-do-tkt-001-04)

O TKT-001-01 materializou a criação e a retomada de rascunhos em `/studio/:id`. O App compõe a conexão Dexie e o Module do Studio conserva a autoridade sobre conteúdo e revisão. A persistência protege campos de conteúdos concluídos e a sessão de edição preserva escrita pendente em caso de falha ou conflito. [Resultado de execução do TKT-001-01](tickets.md#resultado-de-execução-do-tkt-001-01)

O TKT-001-02 integra CodeMirror ao corpo. As decorações derivadas da árvore Markdown estilizam a fonte no campo, e a posição do cursor e a seleção controlam a exposição dos marcadores. O autosave recebe a edição textual. [Resultado de execução do TKT-001-02](tickets.md#resultado-de-execução-do-tkt-001-02)

#### Resultado de execução do VAL-001

A jornada do editor foi automatizada em Playwright sobre o build servido, com dados criados pela interface. O comando seletivo também cobre dois rascunhos, falha recuperável, publicação futura e confirmação atrasada em duas gravações do IndexedDB. A jornada gera as cinco capturas do ticket, confere o foco e a largura de 320 px e compara a composição do estado Concluído com uma referência visual revisável. [Teste](../../apps/web/tests/studio-writing.spec.ts) · [Roteiro de reprodução e inspeção](../../apps/web/tests/studio-writing.md)

Sobre `9328f2f` com as alterações em trabalho, passaram `pnpm check` com oito testes Vitest, `pnpm test:e2e apps/web/tests/studio-writing.spec.ts` com cinco cenários e `pnpm test:e2e --repeat-each=3` com 33 execuções. A verificação usou Node 26.14.0, pnpm 12.26.0 e Playwright 1.65.2 em Chromium Linux com as bibliotecas e o Fontconfig locais. As três repetições da jornada produziram as cinco capturas no relatório HTML. A referência visual foi exercitada nesse ambiente. [Referência do editor concluído](../../apps/web/tests/studio-writing.spec.ts-snapshots/editor-concluido-chromium-linux.png)

#### Correções do BATCH-028

O editor projeta as datas do acervo pelo interpretador RFC 3339 compartilhado. A descrição usa o Collapsible público do DeckJam UI, começa aberta e preserva a edição e o autosave ao ser recolhida. O campo de renomeação ocupa a posição do badge e restaura o foco pelo ID da tag. A sessão serializa as associações, usa a revisão confirmada na operação seguinte e interrompe a fila diante de conflito real. [Passagem para o Executor](../refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor)

Na base `fa001af49d66ea71db178d351b224dc3fd605b4a` com as alterações locais, `pnpm check` passou com 18 testes Vitest, e `pnpm test:e2e` passou com 22 cenários Chromium sobre o build servido. Ambiente Debian WSL, Node 26.14.0, pnpm 12.26.0 e Playwright 1.65.2, com bibliotecas e fontes locais. O build preserva o aviso de tamanho do pacote Markdown. O SHA-256 do manifesto de hashes dos arquivos rastreados e novos em `apps/web/src` e `apps/web/tests`, ordenados por caminho, é `d727ff80102a02675d5bc80d7bb6e423322364b2f45388b6cc85d5d65eb987df`.

Reexecutar VAL-001 e o cenário dirigido de tags. Conferir teclado e tema escuro a 320 px, recolhimento durante gravação, duplo clique e F2, confirmação e cancelamento com foco restaurado, e dois cliques em tags distintas com 200 ms de intervalo e a primeira gravação retida. A referência `editor-concluido` foi atualizada após inspecionar a diferença visual do novo controle. [Escrita](../../apps/web/tests/studio-writing.spec.ts) · [Tags](../../apps/web/tests/studio-drafts.spec.ts) · [Conflito na fila](../../apps/web/src/modules/studio/draft-session.test.ts)

#### Correção da saída rápida do BATCH-030

Ao acionar Voltar ao Studio, o editor envia imediatamente os cliques simples de tags que ainda aguardam a janela de duplo clique. O link aguarda a fila de associações e a confirmação da escrita antes de navegar. A fila mantém o tratamento de conflitos, e duplo clique e F2 continuam cancelando o gesto pendente do badge para abrir a renomeação. [Reprodução do Validator](../registry/evidence/BATCH-030/README.md#reprodução-da-perda-de-vínculo)

O teste de saída após 100 ms falhou antes da correção com `aria-pressed=true` ao reabrir o rascunho. Após a correção, `pnpm check` passou com 18 testes Vitest e `pnpm test:e2e apps/web/tests/studio-writing.spec.ts apps/web/tests/studio-drafts.spec.ts` passou com 11 cenários Chromium em Debian WSL. Os cenários cobrem o retorno rápido, a renomeação no badge com duplo clique e F2, o retorno de foco, os dois cliques em tags distintas e o tratamento de falha de escrita ao voltar. Nenhuma referência visual foi atualizada. [Regressão e jornada de tags](../../apps/web/tests/studio-drafts.spec.ts) · [Jornada do editor](../../apps/web/tests/studio-writing.spec.ts)

A árvore verificada usa a base `fa001af49d66ea71db178d351b224dc3fd605b4a` com alterações locais. O SHA-256 do manifesto de hashes dos arquivos rastreados e novos em `apps/web/src` e `apps/web/tests`, ordenados por caminho, é `cdf464cfa7e12d4b7a4200d91ae1f7fdd6e4aba856dde45da79539166a9eb61a`. O caso dirigido e as duas jornadas ficam para reexecução independente nessa árvore.

### Validation

**Accepted.** A avaliação independente confirmou os [requisitos do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-do-editor), a [Spec de editor e persistência](../refinement/SPEC-001-primeiro-recorte.md#chg-001-editor-e-persistência) e a jornada do [VAL-001](validation-ticket.md). Dois novos rascunhos receberam URLs distintas. Título, descrição, fonte Markdown e tag voltaram após o salvamento e recarga. Cursor e seleção revelaram os símbolos no próprio campo, e desfazer preservou a fonte.

As três ações abriram o calendário diretamente. A conclusão com data passada ou futura protegeu os campos e deixou as tags editáveis. Reabrir gravou nova revisão, limpou a publicação e permitiu editar e recarregar novamente. A edição posterior permaneceu pendente diante da confirmação de uma escrita anterior. A falha de cota preservou o texto e bloqueou a saída até a retomada. A regressão cobriu migração, concorrência entre abas e propagação de tag.

#### Revalidação BATCH-027

Os ensaios confirmaram dois desvios de ESC-03 e TKT-001-04. O duplo clique deixou o badge original desativado e abriu o campo após as tags. Em dois badges associados, cliques separados por 200 ms desassociaram apenas o primeiro, inclusive após recarga. As transições por calendário, a persistência, o Markdown e o fluxo sequencial de tags passaram. [Matriz de critérios](../registry/evidence/BATCH-027/README.md#matriz-de-critérios)

#### Revalidação BATCH-030

A renomeação no próprio badge, o foco restaurado e a fila com dois cliques a 200 ms passaram. A descrição usa Collapsible público, com foco, conteúdo preservado e axe em tela estreita nos dois temas. Ao clicar numa tag e voltar ao Studio 100 ms depois, reabrir o item mostra a associação original. O temporizador que antecede a fila é cancelado na desmontagem. [Critérios e resultados](../registry/evidence/BATCH-030/README.md#critérios-e-resultados)

#### Revalidação BATCH-031

Reexecutei o VAL-001 e a saída rápida a 320 px. Ao desassociar a tag e voltar ao Studio após 100 ms, a desassociação persistiu ao reabrir pela lista. Duplo clique, F2, foco restaurado e cliques em fila passaram. Uma falha de cota simulada reteve a saída com mensagem. Ao repetir o clique com a gravação disponível, a desassociação persistiu e a navegação terminou. [Resultados](../registry/evidence/BATCH-031/README.md#revisão-e-resultados)

## Evidence

[Roteiro VAL-001](../../apps/web/tests/studio-writing.md) · [Identidade, ambiente e comandos](/tmp/content-deck-validator.d0rEEX/evidence/README.md) · [Relatório Chromium](/tmp/content-deck-validator.d0rEEX/evidence/playwright-report/index.html). Passaram cinco casos de `studio-writing.spec.ts` e quatro de `studio-drafts.spec.ts`. Conferi no relatório os estados salvo, concluído e reaberto, a coluna de metadados, a tag e o foco sem rolagem horizontal a 320 px. A comparação do editor concluído passou. A captura principal do calendário enquadra apenas a parte superior do popover e a [captura complementar](/tmp/content-deck-validator.d0rEEX/evidence/chg-001-calendario-completo.png) mostra o mês inteiro.

No [ensaio complementar](/tmp/content-deck-validator.d0rEEX/evidence/verify-browser-results.json), dois abortamentos transitórios induzidos na fronteira IndexedDB resultaram em três tentativas, com intervalos observados de 153 e 503 ms. A terceira salvou título e descrição de 3.000 caracteres, confirmados após recarga. Os avisos do console tiveram operação e categoria, sem texto do conteúdo. A tecla Enter aplicou a data de 29/12 e a URL de item ausente mostrou o retorno ao Studio.

### Evidência do BATCH-027

Revisão avaliada `fa001af49d66ea71db178d351b224dc3fd605b4a`. [Execução e relatórios](../registry/evidence/BATCH-027/README.md#revisão-e-execução) · [Comparação com o protótipo](../registry/evidence/BATCH-027/README.md#protótipo-executável-e-aplicação) · [Adoção do DeckJam UI](../registry/evidence/BATCH-027/README.md#adoção-do-deckjam-ui)

### Evidência do BATCH-030

Base `fa001af49d66ea71db178d351b224dc3fd605b4a` com alterações locais identificadas no manifesto. [Execução e manifesto](../registry/evidence/BATCH-030/README.md#escopo-e-revisão) · [Resultados](../registry/evidence/BATCH-030/README.md#critérios-e-resultados)

### Evidência do BATCH-031

Base `fa001af49d66ea71db178d351b224dc3fd605b4a` com alterações locais identificadas no manifesto. [Revisão, ensaios e relatório](../registry/evidence/BATCH-031/README.md#revisão-e-resultados)

## Closure

### Veredito do BATCH-031

Accepted na árvore avaliada. A saída rápida preservou o clique simples e as regressões de tags e escrita passaram. Publicação pendente, sem commit ou PR desta avaliação.

### Veredito do BATCH-030

Revision. Executor deve preservar a intenção de associação na saída rápida do editor, mantendo duplo clique e F2 para renomear. O Validador deve repetir esse caminho, a fila e o retorno ao Studio. Publicação pendente, sem commit ou PR desta avaliação.

### Veredito do BATCH-027

Revision. Retornar ao Executor a edição da tag no próprio badge e o registro dos cliques consecutivos em tags diferentes. Revalidar ESC-03 e os consumidores do catálogo compartilhado. A publicação desta avaliação segue pendente, sem commit ou PR.

### Registro anterior

Accepted. A prova cobre a jornada e as garantias de salvamento exercitadas no Chromium. A simulação de atraso e falha foi local à fronteira IndexedDB.

Publicação pendente. A árvore avaliada inclui mudanças locais e segue sem commit ou PR desta avaliação.
