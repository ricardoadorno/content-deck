# Contrato da toolchain

**Estado.** Interface implementada no checkout da CHG-005. Os comandos são executados a partir da raiz do repositório. Os comandos da raiz cobrem o Content Deck. Os comandos da biblioteca usam o [filtro da UI](../flows/README.md#playground-e-catálogo-da-ui). A [integração local do Package](../../changes/CHG-005-scaffold-tecnico/change.md#integração-da-ui-no-workspace) registra os testes com a nova origem.

| Comando | Resultado esperado |
| --- | --- |
| `pnpm dev` | Servidor local para o App web com atualização de código durante o desenvolvimento. |
| `pnpm build` | Gera o build estático em `apps/web/dist/`. |
| `pnpm lint` | Verifica as regras de código e reporta violações. |
| `pnpm typecheck` | Verifica tipos em modo estrito e reporta incompatibilidades. |
| `pnpm format` | Aplica a formatação configurada ao código e aos arquivos cobertos. |
| `pnpm format:check` | Verifica formatação sem reescrever os arquivos. |
| `pnpm test` | Executa testes unitários e de integração e termina. |
| `pnpm test:e2e` | Executa testes em navegador sobre o build, com o navegador e seus requisitos disponíveis. |
| `pnpm check:architecture` | Analisa dependências e reporta violações da constituição. |
| `pnpm check` | Consolida formatação, lint, tipos, testes, arquitetura e build. E2E roda em etapa explícita. |

Instalação reproduzível exige Node na linha escolhida, a versão do pnpm fixada pelo manifesto, o Package `packages/@deckjam/ui` presente no checkout, acesso às dependências externas e `pnpm install --frozen-lockfile` na raiz em CI. Uma verificação falha com status diferente de zero quando a condição que mede for violada. O CI deve expor a etapa e o diagnóstico. A configuração de desenvolvimento permanece reutilizável sem credenciais embutidas em arquivos versionados.
