# Content Deck — Nano MVP

Scaffold novo e independente, não uma migração do workspace anterior. Ambiente de investigação e criação de conteúdo, seguindo Spec 1.0. Nesta versão, somente configurações básicas são oferecidas: nome do workspace, tema e densidade, salvos no IndexedDB; descarte e restauração de padrões. Library, Lab, Studio, Creative Trace e integração com IA são prospectivos.

## Executar localmente

Requisitos: Node >= 22.16, pnpm 10.6.5, navegador moderno. Use a mesma origem/porta para recuperar dados locais.

```sh
corepack enable
corepack prepare pnpm@10.6.5 --activate
pnpm install
pnpm dev
```

Abra a URL mostrada pelo Vite (normalmente http://localhost:5173). Se Corepack não estiver disponível, instale pnpm 10.6.5 por um método confiável. As versões diretas são fixadas; o lockfile não foi gerado neste ambiente por falta de acesso ao registry. Após instalação bem-sucedida, revise e versione `pnpm-lock.yaml`.

## Verificação

```sh
pnpm test                     # operações e sinais, doubles de persistência
pnpm check:boundaries         # check estático deliberadamente limitado
pnpm typecheck
pnpm build
pnpm --filter @human-infrastructure/content-deck exec playwright install chromium
pnpm test:e2e                 # interface + IndexedDB no navegador
```

Sem dependências instaladas, `node --experimental-strip-types --test apps/content-deck/tests/unit/*.test.ts` e `node tooling/check-boundaries.mjs` funcionam com Node 22.16+. Consulte `changes/nano-settings.md` e `docs/verification.md` para resultados efetivamente observados e lacunas. Não confunda existência de testes com aprovação.

## Mapa

- `apps/content-deck`: App React/Vite; feature Settings; Module Settings local.
- `packages/ui`: Human Infrastructure, tokens e componentes genéricos.
- `docs/product.md`: estado de produto e limites; `docs/architecture.md`: fronteiras.
- `docs/spec-1.0.md`: constituição fornecida, sem alterações.
- `changes/`: delta e evidências; `research/agenda.md`: hipóteses, não backlog aprovado.
- `AGENTS.md` e `.agents/skills/`: harness local.

Dados permanecem por perfil, navegador e origem. Sem conta, sincronização, backup ou garantia de durabilidade fora do armazenamento do navegador. Não há deploy ou release confirmados. Inicialize Git somente após revisar o conteúdo (`git init -b main`, `git status`).
