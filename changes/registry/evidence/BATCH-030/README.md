# Evidência do BATCH-030

## Escopo e revisão

Revalidação independente em 10/12/2026 dos ajustes de Engenharia (BATCH-028) e Executor (BATCH-029) após o BATCH-027. Avaliei CHG-001, CHG-002 e CHG-003. Os testes de regressão também exercitaram Library e scaffold. [Plano de Engenharia](../../../refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor) · [Achados anteriores](../BATCH-027/README.md#reprodução-dos-achados)

Cópia isolada da base `fa001af49d66ea71db178d351b224dc3fd605b4a` com alterações locais rastreadas e arquivos novos. SHA-256 do manifesto da cópia `3504bd1bedce2bfb4428f6e859fb773fd7b186ece3775ac2e8b0b95933306628`. A instalação aproveitou o store existente, com o lockfile congelado. Node 26.14.0, pnpm 12.26.0 e Chromium Playwright 1.65.2 no Debian WSL com bibliotecas e fontes locais. [Manifesto](/tmp/content-deck-val-030.QVsp7c/manifest.sha256)

- `pnpm install --frozen-lockfile` terminou com status 0. [Saída](/tmp/content-deck-val-030.QVsp7c/install.log)
- `pnpm check` terminou com status 0. Formatação, lint, tipos, 18 testes Vitest, grafo e build passaram. O aviso de tamanho no chunk de Markdown permaneceu. [Saída](/tmp/content-deck-val-030.QVsp7c/check.log)
- `pnpm test:e2e` passou com 22 de 22 cenários no Chromium sobre o build. [Saída](/tmp/content-deck-val-030.QVsp7c/e2e.log) · [Relatório](/tmp/content-deck-val-030.QVsp7c/playwright-report/index.html)

## Critérios e resultados

| Escopo | Resultado independente |
| --- | --- |
| CHG-001 · ESC-01 · Descrição | O `Collapsible` e o `Button` vêm da API pública do DeckJam UI. A descrição inicia aberta, aceita Enter e Espaço, sai da navegação quando recolhida e preserva a edição. Foco e axe passaram a 320 px nos temas claro e escuro. Inspecionei a referência atualizada do editor concluído. [Jornada](../../../../apps/web/tests/studio-writing.spec.ts#L190) |
| CHG-001 · ESC-03 · Renomeação e fila | Duplo clique e F2 trocaram o badge pelo campo na mesma posição da sequência. Confirmar ou cancelar restaurou foco. O duplo clique preservou a associação, e dois cliques de associação separados por 200 ms persistiram após recarga, inclusive com a primeira transação retida. O ensaio auxiliar a 320 px preservou foco e largura. [Jornada](../../../../apps/web/tests/studio-drafts.spec.ts#L212) · [Captura](tag-inline-320.png) |
| CHG-001 · ESC-03 · Navegação rápida | O clique simples é perdido se a pessoa volta ao Studio antes de o temporizador de 500 ms enviar a intenção de associação. Reproduzido em ensaio separado, somente pela interface. [Reprodução](#reprodução-da-perda-de-vínculo) |
| CHG-002 · Datas | A chave compartilhada ordenou as frações `.0009Z` e `.0001Z` nos lados corretos da quebra de página. Passaram uso de `updatedAt`, ordem na Geral, empate por ID de instantes equivalentes, ordenação em torno do segundo intercalar e projeção do dia em UTC e America/Bahia. [Jornada](../../../../apps/web/tests/studio-exchange.spec.ts#L383) |
| CHG-002 · Critérios das listas | Verifiquei o uso público de `Collapsible` com `Button`. Os painéis iniciam recolhidos, alternam de modo independente por teclado, respeitam foco e preservam valores em edição. Busca, precedência e preferências passaram no VAL-002. [Jornada](../../../../apps/web/tests/studio-selection.spec.ts#L140) |
| CHG-003 · RFC 3339 e arquivo v1 | Importação e exportação conservaram segundo intercalar confirmado, offsets, caixa, frações longas, zeros finais e datas ausentes. Entradas válidas continuaram elegíveis junto a data impossível, offset inválido e segundo intercalar rejeitado. Conferi o perfil estrutural publicado e a fonte da tabela até o Bulletin C 72. [Teste do codec](../../../../apps/web/src/modules/studio-files/studio-codec.test.ts) · [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7) · [IERS Bulletin C 72](https://datacenter.iers.org/data/html/bulletinc-072.html) |

A migração dos dois controles para DeckJam UI foi verificada. A adoção adicional de Field, Alert, Spinner, Empty e Card é uma frente identificada pela auditoria de Engenharia, fora dos dois controles priorizados nesta rodada. O requisito de adotar a biblioteca como base visual permanece. [Decisões de adoção](../../../../docs/design/design-system.md#substituições-e-composições-com-a-biblioteca)

## Reprodução da perda de vínculo

1. Criar um rascunho com título e associar a tag Alfa. Conferir `aria-pressed=true`.
2. Clicar uma vez em Alfa para desassociar. Após 100 ms no relógio do navegador, acionar **Voltar ao Studio** pelo link do editor.
3. Reabrir o mesmo rascunho. Alfa permanece associada. No controle, repetir o clique e aguardar a confirmação antes de recarregar. A desassociação persiste.

A intenção só entra na fila quando expira o temporizador de clique. O componente cancela esse temporizador ao desmontar, enquanto o fluxo de saída aguarda a gravação da sessão. O caso ocorre antes de a intenção chegar à sessão. Trata-se de uma lacuna remanescente de ESC-03, além do cenário de dois cliques já corrigido. Executor deve garantir a aplicação do clique simples ao voltar e preservar o duplo clique e F2 para renomear. [Resultados observados](browser-results.json) · [Temporizador](../../../../apps/web/src/modules/studio/StudioTags.tsx#L28) · [Retorno ao Studio](../../../../apps/web/src/modules/studio/StudioEditor.tsx#L222) · [Ensaio executado](/tmp/content-deck-val-030.QVsp7c/tree/validate-030.mjs)
