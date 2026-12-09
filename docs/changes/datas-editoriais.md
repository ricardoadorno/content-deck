# Change — Datas e acompanhamento de conteúdos

Identidade: datas-editoriais

## Product — intenção [Product]

**Responsável:** Product. **Origem:** solicitação do responsável em 7 de dezembro de 2026, no contexto da proposta “Brand v1 — Temporada editorial 01”. **Situação:** rascunho para refinamento; disposition **REVISE**. A solicitação autoriza esta definição, mas a presente revisão ainda não foi aprovada para realização.

### Necessidade e resultado

A pessoa precisa encontrar ideias já iniciadas e retomá-las para desenvolvimento, entendendo quando foram criadas ou alteradas e se há um prazo pretendido para publicação. O cenário de 180 ideias candidatas e 60 publicações em 12 semanas fornece contexto de uso, não uma obrigação de criar todas as ideias antecipadamente nem uma cota imposta pelo produto. A temporada envolve experimentação, seleção e reaproveitamento; nem todo rascunho será publicado.

A [Change do Studio](03-studio-editor-navegacao.md) já registra criação, escrita, estados, tags e tabelas de rascunhos e de peças em revisão como jornada implementada e verificada localmente. Esta Change complementa essa jornada com datas e acompanhamento; não pressupõe recriar o Studio nem que datas já estejam disponíveis. A [Change de schema e importação e exportação](schema-importacao-exportacao.md) pode tratar essas informações, mas tem questões próprias.

### Recorte e comportamento desejado

- Cada conteúdo pode apresentar data de criação, data da última edição e um prazo de publicação opcional. O prazo expressa planejamento, não comprova publicação nem agenda automaticamente uma postagem.
- A pessoa consulta essas informações no contexto do conteúdo e consegue localizar facilmente trabalhos iniciados que ainda precisam de desenvolvimento. A composição concreta de listagens, filtros e eventual ordenação precisa de refinamento com Context, preservando a acessibilidade e o acesso direto já pretendidos no Studio.
- Criação e última edição devem refletir informações conhecidas; conteúdo anterior sem datas confiáveis continua acessível, sem datas inventadas. O significado exato de edição, a precisão e o tratamento de horários estão em aberto.
- Um prazo pode ser definido, alterado ou removido sem forçar o estado do conteúdo. Falhas de gravação devem ser comunicadas e o trabalho preservado segundo as proteções aplicáveis ao Studio.
- Ao receber conteúdo de fora, não presumir que a data de importação seja a data original de criação; preservar ou apresentar como desconhecidas datas de origem conforme as decisões da Change de schema e importação e exportação.

### Aceitação de produto candidata

1. Ao iniciar uma ideia e retornar depois, a pessoa encontra o rascunho, abre o texto e identifica as datas confiáveis disponíveis.
2. Após editar e salvar uma peça, a última edição apresentada corresponde à alteração confirmada; uma falha não é apresentada como sucesso.
3. A pessoa pode atribuir, mudar e remover um prazo opcional e recuperá-lo ao retornar. O prazo não muda por si só o estado nem publica a peça.
4. Peças existentes sem datas confiáveis continuam localizáveis e editáveis, e sua ausência é compreensível.

### Limites e decisões pendentes

Calendário de temporada, contadores 180/60, cotas, metas e publicação automática são contexto ou possibilidades futuras, não escopo autorizado desta Change. Não se presume que datas e classificação resolvam integralmente o planejamento editorial.

Pendente com o responsável: se prazo é apenas uma data ou também horário/fuso; se classificações e metadados contam como edição; quais filtros e ordenações por data são necessários; como representar data de publicação efetiva, se desejada. Avaliar com Context preservação e significado dos registros atuais, e com Specs obrigações de integridade e concorrência.

## Context — refinamento [Context]

**Responsável:** Context. Refinamento baseado em inspeção estática; propostas abaixo não autorizam realização nem resolvem decisões de Product.

### Sistema observado e impacto

