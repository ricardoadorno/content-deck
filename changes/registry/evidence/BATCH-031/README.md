# Evidência do BATCH-031

## Revisão e resultados

Revalidação independente da CHG-001 em 10/12/2026 sobre a base `fa001af49d66ea71db178d351b224dc3fd605b4a` com as alterações locais do Executor. A avaliação usou uma cópia isolada. SHA-256 do manifesto `545dbd7c421cb075f4b0a224fd8c2b438c64cc7a61ff4e8888060bdb6666d03c`. [Manifesto](/tmp/content-deck-val-031.yXA2HE/manifest.sha256) · [Achado anterior](../BATCH-030/README.md#reprodução-da-perda-de-vínculo)

- A instalação com lockfile congelado passou com o store local. `pnpm check` passou com 18 testes Vitest, formatação, lint, tipos, grafo e build. O build manteve o aviso sobre o tamanho do chunk Markdown. [Instalação](/tmp/content-deck-val-031.yXA2HE/install.log) · [Check](/tmp/content-deck-val-031.yXA2HE/check.log)
- `pnpm test:e2e` passou **23/23** em Chromium no Debian WSL com Node 26.14.0, pnpm 12.26.0 e Playwright 1.65.2. VAL-001 e os casos de tags cobriram a saída rápida, os dois cliques em fila, duplo clique, F2, retorno de foco, persistência e compartilhamento com a Library. [Relatório](/tmp/content-deck-val-031.yXA2HE/playwright-report/index.html) · [Regressão de saída rápida](../../../../apps/web/tests/studio-drafts.spec.ts#L298)
- Repeti o ensaio do BATCH-030 pela interface a 320 px com IndexedDB real. Cliquei em uma tag associada, acionei Voltar ao Studio 100 ms depois e reabri o rascunho pela lista. A tag estava desassociada. F2 e Escape também restauraram o foco no badge, sem rolagem horizontal. [Resultado dirigido](browser-results.json)
- Em outro contexto, induzi uma única falha de cota na gravação de tags e acionei Voltar ao Studio durante o clique pendente. O editor exibiu erro e permaneceu na URL do rascunho com a associação anterior. Após repetir o clique com a escrita disponível, a navegação foi concluída e a desassociação reapareceu ao reabrir. [Resultado da falha e recuperação](quota-results.json)
