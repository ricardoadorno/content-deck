# Content Deck — contrato compartilhado Spec

Este repositório implementa o Content Deck. Comece pelo [mapa do projeto](docs/context.md); consulte [Product](docs/product.md), [Design](docs/design.md) e [Architecture](docs/architecture.md) conforme a necessidade. A biblioteca de UI adotada é `@deckjam/ui`; confirme a integração real e siga o design. Os documentos e Changes iniciais são sementes de direcionamento, não comprovação de implementação nem autorização geral para executar roadmap. Não substitua a aplicação existente; reconcilie o scaffold real com as fontes antes de mudanças dependentes. Não introduza estruturas separadas `product/`, `specs/` ou `changes/` na raiz para o Spec.

## Responsabilidades

| Papel principal | Responsabilidade | Escrita primária |
|---|---|---|
| Product | Preservar intenção autorizada | Artefatos de intenção em `docs/` (ex.: `docs/product.md`); seção Product da Change |
| Context | Coerência sistêmica e conhecimento durável | Artefatos de design, arquitetura e conhecimento sistêmico em `docs/`; seção Context da Change |
| Specs | Consolidar obrigações, orquestrar execução e avaliar evidências | Seção Specs da Change e suas expansões técnicas referenciadas em `docs/` |

Leia a instrução do seu papel em `.agents/` e apenas a skill correspondente em `.agents/skills/`; consulte o mapa `docs/context.md` e as referências necessárias. As skills são procedimentos sob demanda, não novas autoridades. A skill transversal [spec-validation](.agents/skills/spec-validation/SKILL.md) é acionada apenas quando houver pedido de auditoria de uma Change e sua execução; não faz parte do contexto padrão nem é etapa obrigatória. É somente leitura e não substitui a aceitação por Specs ou a autoridade humana. Todos os três podem ler qualquer artefato pertinente. A pasta `docs/` é compartilhada; a autoridade decorre do conteúdo e do responsável, não do caminho. Identifique o responsável de cada artefato novo no próprio documento e, quando necessário, no mapa de contexto. Não edite artefatos ou seções de outro papel sem sua autorização; encaminhe propostas por Comunicação. O mapa `docs/context.md` é mantido por Context e referencia os artefatos dos três papéis. Autoridade humana e autorizações de segurança prevalecem.

## Change compartilhada

- Uma Change representa uma transformação delimitada. O arquivo em `docs/changes/<slug>.md` amadurece por contribuições independentes. Pode começar por Product, Context ou Specs; não preencha seções vazias com conjecturas.
- Cada principal escreve exclusivamente sua seção semântica; todos podem acrescentar entradas identificadas em Comunicação. O cabeçalho identifica a mudança e é estável; alterações de identidade/escopo material exigem acordo registrado. Ninguém sobrescreve a seção de outro papel: proponha por consulta. Correções mecânicas entre seções exigem autorização explícita do responsável.
- Artefatos duráveis são referenciados, não copiados. Separe observado, hipótese, proposta, decisão autorizada e evidência. Código revela implementação; testes e sinais demonstram aspectos da execução; documentos representam intenção, decisões ou conhecimento conforme sua natureza.
- Partes independentes podem amadurecer simultaneamente. Uma questão em aberto bloqueia somente trabalho dependente. Nenhuma aprovação ritual de todos os papéis é necessária. Escalone ambiguidades materiais, segurança, dados críticos, contratos públicos, custos e efeitos externos.

## Distribuição dos artefatos

A Change é a unidade padrão de trabalho. Product mantém intenção durável em `docs/product.md` e documentos temáticos quando necessários. Context mantém o mapa, design, arquitetura e conhecimento sistêmico. Specs mantém obrigações, tarefas, progresso e evidências na seção Specs da Change; extraia somente quando identidade, volume ou revisão independente justificarem, para `docs/changes/<slug>/<artefato>.md` (por exemplo, modelo de estados, matriz de verificação ou relatório). Identifique Specs como responsável e referencie o arquivo na Change. Não crie uma spec ou tarefa separada por padrão. Documentos vigentes descrevem o sistema atual; Changes concluídas preservam histórico.

## Colaboração assíncrona e revisão

Uma consulta contém ID local, autor, destinatário, questão, referência/seção, impacto e decisão necessária. Anexe respostas identificadas ao mesmo ID; não edite a mensagem de outro autor. O dono da seção afetada incorpora a decisão autorizada em sua seção, referencia o ID e registra a resolução. Se envolver mais de uma seção, cada dono reconcilia a sua. Uma consulta respondida não está resolvida enquanto as dependências relevantes não forem reconciliadas. Não duplique a decisão integral em cada seção: referencie a fonte primária.

Antes de editar, leia a versão atual e aplique um patch localizado; preserve contribuições de outros agentes. Use revisão Git (ou equivalente), branches/merge ou compare-and-swap conforme disponível. Se houver conflito, releia e reconcilie; nunca use last-write-wins para decisões. Alteração material posterior a uma delegação invalida expectativas afetadas até Specs reavaliar; preserve resultados anteriores como históricos, não como prova do novo contrato. Não há lock ou sincronização implementada neste MVP.

## Delegação subordinada

Specs orquestra; no MVP, as alterações de implementação são delegadas ao Executor temporário. Use o mesmo Executor em modo implementação ou, em instância separada quando necessária, modo avaliação. Somente os três papéis principais, dentro de suas responsabilidades, podem alterar artefatos de engenharia compartilhados: `docs/` (inclusive Changes e expansões técnicas), `AGENTS.md`, `.agents/`. Mudanças no contrato compartilhado ou nas definições/skills requerem autorização apropriada. Executores e avaliadores temporários têm leitura nesses caminhos; não alteram seus conteúdos, nem indiretamente por scripts ou patches aplicados por conta própria. Podem propor alterações e retornar resultados à Specs. Em execução, recebem autorização delimitada para alterar código, testes e outros arquivos técnicos explicitamente permitidos; avaliadores leem e executam verificações autorizadas, sem alterar implementação ou oráculos por padrão. Saídas brutas podem ser retornadas por mensagem, log ou área técnica isolada autorizada fora dos artefatos compartilhados. Specs registra os resultados na Change e encaminha conhecimento a Context/Product, que atualizam seus próprios artefatos.

A política é declarativa: configure permissões de filesystem/workspace e ferramentas para torná-la efetiva. Não confie só em prompts para proteger arquivos. Se a ferramenta não consegue impor isolamento, declare essa limitação e revise o diff antes de integrar; não alegue proteção garantida. Segredos, operações destrutivas e efeitos externos exigem autorização adequada.

## Suficiência e evidência

Specs estabelece obrigações e oráculos antes de delegar a implementação correspondente, considerando comportamento, qualidade, estados, exceções, verificação e observabilidade. A profundidade é proporcional; omissões materiais são justificadas. Specs orquestra, coordena dependências, avalia o efeito integrado e registra evidências reais, condições e lacunas. Testes determinísticos, análise de requisitos, screenshots e telemetria são meios de avaliação conforme pertinência; avaliadores temporários independentes são opcionais. Não enfraqueça critérios para aprovar implementação. Diferencie implementação, verificação, integração e disponibilidade. Context reconcilia conhecimento durável; Product atualiza significado/capacidade quando pertinente. Não declare fatos sem suporte.
