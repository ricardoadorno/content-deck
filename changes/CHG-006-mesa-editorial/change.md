# CHG-006 — Mesa editorial para Studio, editor e Library

## Identity

- Necessidade: [N11 Identidade e experiência das telas](../refinement/problems/PRB-002-identidade-e-experiencia.md#n11-identidade-e-experiência-das-telas).
- Situação: execução em andamento por autorização direta do usuário; validação independente pendente.

## Context

### Intention and Scope

Materializar a direção Mesa editorial nas três superfícies, preservando tarefas e garantias existentes; a composição e seus critérios estão em [REQ-002](../refinement/requirements/REQ-002-mesa-editorial.md#decisões-e-expectativas). A partição técnica e eventual decomposição ficam para as responsabilidades seguintes.

### Current Decisions and Constraints

A navegação lateral substitui o retorno dedicado e a descrição recolhível não exige seta permanente. O salvamento pendente deve ser confirmado antes da saída; a referência ao link Voltar no fluxo técnico requer reconciliação por Engenharia. O tooltip de ESCOLHA-03 continua vigente. [Reconciliação](../refinement/requirements/REQ-002-mesa-editorial.md#reconciliação-de-compromissos)

### Current Situation and Blockers

A execução direta foi autorizada pelo usuário, sem etapa prévia de Engenharia ou Spec. Os resultados e limites estão em [Execution](#execution); a avaliação independente permanece pendente.

### Operational Dependencies

O usuário autorizou implementar a navegação lateral preservando a gravação, sem aguardar Engenharia. Permanece o encaminhamento a Engenharia para reconciliar o fluxo técnico e seus consumidores. Relações com Changes anteriores não implicam nova dependência de publicação.

### Artifact References

[Feedback e direção](../refinement/problems/PRB-002-identidade-e-experiencia.md#feedback--mesa-editorial-e-refinamento-visual) · [Proximidade dos campos](../refinement/problems/PRB-002-identidade-e-experiencia.md#feedback--proximidade-entre-título-descrição-e-conteúdo) · [Navegação](../refinement/problems/PRB-002-identidade-e-experiencia.md#feedback--navegação-e-conclusão-da-exploração) · [Expectativas e aceitação](../refinement/requirements/REQ-002-mesa-editorial.md#aceitação-orientada-à-experiência) · [Editor](../CHG-001-escrita-e-revisao-studio/change.md#context) · [Escolha](../CHG-002-escolha-no-studio/change.md#context) · [Arquivos](../CHG-003-arquivos-studio/change.md#context) · [Library](../CHG-004-referencias-library/change.md#context).

### Contextual Lineage

No [registro](../registry/batches.yaml), BATCH-034 e BATCH-035 são **co-refined** para N11: [alternativas](../refinement/problems/PRB-002-identidade-e-experiencia.md#exploração--direções-alternativas) e [experimento](../refinement/problems/PRB-002-identidade-e-experiencia.md#experimento--comparação-de-telas-a-e-b). BATCH-036 a BATCH-038 são **co-refined**: [feedback visual](../refinement/problems/PRB-002-identidade-e-experiencia.md#feedback--mesa-editorial-e-refinamento-visual), [proximidade](../refinement/problems/PRB-002-identidade-e-experiencia.md#feedback--proximidade-entre-título-descrição-e-conteúdo) e [navegação](../refinement/problems/PRB-002-identidade-e-experiencia.md#feedback--navegação-e-conclusão-da-exploração). BATCH-039 é **co-refined**: [consolidação](../refinement/requirements/REQ-002-mesa-editorial.md#intenção-e-escopo).

BATCH-040 é **co-refined** na execução: [implementação e verificações](#execution). BATCH-041 é **co-refined**: [investigação visual](../refinement/problems/PRB-002-identidade-e-experiencia.md#investigação--divergências-da-mesa-editorial-implementada). BATCH-042 e BATCH-043 são **co-refined**: [encaminhamento de correção](#encaminhamento-de-correção-visual). BATCH-044 registra a [correção de execução](#correção-visual-batch-044).

## Transformation Record

### Problem & Requirements

A preferência expressa seleciona uma identidade editorial mais colorida e uma área de escrita protagonista. [Decisões, preservações e divergências](../refinement/requirements/REQ-002-mesa-editorial.md#reconciliação-de-compromissos) governam a transformação; o experimento usa dados fictícios e simulações e não comprova acessibilidade nem comportamento de produção. Engenharia decide a fronteira com a UI compartilhada e encaminha dúvidas de produto ao Handoff.


#### Encaminhamento de correção visual

A [comparação posterior](../refinement/problems/PRB-002-identidade-e-experiencia.md#investigação--divergências-da-mesa-editorial-implementada) devolve a CHG-006 diretamente ao Executor: aproximar cor e bordas de tags e badges, acentos e ritmo do Studio, integração das tags à coluna leve do editor e controle discreto junto à descrição, conforme a [direção já escolhida](../refinement/requirements/REQ-002-mesa-editorial.md#decisões-e-expectativas). A distribuição exata das cores, forma da borda, espaçamento e adaptação de estados são escolhas de materialização dentro dos compromissos; não inventar significado para cores. A comparação é evidência localizada, não validação independente.

“Studio” e “Library” seguem como nomes das áreas; o texto editorial do protótipo não aprova sua renomeação. “Metadados” é rótulo da composição existente: o Executor pode reorganizar a coluna e usar uma identificação clara e adequada à direção, sem assumir “Sobre este conteúdo” como nome de produto aprovado. Títulos editoriais como “Seu repertório.” são referência de composição e redação, não decisão automática de nomes finais. Uma proposta de renomeação material de áreas ou mudança de significado retorna a Handoff e, se exceder sua delegação, ao usuário; isso não bloqueia as correções visuais independentes.

Manter [ESCOLHA-03 e demais compromissos](../refinement/requirements/REQ-002-mesa-editorial.md#reconciliação-de-compromissos): tooltip por ponteiro e foco, navegação lateral com confirmação de escrita pendente e permanência do texto em falha, além de funções omitidas pelo experimento. O usuário autorizou execução direta sem aguardar Engenharia, como registrado nas [dependências operacionais](#operational-dependencies); Engenharia ainda deve reconciliar o fluxo técnico e os consumidores. Encaminhar a Engenharia decisões estratégicas ou variantes públicas compartilhadas quando necessárias, com impacto em outros consumidores; tratamento local e ajustes operacionais permanecem na autonomia do Executor.


### Execution

Implementada a composição lateral responsiva para Studio, editor e Library, com indicadores calculados do acervo, listas e preferências existentes, tooltip de descrição, mural e ações preservados. O editor usa título multilinha, descrição recolhível com controle textual acessível e mais espaço para Markdown. A saída pelo sidebar reutiliza a espera de gravação e da fila de tags; falha mantém o editor e expõe o estado de erro. Badges e cores usam componentes e tokens existentes com tratamento local ao produto. Não houve alteração da API compartilhada da DeckJam UI: não se demonstrou necessidade transversal que justificasse alterar os demais consumidores.

O usuário autorizou expressamente a execução sem Engenharia prévia. **Encaminhamento a Engenharia:** reconciliar [escrita local e transições](../../docs/flows/primeiro-recorte.md#escrita-local-e-transições), que ainda menciona o link Voltar, e seus consumidores, preservando a garantia de gravação. A divergência está sinalizada em [REQ-002](../refinement/requirements/REQ-002-mesa-editorial.md#reconciliação-de-compromissos); não foi alterado o documento técnico sob autoridade do Executor.

#### Verificações de execução

Base `4ac78b7` com alterações locais; a árvore não foi submetida a commit e o Validator deve identificar e reavaliar a versão efetivamente examinada. O lint restrito a `apps/web/src` e `apps/web/tests`, typecheck, 18 testes Vitest, arquitetura e build passaram. O `pnpm check` global parou na formatação preexistente de `workspace/`; o lint global também acusa código externo em `.agents/vendor`. O build conserva o aviso de tamanho do pacote Markdown.

A suíte Playwright completa passou com 25 testes em Chromium, após atualizar as referências visuais e a expectativa de foco da página técnica. Os testes exercitaram saída com falha e recuperação, gravação pendente, tags e transições, tooltip, preferências, busca, paginação, arquivos e mural. Foram acrescentados cenários de título longo, saída para Library e descrição recolhida por toque; as imagens de referência foram atualizadas para a nova composição. Testes de teclado, axe e largura de 320 px incluem tema escuro. Os resultados estão sujeitos à conferência do Validator; não demonstram acessibilidade integral nem satisfação de outras pessoas. Não se adicionou animação de produto. A fonte opcional Impeccable foi consultada apenas para princípios compatíveis; seu launcher e scripts não foram executados, conforme os limites locais.


#### Correção visual BATCH-044

A coluna do editor foi reorganizada com tags, estado, datas e ação juntos, sem o cartão; o controle de descrição permanece acessível junto ao campo e seu estado expandido é exposto. As tags usam índigo, jade ou laranja por atribuição decorativa estável pelo nome, com seleção comunicada por marca visual e `aria-pressed`. Listas recebem contadores e acentos de cor, datas preservam seus valores e a Library recebe resumo e tags coloridas. A composição e os tokens são locais ao Content Deck; não houve mudança da API compartilhada. A atribuição de cores não representa classificação de conteúdo.

A comparação com o protótipo e a investigação levou aos ajustes; os dados do estudo continuam fictícios e a descrição das linhas segue disponível por tooltip. [Studio](evidence/correcao-visual/01-studio.png) · [editor](evidence/correcao-visual/02-editor.png) · [Library](evidence/correcao-visual/03-library.png) · [editor escuro](evidence/correcao-visual/07-editor-escuro.png) · [editor estreito](evidence/correcao-visual/08-editor-estreito.png). Essas capturas usam acervo de teste e não constituem validação independente nem comprovação de satisfação de usuários.

A execução Chromium cobriu 26 testes, incluindo tags e axe nos dois temas, falha de salvamento, fila de tags, teclado, toque, texto longo, listas, arquivos e Library. As capturas de regressão foram atualizadas para a nova apresentação. Typecheck, lint de `apps/web/src` e `apps/web/tests`, 18 testes Vitest, arquitetura e build passaram. O `pnpm check` global ainda encontra arquivos preexistentes de `workspace/` fora do formato e o lint global inclui erros em `.agents/vendor`; o build mantém o aviso anterior sobre tamanho de Markdown. O estado sob avaliação permanece na árvore local, sem commit; Validator deve identificar e reavaliar a árvore efetiva. A reconciliação do fluxo técnico continua encaminhada a Engenharia.
