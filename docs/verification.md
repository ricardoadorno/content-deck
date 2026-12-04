# Evidência de verificação — scaffold 0.1.0

## Escopo e ambiente

Código gerado neste ZIP em 3 de dezembro de 2026, sem commit ou release. Ambiente de verificação: Node 22.16.0, TypeScript 5.8.3, Linux. Os comandos abaixo foram executados sobre os arquivos do scaffold. Não há revisão Git atribuída.

| Verificação | Resultado observado | Limitação |
|---|---|---|
| `node --experimental-strip-types --test apps/content-deck/tests/unit/*.test.ts` | 6 passaram, 0 falharam | doubles de persistência; não demonstra IndexedDB real nem UI |
| `node tooling/check-boundaries.mjs` | Passou | check limitado a padrões de imports; não é análise completa de dependências |
| `tsc --noEmit --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler --allowImportingTsExtensions --strict apps/content-deck/src/modules/settings/*.ts` | Passou | apenas Module Settings |
| Compilação isolada do módulo para JS via `tsc` | Passou | não é build React/Vite |
| Tentativa de executar módulo no Chromium | Bloqueada | navegação de teste rejeitada com `ERR_BLOCKED_BY_ADMINISTRATOR`; nenhuma evidência de persistência real |
| Instalação de dependências / build / typecheck integral | Não executados | registry npm indisponível (`EAI_AGAIN`); pnpm não instalado |
| `pnpm test:e2e` | Não executado | dependências não instaladas; navegador não verificou a App |

## Evidência dos testes locais

1. Validação, trim e defaults.
2. Load, save, reload lógico e reset com armazenamento em memória.
3. Rejeição sem mutação.
4. Falha simulada de escrita: preservação do valor, sinal de falha e ausência de payload privado.
5. Registro inválido não sobrescrito.
6. Falha do sink de diagnóstico não altera o resultado da operação.

O contrato de sinais foi verificado parcialmente em testes locais; não foi confirmado em execução real da App. Os três cenários Playwright fornecidos devem ser executados no ambiente de desenvolvimento antes da aceitação. Não há avaliação visual, de acessibilidade ou de compatibilidade entre navegadores concluída.

## Reproduzir e completar

Execute os comandos do README. Gere e versione o lockfile após instalação. Investigue quaisquer falhas sem enfraquecer os oráculos. Registre ambiente, revisão e resultados. Para aceitação conforme Spec 1.0, complete a jornada real da UI, as garantias de persistência e a observação dos efeitos/sinais aplicáveis; não trate esta evidência parcial como aprovação ou release.