- O [Studio](03-studio-editor-navegacao.md#resultados-e-evidências) possui tabelas de rascunhos, revisão e todas as peças, busca por título e texto e filtros de estado e tags. A lista ordena por `updatedAt` decrescente, com ausentes ao final e desempate estável; a tabela principal apresenta a data ou “Sem data”. Consulte `Studio.tsx` e `StudioViews.tsx` em `apps/content-deck/src/modules/studio/`. Isso já ajuda a retomar peças, mas não demonstra que os filtros ou a localização por data desejados estejam definidos.
- Em `artifacts.ts`, `updatedAt` é um número opcional atribuído com `Date.now()` em cada gravação da peça, inclusive na criação; o resultado só é entregue após a transação IndexedDB concluir. Título, corpo, estado e tags participam da detecção de alterações em `Studio.tsx`; renomear uma classificação no catálogo é outra operação. O relógio do dispositivo é a fonte, não uma prova independente da hora. Dados legados podem não ter `updatedAt`; não existem campos de criação ou prazo no modelo observado. Não se pode inferir criação a partir da revisão ou da última alteração.
- A leitura projeta registros legados sem reescrever o texto ou a revisão. A gravação compara a revisão e escreve na mesma transação; a sessão separa rascunho e versão confirmada, com tratamento de falha e conflito. Qualquer evolução precisa preservar essas proteções e os dados estruturados e classificações existentes. A [Architecture](../architecture.md#estado-e-integridade) descreve os limites do armazenamento local. Inspeção estática não verifica a nova jornada em runtime.

### Composição candidata e fronteiras

Propõe-se apresentar criação, última alteração e prazo junto às propriedades da peça, mantendo escrita em foco e indicação explícita quando a informação é desconhecida ou o prazo não foi definido. Na tabela principal, a data de alteração existente já oferece um caminho de retomada; criação e prazo poderiam ser colunas ou informação contextual, com acesso por teclado e uso viável em telas estreitas. Filtros e ordenações adicionais dependem da necessidade a resolver; não presumir que todos sejam obrigatórios. Preservar busca, abertura direta pelo ID, filtros ativos e a distinção entre carregamento, vazio e erro conforme [Design](../design.md#aplicação-às-superfícies-atuais).

Datas de criação e alteração são fatos associados à peça; prazo é intenção editável, não estado nem publicação. Para conteúdo sem origem confiável, preservar ausência também depois de outras edições: a primeira gravação posterior não recupera a criação original. Data de criação para novas peças, momento de confirmação, precisão e semântica das mutações precisam ser definidos antes da realização; a implementação atual de `updatedAt` é evidência, não decisão para todos os campos futuros. Uma data civil sem horário evita deslocamento de dia por conversão de fuso; data e hora com fuso expressam um instante, mas exigem escolha e apresentação desse contexto. São alternativas, não decisão.

Prazo deve entrar na mesma jornada de edição e recuperação de falhas, sem exibir valor em memória como confirmado. Uma atualização concorrente de prazo e texto exige política que não descarte nenhuma alteração silenciosamente. A [Change de schema](schema-importacao-exportacao.md) precisa distinguir datas de origem das operações locais de importação e edição, inclusive ao reexportar; sua ausência não deve ser preenchida com o instante de importação. O contrato comum e a ordem de integração dependem das decisões de ambas, sem bloquear investigação independente.

**Interface com o schema:** por solicitação direta do responsável, Context definiu na [Change de schema](schema-importacao-exportacao.md#schema-editorial-inicial-definido-por-context) `createdAt` e `updatedAt` como instantes opcionais e `dueDate` como data civil opcional. Esta é a direção do contrato inicial; DE-Q3 permanece pendente de reconciliação por Product quanto ao prazo e ao significado de edição. A definição não autoriza implementação nem inventa datas legadas.

### Padrão de datas para o contrato

Por instrução do responsável, orientar Specs a usar **Temporal e polyfill** no tratamento de datas. O padrão transversal está em [Architecture](../architecture.md#datas-e-horários) e as orientações de apresentação em [Design](../design.md#padrões-básicos-de-informação-e-feedback). Os detalhes abaixo aplicam esse padrão à Change; não são comportamento já implementado.

- Prazo e outros dias civis são datas ISO 8601 no calendário ISO, `AAAA-MM-DD`, sem horário nem fuso; representar e operar com `Temporal.PlainDate`. Exemplo: `2026-12-07` continua sendo o mesmo dia em qualquer fuso. Não converter prazo para meia-noite UTC ou local como forma de armazenamento ou comparação.
- Criação e última alteração são instantes absolutos; usar `Temporal.Instant`. Na troca, serializar em ISO 8601/RFC 3339 em UTC, com `Z` e precisão de milissegundos, por exemplo `2026-12-07T15:30:00.123Z`. Valores de origem com precisão não representável sem perda devem ser identificados e tratados explicitamente, sem arredondamento silencioso. Persistência interna e migração ficam a cargo de Specs, preservando o instante e os milissegundos do `updatedAt` numérico existente.
- Para apresentar instantes, usar fuso local do dispositivo e formato legível da interface; não interpretar datas civis como instantes. Para entradas externas, rejeitar ou encaminhar à decisão valores inválidos ou ambíguos, incluindo instante sem offset/fuso, em vez de inferir silenciosamente. Datas desconhecidas continuam ausentes; o instante de importação não representa criação original. Tempo do relógio local não é garantia de ordenação monotônica.
- Usar `Temporal` para parsing, comparação e aritmética, com polyfill compatível nos ambientes suportados. [`@js-temporal/polyfill`](https://github.com/js-temporal/temporal-polyfill) é candidato explícito; Specs deve verificar versão, contrato de importação, licença, compatibilidade, suporte dos navegadores e impacto no bundle antes de adotá-lo. Não presumir instalação nem suporte nativo universal. Referências: [Temporal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal) e [PlainDate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate).
- Verificar conversões e ida e volta de instantes existentes, ausência, valores inválidos, dia bissexto, extremos suportados, mudança de fuso e horário de verão, além de falhas e concorrência. Precisão, limites aceitos e operação em ambientes sem suporte nativo precisam ser testados no contrato efetivo; não descartar registro antigo por incompatibilidade de representação sem estratégia de recuperação.

O prazo como dia civil é a direção atual, sujeita à resposta do responsável sobre eventual horário e fuso. Isso não redefine a semântica de publicação ou de última edição.

## Specs — realização [Specs]

**Responsável:** Specs. **Estado:** realização parcial autorizada pelo responsável; os itens abaixo registram planejamento e dependências, não demonstram entrega completa. A disposição anterior de Product era REVISE e sua seção ainda precisa ser reconciliada.

**Atualização de autoridade (7 de dezembro de 2026):** o responsável solicitou explicitamente executar as tarefas e confirmou prazo como data civil sem horário/fuso; alterações de título, conteúdo, estado, tags e prazo contam como última edição, mas renomear classificação compartilhada não altera as peças. Essa autorização substitui a indicação anterior de ausência de autorização para realização. O detalhamento independente de filtros de DE-Q4 permanece aberto; usar as listagens existentes até decisão específica. Product e Context devem reconciliar suas seções.

**Contrato operacional autorizado para implementação:** em uma criação local confirmada, criação e alteração recebem o instante da gravação; em edição confirmada dos campos acima, alteração recebe o instante da gravação. Sem alteração, não criar gravação apenas para mudar data. Em peça pré-existente sem criação, manter criação ausente; importação não estabelece criação original. Armazenar prazo civil `AAAA-MM-DD`, validar com Temporal, sem conversão de fuso; apresentar instantes no fuso local. Entrada inválida não pode ser confirmada. Preservar `updatedAt` legado em milissegundos e impedir escrita antiga que apague novos dados por barreira de versão de banco e tratamento de upgrade bloqueado. A falha ou conflito preserva a edição local. Valores antigos fora do perfil de troca permanecem acessíveis e a exportação deve comunicar incompatibilidade.

### Baseline e fronteiras

Na revisão `396f3fd`, por inspeção estática, `apps/content-deck/src/modules/studio/artifacts.ts` valida `updatedAt` como milissegundos numéricos opcionais, projeta legados na leitura e confirma revisão e gravação na mesma transação; cada gravação atribui `Date.now()`. `Studio.tsx` ordena pela última alteração e `StudioViews.tsx` apresenta a data existente. O editor usa componentes `@deckjam/ui`. O manifesto do app não declara polyfill Temporal. Não foi executada a nova jornada; o estado de trabalho inclui alterações documentais ainda não commitadas. Os scripts disponíveis incluem `pnpm check`, `pnpm check:boundaries` e `pnpm test:e2e`; sua disponibilidade e resultado no ambiente devem ser comprovados na execução.

### Obrigações e verificação

- **DE-BR1:** apresentar criação e alteração conhecidas e ausência compreensível; permitir definir, alterar e remover prazo sem mudar estado ou publicar. O valor confirmado deve sobreviver à reabertura; falha e conflito preservam o trabalho e não anunciam sucesso. O detalhe dos controles e filtros depende de DE-Q4.
- **DE-BR2:** para peças antigas ou importadas, preservar criação desconhecida mesmo após edição; não inferi-la de `updatedAt`, revisão ou importação. Atribuição de criação a peças novas e quais mutações alteram última edição dependem de DE-Q3 e de reconciliação Product.
- **DE-QR1:** manter texto, corpo, classificação, identidade e revisão; garantir que concorrência entre prazo e texto não descarte alterações silenciosamente. Preservar o instante e milissegundos de `updatedAt` legado, incluindo ausência, limites e recuperação de valores não representáveis. Escritas por versões antigas e migração interrompida exigem estratégia explícita, sem presumir compatibilidade.
- **DE-QR2:** adotar o padrão Temporal de Context: `PlainDate` para dia civil e `Instant` para instantes; avaliar polyfill, licença, importação, navegadores e bundle antes da adoção. Não converter prazo para meia-noite; relógio do dispositivo não garante ordem monotônica. A precisão e os limites aceitos devem ser definidos sem perda silenciosa.
- **DE-VR1:** em jornada completa, criar e salvar uma peça, reabrir, editar e verificar datas confirmadas; repetir com prazo definido, alterado e removido e conferir que o estado permanece igual. Usar relógio controlado quando apropriado e comparar armazenamento confirmado com apresentação.
- **DE-VR2:** carregar peça legada com e sem `updatedAt`, editar e reabrir: conteúdo, revisão, instante anterior quando aplicável e ausência de criação preservados. Exercitar falha de gravação e conflito entre sessões, verificando ausência de sucesso falso e recuperação do rascunho.
- **DE-VR3:** verificar dia bissexto, entrada inválida, limites aceitos, mudança de fuso e horário de verão; prazo permanece no mesmo dia civil. Confirmar ida e volta de milissegundos, precisão externa incompatível e execução sem Temporal nativo. Registrar navegador, fuso, comandos e resultados; sem execução não há aceitação.

### Tarefas propostas e dependências

| ID | Entrega e critério de conclusão | Depende de | Estado |
|---|---|---|---|
| DE-T1 | Consolidar respostas de DE-Q3/DE-Q4: semântica de criação/edição, prazo e necessidades de localização; Product e Context reconciliam suas seções. | Product/Context | Pendente; decisão externa a Specs |
| DE-T2 | Avaliar Temporal/polyfill e limites reais de registros e navegadores; registrar versão candidata, licença, API, custo e estratégia de representação e recuperação, sem alterar dados. | DE-Q6; compatibilizar com SI-T1 | Parcial: polyfill instalado; compatibilidade e custo por confirmar |
| DE-T3 | Especificar evolução e persistência com proteção contra versões antigas, falha, concorrência e ausência; definir contrato temporal comum com schema e respectivos testes. | DE-T1, DE-T2, SI-T1 | Parcial: contrato operacional registrado; reconciliação pendente |
| DE-T4 | Evoluir armazenamento e operações de datas com testes de integridade, preservação e conflito conforme DE-BR2/QR1/QR2. | DE-T3 e autorização de realização | Implementação parcial; verificação pendente |
| DE-T5 | Integrar propriedades e localização ao Studio, usando componentes existentes, com estados acessíveis e tratamento de falha; demonstrar DE-BR1 e DE-VR1/VR2. | DE-T1, DE-T4 e autorização | Implementação parcial; verificação pendente |
| DE-T6 | Executar DE-VR1–VR3, checks pertinentes e integração com troca; registrar revisão, evidências, limites e encaminhar conhecimento durável a Context/Product. | DE-T4, DE-T5; SI-T7 para troca integrada | Não executada; testes adicionais dispensados pelo responsável |

DE-T2 pode avançar independentemente das escolhas de interface. DE-T3 estabelece a fronteira compartilhada com SI-T1; nenhuma das Changes deve criar contratos temporais concorrentes. A avaliação de troca integrada em DE-T6 depende de SI-T7, sem bloquear avaliação da jornada de datas isolada. Não há telemetria nova presumida: diagnósticos locais de falha devem excluir texto e dados privados; decisões operacionais adicionais dependem de necessidade demonstrada.

**Progresso:** criação local, preservação de ausência legada, prazo civil, interface e troca de datas foram implementadas; o IndexedDB foi versionado e o polyfill Temporal 0.5.1 instalado com lockfile preservando a origem Git da UI. Essas alterações posteriores não foram verificadas em execução. `pnpm check` passou em revisão intermediária antes delas; uma tentativa E2E não chegou às asserções por falta de bibliotecas do Chromium. O responsável pediu para não executar testes adicionais. Conflitos, fuso, migração e ida e volta permanecem sem evidência operacional; a reconciliação de Product/Context segue pendente.

## Comunicação [Product · Context · Specs]

- **DE-Q2 / DE-Q5 / DE-Q6 — Specs → Product e Context:** obrigações, verificações e tarefas propostas estão na seção Specs; prontidão para implementação permanece bloqueada pelas decisões e autorização ali identificadas. Solicita-se reconciliar DE-Q3/DE-Q4 e o contrato comum com SI-T1. Esta resposta não encerra as consultas dependentes.

- **DE-Q1 — Product → Context:** considerando a [Change do Studio](03-studio-editor-navegacao.md) e os dados reais, quais impactos e alternativas preservam peças existentes e tornam datas e trabalho em desenvolvimento fáceis de localizar? Impacto: experiência e integridade; decisão necessária: refinamento e eventuais questões a Product. Pendente; não constitui autorização de implementação.
- **DE-Q2 — Product → Specs:** após o refinamento e decisões dependentes, avaliar obrigações e evidências para datas, gravação e compatibilidade com peças existentes. Impacto: integridade e recuperação; decisão necessária: prontidão técnica. Pendente; não constitui despacho.
- **DE-Q1 — Context → Product:** respondida na seção Context: há ordenação por alteração e tabela de rascunhos, mas criação e prazo não existem; a proposta de composição e as limitações de dados estão registradas acima. A reconciliação da intenção pertence a Product.
- **DE-Q3 — Context → Product:** prazo deve ser data civil ou incluir hora e fuso? Alterações de estado, tags e prazo contam como última edição, e renomear uma classificação compartilhada deve afetar a data das peças? Referência: semântica de datas acima e DE-Q1. Impacto: modelo, exibição e ordenação; decisão necessária antes da realização dependente. Pendente.
- **DE-Q4 — Context → Product:** para localizar trabalho em desenvolvimento, quais perguntas concretas precisam de filtro ou ordenação por criação, alteração ou prazo, além das tabelas e busca existentes? Referência: composição candidata e DE-Q1. Impacto: interação e escopo; decisão necessária para detalhar controles adicionais. Pendente.
- **DE-Q5 — Context → Specs:** avaliar preservação de ausência, relógio local, falhas e concorrência de datas com edição, além da compatibilidade com o contrato de troca da Change de schema. Referência: sistema observado e fronteiras acima. Impacto: integridade e evidência; decisão necessária no refinamento técnico após decisões dependentes. Pendente; não constitui despacho.
- **DE-Q3 — Context → Product:** o schema inicial definido por Context representa prazo como data civil, sem hora ou fuso; consulte a interface acima. Solicita-se reconciliar essa direção e a semântica de edição na seção Product antes da realização dependente.
- **DE-Q6 — Context → Specs:** por instrução do responsável, aplicar Temporal com polyfill para manipulação de datas; avaliar a dependência candidata e estabelecer obrigações de compatibilidade, migração, precisão e verificação conforme o padrão acima e a Change de schema. Impacto: contrato temporal, dependência e integridade; decisão necessária no refinamento técnico. Pendente; não constitui despacho.
