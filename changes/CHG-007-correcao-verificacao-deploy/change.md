# CHG-007 — Corrigir verificação e build do GitHub Pages

## Context

A falha de publicação reportada e o problema adicional de prefixo estão documentados em [PRB-003](../refinement/problems/PRB-003-verificacao-e-build-pages.md#falha-reportada-e-evidência). Escopo: restaurar as verificações existentes e fazer o build do Pages receber e distinguir a variável de ambiente, sem publicar nem alterar as funções do produto. A distribuição das dependências do Workspace e o comando opcional de teste são questões separadas.

No [registro de Batches](../registry/batches.yaml), BATCH-045 reúne a investigação e BATCH-046 registra esta execução; ambos são relacionados a esta transformação.

## Transformation Record

### Execution

Os seis arquivos do Workspace foram formatados; o ESLint recebeu globais para os ambientes efetivamente usados e ignora dependências vendorizadas locais e fontes auxiliares de `.agents/`. Dois `catch` passaram a documentar a opção de continuar sem armazenamento local e um laço deixou de declarar variável não utilizada. A tarefa de build do Turbo declara `GITHUB_PAGES` como entrada, permitindo que a variável chegue ao Vite e que seus resultados tenham caches distintos.

Em Node 26, `pnpm check` passou integralmente e os 26 testes Playwright do aplicativo passaram em Chromium. O teste opcional do Workspace no navegador também passou. O teste do modelo passou em cópia temporária com escopo CommonJS; o comando documentado falhou no escopo ES module original, conforme PRB-003. O HTML do build Pages foi verificado com `/content-deck/assets/`, o build comum com `/assets/` e a volta ao Pages recuperou o prefixo correto após alternar o cache. O build mantém o aviso de tamanho do pacote Markdown.

A base é `a7eca3c` com alterações locais não submetidas a commit; o Validator deve avaliar uma árvore identificável. O CI e a publicação no GitHub não foram executados nesta correção. A confirmação em ambiente remoto depende de a alteração ser integrada e do workflow concluir.
