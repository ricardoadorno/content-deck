# Software Architecture

## Unidades reais do scaffold
| Papel | Unidade | Autoridade |
|---|---|---|
| App | apps/content-deck | entrega web, shell, estado de apresentação, aplicação de tema e densidade |
| Module | src/modules/settings | formato, validação, padrões, operações e persistência das preferências |
| Package | packages/ui | tokens, Button e Panel; sem semântica de Settings |

App → Module via `public.ts`; App → UI via exports. Settings usa IndexedDB diretamente no escopo local. `createSettingsOperations` recebe um seam pequeno para testes de falha/resultado. Não há storage genérico ou API externa. O nome do banco `content-deck-nano` é deliberadamente distinto do workspace anterior; não há migração de acervo.

Features são superfícies de interação, não módulos. Modules futuros References, Investigations e Artifacts são candidatos, não pastas pré-criadas. Creative Trace pode ser consulta composta da App. Promover módulos quando autoridade/consumidores/isolamento justificarem.

## Contratos operacionais
`load`, `save`, `reset`: resultado discriminado; `save` rejeita entradas inválidas antes de gravar. `writeSettings` só resolve quando a transação conclui. Sinal `[settings]` contém `operationId`, `operation`, `outcome`, `durationMs`; não inclui nome, payload ou mensagem de erro bruta. Sinais são locais e não audit trail. Consulta: DevTools Console, filtro `[settings]`; investigar efeito persistido no IndexedDB. Não há coleta remota, retenção garantida, métricas ou SLOs.

## Verificação
Cenários da App em `tests/e2e`, testes de operações em `tests/unit`. `tooling/check-boundaries.mjs` detecta alguns imports indevidos; não é prova de ausência de ciclos ou de todos os imports dinâmicos.

## Evolução
Manter app e UI no workspace. Sem Storybook instalado neste nano-MVP; adicionar quando existir necessidade de catálogo. Sem packages vazios. Não substituir persistência por serviço até necessidade concreta.
