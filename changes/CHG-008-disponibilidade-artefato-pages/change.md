# CHG-008 — Reduzir falha de disponibilidade do artefato Pages

## Context

A [execução remota](../refinement/problems/PRB-003-verificacao-e-build-pages.md#artefato-indisponível-na-publicação) teve upload bem-sucedido e falha na busca imediata do artefato. Tratar a hipótese de atraso de visibilidade e a duplicação de nomes em novas tentativas; a causa interna não está comprovada. Não publicar ou declarar entrega nesta execução. BATCH-047 e BATCH-048 constam no [registro](../registry/batches.yaml).

## Transformation Record

### Execution

O workflow separa `build-pages` de `deploy`, preservando a dependência da verificação, a exclusão de PRs e as permissões apenas no deploy. O build identifica o artefato pela tentativa e expõe seu nome como saída do job; o deploy consome esse nome, inclusive quando apenas a publicação for repetida. Uma espera de 30 segundos precede a consulta da ação para mitigar a hipótese de atraso; ela não garante disponibilidade e adiciona latência à publicação. A separação e a espera não substituem uma confirmação em execução real.

A estrutura YAML, as dependências, nomes e permissões foram verificadas localmente; `pnpm check` passou (incluindo 18 testes unitários e build). As actions reais e a repetição de jobs não podem ser reproduzidas localmente: GitHub CLI não está autenticado e nenhuma publicação foi iniciada. Base `1433ba1` com alterações locais, ainda sem commit; Validator deve reavaliar uma árvore identificável. Após integração, observar upload, busca do artefato e resultado do Pages em nova execução. Uma eventual falha continua sujeita a investigação, e uma repetição completa do workflow antigo pode criar nomes duplicados.
