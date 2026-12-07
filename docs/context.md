# Context — mapa do Content Deck

Responsável: Context. Projeto pessoal DeckJam para investigação e criação, em fundação técnica/MVP. O app React em `apps/content-deck` contém Workspace, Configurações e Studio e usa o shell de `packages/ui`. Library e Lab seguem como direções futuras. Consulte a [fundação visual](changes/02-fundacao-visual-ui.md), a [jornada do Studio](changes/03-studio-editor-navegacao.md) e o [ajuste de rotas e tema](changes/04-roteamento-tema.md).

## Onde buscar
| Pergunta | Fonte primária | Responsável |
|---|---|---|
| Por que, para quem, capacidades e prioridades? | [Product](product.md) | Product |
| Princípios, UI, experiência e restrições? | [Design](design.md) | Context |
| Stack, fronteiras, autoridades, organização? | [Architecture](architecture.md) | Context |
| Jornadas, estados e composição entre áreas? | [Fluxos](flows.md) | Context |
| Qual transformação, refinamento e obrigações? | `changes/<slug>.md`; [template](changes/change.template.md) | Product / Context / Specs, por seção |
| Como retomar trabalho e recuperar evidências? | Seção Specs da Change, revisão e referências reais | Specs |
| Como operar agentes e permissões? | [AGENTS.md](../AGENTS.md) | Contrato compartilhado |
| Auditoria do fluxo? | [spec-validation](../.agents/skills/spec-validation/SKILL.md), somente sob demanda | Auditoria somente leitura |

O roadmap e as referências de Changes ficam no Product. Decisões, features, fluxos, ADRs, migrations documentais e discovery podem ganhar arquivos próprios em `docs/` quando necessário; não criar diretórios vazios. Não carregar todos os arquivos de Changes ou referências da skill de validação.

## Orientação inicial no repositório real
Ao atuar pela primeira vez, Context recupera somente evidência necessária à Change: raiz, README existente, manifests, lockfile, workspace, scripts, configurações, código e testes afetados. Verifica o que o brief relata, distingue decisão explícita de proposta e de realidade observada, registra caminhos/comandos/limitações e comunica divergências. Não recria scaffold nem substitui código por suposições. Se a aplicação não estiver disponível, mantém lacunas e não inventa resultados. Product pode trabalhar em intenção sem esperar a inspeção; Specs pode preparar obrigações independentes, sem despachar realização dependente de informação faltante.

## Capacidades de engenharia a descobrir
- Localização do app, módulos e biblioteca `@deckjam/ui`; versão/exports, resolução e compatibilidade de estilos.
- Comandos reais de instalação, dev, build, typecheck, lint, testes unitários e E2E; scripts existentes, requisitos do ambiente e dados de teste.
- Persistência local, browser e inspeção de estado; logs locais, mecanismos de diagnóstico e limites de privacidade.
- Disponibilidade de subagentes, isolamento, permissões de arquivos e retorno de evidências. Não alegar enforcement sem verificação.

Registre os comandos e referências confirmados aqui ou no documento proprietário; não copie logs extensos. Use a [Change Foundation](changes/00-foundation.md) como investigação inicial sugerida. A [Change UI](changes/01-deckjam-ui.md) refina a adoção da biblioteca, sem presumir APIs.

## Aprofundamento progressivo
AGENTS.md → definição e skill do papel → Change atual e suas consultas → partes pertinentes dos documentos duráveis → código/testes/runtime conforme necessidade. Não são fases de leitura. Investigue divergência na fonte, preserve autoridade e atualize a documentação após evidência. Subordinados consultam somente o necessário e nunca escrevem em `docs/` ou configurações de agentes.
