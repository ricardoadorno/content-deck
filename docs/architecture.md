# Architecture — Content Deck

Responsável: Context. Referência inicial: brief de produto e engenharia. A estrutura e a stack abaixo são diretrizes relatadas/propostas, não inventário inspecionado neste pacote. Context deve reconciliar com o repositório real antes de confirmar decisões vigentes ou acionar execução.

## Stack de referência
| Tecnologia | Finalidade |
|---|---|
| TypeScript | Linguagem e contratos |
| React | Interface e composição |
| Vite | Desenvolvimento e build |
| `@deckjam/ui` | Biblioteca de UI adotada por decisão explícita do responsável; integração a verificar |
| CSS / Design Tokens | Estilização e temas, compatíveis com a biblioteca adotada |
| IndexedDB | Persistência local |
| pnpm Workspaces / Turborepo | Monorepo e coordenação de tarefas |
| Node.js / Node Test Runner | Tooling e testes de operações/regras |
| Playwright | Verificação E2E |
| Git / GitHub | Versionamento e organização |
| AGENTS.md / agentes / skills | Operação da engenharia (ver contrato) |

Sem backend, autenticação, banco remoto, infraestrutura distribuída ou provedores de IA no produto inicial. Storybook é possibilidade futura.

## Unidades e fronteiras
App: entrega, apresentação, navegação e composição de fluxos. Module: autoridade semântica sobre capacidade, operações, dados, estados e invariantes. Package: recurso composável sob contrato identificável, sem apropriar-se da semântica de consumidores. Dependências públicas direcionadas: App → Module/Package; Module → Module/Package; Package → Package. Evitar ciclos estáticos entre fronteiras independentes; não confundir composição, dependência de código, fluxo em runtime e autoridade. Compartilhar armazenamento não significa compartilhar autoridade de mutação.

## Topologia de referência (a verificar)
```text
apps/content-deck/
  src/app/
  src/features/
  src/modules/settings/
  src/main.tsx
  tests/unit/
  tests/e2e/
packages/                  # somente unidades justificadas; verificar packages/ui existente
tooling/                  # quando necessário (na raiz)
docs/                      # todo conhecimento e Changes
.agents/                   # quatro definições, cinco skills
AGENTS.md
package.json
pnpm-workspace.yaml
turbo.json
```
Não criar essa árvore automaticamente. O brief menciona `packages/ui`; verificar se é `@deckjam/ui`, integração, código legado ou outro caso, antes de propor mudança. A localização e a versão de `@deckjam/ui` são desconhecidas. `docs/changes/` substitui `changes/` na raiz; pesquisa durável, quando útil, pertence a `docs/`, não a `research/` obrigatório. Não criar `product/` ou `specs/` na raiz. Código, testes, ferramentas e migrations executáveis ficam nas localizações técnicas naturais.

## Autoridades candidatas
| Module | Autoridade proposta |
|---|---|
| Settings | Preferências/configurações; único módulo relatado no scaffold |
| References | Referências, repertório e classificação |
| Investigations | Perguntas, alternativas e decisões |
| Artifacts | Documentos, composição e produção |

Os três últimos são candidatos, não componentes existentes. Collections, busca, Creative Trace e backup podem começar como operações/fluxos locais. Não promover módulos ou criar interfaces de armazenamento genéricas sem justificativa. Verificar se o mecanismo de preferências existente é IndexedDB ou outro armazenamento local antes de qualquer migração; IndexedDB é direção para acervo, não uma alegação sobre código existente.

## Estado e integridade
Distinguir estado de UI, estado de operação e estado durável; explicitar quem pode escrever dados. Persistência e recuperação precisam preservar referências entre registros. Transações, migrações e versionamento de dados são decisões a refinar na mudança pertinente; não definir schemas especulativos. Falha de escrita não é sucesso, e recuperação não deve sobrescrever dados indevidamente.

## Ambiente e restrições executáveis
Comandos, scripts, versões, CI, checks arquiteturais, execução de browser e observabilidade: ainda não inspecionados. Consultar manifests, lockfile, configurações e testes reais. Propor restrições mecânicas em mudanças específicas quando risco ou recorrência justificar. Ver [mapa de contexto](context.md) e [Foundation](changes/00-foundation.md).
