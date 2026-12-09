# CHG-005 — Scaffold técnico do Content Deck

## Identidade

- Transformação proposta por Engenharia a partir do direcionamento técnico fornecido pelo usuário e da [evidência inicial sobre o scaffold](../refinement/problems/PRB-001-content-deck.md#evidência-inicial).
- A fundação visual atende diretamente à necessidade [N10 DeckJam UI](../refinement/problems/PRB-001-content-deck.md#n10-deckjam-ui).

## Context

Estabelecer a fundação verificável do repositório, com monorepo pnpm/Turbo, aplicação web React/Vite, consumo oficial de DeckJam UI e verificações locais e em CI. O escopo cobre somente infraestrutura. Studio, Library, persistência funcional, troca de arquivos e comportamento de edição pertencem aos respectivos recortes de produto.

- **Situação.** O usuário incorporou o DeckJam UI ao monorepo. A origem Git anterior foi substituída no desenho pelo Package local. A instalação congelada e as verificações locais do novo fluxo passaram. A execução hospedada do workflow ainda não foi exercitada.
- **Dependências operacionais.** Fontes do Package `packages/@deckjam/ui` presentes em checkout limpo e catálogo de dependências da raiz resolvido. A fundação é independente da entrega das quatro Changes de produto.
- **Referências.** [Constituição técnica](../../docs/architecture/constitution.md) · [Plano do scaffold](plan.md) · [Relação com as Changes de produto](plan.md#relação-com-as-changes-de-produto)

### Linhagem contextual

| Batch no [registro](../registry/batches.yaml) | Relação | Contribuição |
| --- | --- | --- |
| BATCH-001 | inherited | [N10 DeckJam UI](../refinement/problems/PRB-001-content-deck.md#n10-deckjam-ui) e [Evidência inicial](../refinement/problems/PRB-001-content-deck.md#evidência-inicial) |
| BATCH-017 | co-refined | [Documentação técnica](../../docs/README.md) e [Contrato da toolchain](../../docs/contracts/toolchain.md) |
| BATCH-018 | co-refined | [Workspace com escopo](../../docs/architecture/topology.md#workspace-com-escopo) e [Integração da UI no workspace](#integração-da-ui-no-workspace) |
| BATCH-016 | co-refined | [Fundação executável](plan.md#fundação-executável) e [Consumo de DeckJam UI](plan.md#consumo-de-deckjam-ui) |
| BATCH-021 | co-refined | [CHG-005 Fundação e evidência](../refinement/SPEC-001-primeiro-recorte.md#chg-005-fundação-e-evidência) |
| BATCH-022 | co-refined | [VAL-005 Validar a fundação e o DeckJam UI](validation-ticket.md) |

## Registro da transformação

### Engineering

Apps, Modules e Packages seguem a [constituição técnica](../../docs/architecture/constitution.md). O [plano](plan.md) define a topologia inicial, as verificações, as dependências postergadas até o uso e o contrato de consumo da UI. A origem atual no workspace e o resultado da prova histórica ficam em [Consumo de DeckJam UI](plan.md#consumo-de-deckjam-ui).

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-005](validation-ticket.md).

A [especificação do scaffold](spec.md) delimita o checkout executável, a superfície técnica, as verificações e a unidade de execução.

O refinamento conjunto registra a fronteira com o produto e a evidência de checkout em [CHG-005 Fundação e evidência](../refinement/SPEC-001-primeiro-recorte.md#chg-005-fundação-e-evidência).

A avaliação da fundação existente segue com Validator, conforme a Spec e o contrato da toolchain.

### Execution

A raiz contém a toolchain pnpm/Turbo, os comandos de verificação, a configuração de CI e a análise do grafo. `apps/web` contém a SPA técnica e seu consumo dos estilos oficiais. O App usa o subcaminho público do Button após a entrada raiz da UI expor uma falha na pré-otimização local do Vite.

Em checkout temporário com store vazio, a instalação congelada resolveu o commit `175e2bb1d2fdd39aa6d80718f184300e466ffe24` pelo transporte Git redirecionado ao checkout local da UI. O lockfile conserva a origem GitHub. `pnpm check` passou com três testes de arquitetura. O servidor de desenvolvimento e o Fast Refresh foram exercitados no Chromium. `pnpm test:e2e --repeat-each=3` passou seis execuções com Chromium e axe, usando bibliotecas e fontes extraídas em diretório temporário.

A execução do workflow no GitHub e a disponibilidade remota do commit continuam pendentes. O workflow usa `DECKJAM_UI_READ_TOKEN` na etapa de instalação quando o segredo está disponível.

### Validation

**Blocked.** A validação independente avaliou uma cópia limpa dos arquivos do workspace, incluindo as alterações sem commit sobre `0f9ebc21ae25dfc7965b139cb7445f19ca43a5fb`. Com Node 26.14.0 e pnpm 12.26.0, `pnpm install --frozen-lockfile --store-dir <store-vazio>` falhou com `ERR_PNPM_GIT_FETCH_FAILED` ao solicitar credencial do GitHub para a UI. A consulta direta de `refs/heads/main` também exigiu credencial. O manifesto aponta para a origem oficial e o lockfile fixa `175e2bb1d2fdd39aa6d80718f184300e466ffe24`. A referência local `origin/main` aponta para `c86fc5e6fee9ca073ad708c8430967e26a1c12bb`. A disponibilidade da revisão fixada no GitHub e a execução do workflow com acesso de leitura seguem pendentes.

- Em outra cópia limpa, a instalação congelada com `--offline` passou usando o store populado pelo diagnóstico do Executor a partir da revisão local da UI. `pnpm check` passou em formatação, lint, tipos, três testes de arquitetura, análise do grafo e build estático.
- `pnpm test:e2e --repeat-each=3` passou 6/6 em Chromium sobre o build estático, usando as bibliotecas e fontes extraídas pelo Executor. Os testes cobriram abertura direta, navegação e recarga, foco e acionamento pelo teclado, tema claro/escuro, estilos e fonte oficial, largura de 320 px e axe nos dois temas da rota técnica.
- Uma fixture temporária adicional resolveu um import pelo nome de um workspace ligado por symlink e validou o acesso por sua exportação pública. Ao introduzir uma dependência de volta para a unidade local do App, o verificador reportou alcance e ciclo e terminou com status 1.

As verificações locais dão evidência da aplicação e da toolchain com a revisão disponível no store. A aceitação requer provar a instalação congelada a partir do GitHub em ambiente limpo e executar o workflow com acesso de leitura.

### Rechecagem da origem Git pública

Após a abertura do repositório da UI, `git ls-remote` passou sem credenciais e `pnpm install` baixou a revisão pública `c86fc5e6fee9ca073ad708c8430967e26a1c12bb` em cópia temporária com store vazio. A instalação congelada do scaffold continua bloqueada porque o GitHub responde `not our ref` para `175e2bb1d2fdd39aa6d80718f184300e466ffe24`, revisão fixada no lockfile que acrescenta dependências da API oficial. O manifesto e o lockfile do workspace foram preservados.


### Integração da UI no workspace

O Package `packages/@deckjam/ui` passou a ser a origem de `@deckjam/ui`. O manifesto web usa `workspace:*`, o lockfile da raiz liga o App à biblioteca e o workflow usa instalação congelada sem credencial específica para a UI. O grafo reconhece a unidade com escopo e suas superfícies públicas. A configuração original do Storybook foi recuperada da revisão autoral local. A integração também corrigiu a tipagem de um teste de catálogo e limitou a autorização adicional do servidor Vite ao diretório do addon necessário ao runner.

Em checkout limpo passaram a instalação congelada, `pnpm check` e 2 E2E do App. Na UI passaram lint, typecheck, build Vite, build Storybook e 19 E2E. A rodada completa final de stories passou com 114 testes no tema claro e 114 no escuro. Uma rodada anterior apresentou falha de acessibilidade no Menubar que não se repetiu na rodada final. A referência autoral isolada também apresentou uma falha distinta na suíte clara. Nenhum componente visual foi alterado nesta integração.

A validação histórica acima se refere à origem Git anterior. A execução hospedada do workflow com a origem de workspace ainda não foi observada.
