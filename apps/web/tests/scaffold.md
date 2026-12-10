# Roteiro do VAL-005

O [teste do scaffold](scaffold.spec.ts) verifica a rota técnica `/verificacao` no build estático servido ao Chromium. A rota inicial abre o Studio e mantém o link para a prova técnica. A jornada usa um contexto de navegador limpo e tema claro inicial. As capturas aguardam as fontes e usam viewports de 1280 × 900 e 320 × 650.

## Reprodução em checkout limpo

Abra a revisão a avaliar em um checkout limpo com `packages/@deckjam/ui` presente. Use Node 26 e pnpm 12.26.0. Confira também a versão do Playwright instalada pelo lockfile. [Contrato da toolchain](../../../docs/contracts/toolchain.md)

Execute os comandos na raiz. O diretório temporário conserva as saídas anteriores ao Playwright. `VAL_005_LOG_DIR` permite anexá-las ao relatório. Registre a revisão de origem e as alterações locais se usar uma cópia dos arquivos de trabalho.

```bash
set -o pipefail
scaffold_logs=$(mktemp -d)
{
  git rev-parse HEAD
  git status --short
  node --version
  pnpm --version
} | tee "$scaffold_logs/environment.log"

pnpm install --frozen-lockfile --store-dir "$scaffold_logs/store" 2>&1 | tee "$scaffold_logs/install.log"
test "$(realpath apps/web/node_modules/@deckjam/ui)" = "$(realpath packages/@deckjam/ui)"
realpath apps/web/node_modules/@deckjam/ui | tee -a "$scaffold_logs/environment.log"
pnpm check 2>&1 | tee "$scaffold_logs/check.log"
pnpm exec playwright --version | tee -a "$scaffold_logs/environment.log"
pnpm exec playwright install --with-deps chromium
VAL_005_LOG_DIR="$scaffold_logs" pnpm test:e2e apps/web/tests/scaffold.spec.ts
```

A instalação deve sair com sucesso e o link de `@deckjam/ui` deve resolver para a fonte no próprio checkout. A saída de `pnpm check` registra formatação, lint, tipos, testes, grafo e build. Guarde o relatório seletivo antes de rodar a regressão com `pnpm test:e2e`, que também inclui o scaffold e atualiza o relatório local.

## Capturas e inspeção

| Captura | Estado esperado |
| --- | --- |
| `scaffold-claro` | A navegação a partir do Studio e a recarga mantêm `/verificacao`. O título usa Bricolage Grotesque, o fundo é claro e o botão e o link ficam legíveis. |
| `scaffold-foco-320` | Em abertura direta, Tab foca o botão no tema claro. O foco tem contorno visível e a página cabe nos 320 px sem rolagem lateral. |
| `scaffold-escuro` | Espaço ativa o tema escuro. A página muda a cor de fundo e mantém a legibilidade na largura estreita. |

O teste usa axe nos dois temas. Tab alcança o link de retorno. Shift+Tab volta ao botão e Enter restaura o tema claro. Para repetir manualmente, rode `pnpm build` e `pnpm --filter @content-deck/web preview --host 127.0.0.1 --port 4173`. Abra `http://127.0.0.1:4173/` e siga o link de verificação. Confira a recarga e o retorno ao Studio. Abra `/verificacao` diretamente em uma nova aba com largura de 320 px e repita as ações da tabela pelo teclado.

Abra o relatório com `pnpm exec playwright show-report`. As capturas ficam nos anexos dos cenários, inclusive quando passam. O cenário de navegação também inclui ambiente, instalação e verificações quando as saídas foram fornecidas pelo comando acima. A reprodução normal compara as capturas claras de desktop e foco com as [referências Chromium Linux](scaffold.spec.ts-snapshots/) e tolera até 0,2% de pixels diferentes. Em uma divergência, inspecione a referência, a imagem obtida e a diferença no relatório. Use `pnpm exec playwright show-trace <arquivo.zip>` para abrir um rastro de falha em `test-results/`.

## Execução hospedada

No repositório publicado, procure o workflow `CI` em Actions pelo SHA avaliado. Com `gh` configurado no checkout publicado, a consulta equivalente é `gh run list --workflow ci.yml --commit "$revision"`, onde `revision` contém o SHA exato. Abra o run correspondente e registre seu link e os resultados de instalação congelada, `pnpm check` e Chromium. Quando nenhum run corresponder ao código avaliado, registre a evidência hospedada como pendente. [Configuração do workflow](../../../.github/workflows/ci.yml)
