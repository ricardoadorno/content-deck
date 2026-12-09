# Fluxos de engenharia

## Desenvolvimento local

O fluxo parte de um checkout com a toolchain indicada e a UI em `packages/@deckjam/ui`. A instalação congelada verifica a resolução do lockfile. `pnpm dev` inicia a SPA e `pnpm check` executa as verificações essenciais. Playwright usa o build e um navegador com dependências de sistema disponíveis. [Contrato da toolchain](../contracts/toolchain.md)

## Atualização do DeckJam UI

Consultar o manifesto, os exports, as regras de contribuição e os guias em `packages/@deckjam/ui`. Alterar componentes e tokens compartilhados na biblioteca. Compor regras e experiências do Content Deck em suas próprias unidades. Quando a UI mudar, verificar os efeitos no App e executar os scripts específicos da biblioteca conforme a alteração. Atualizar o lockfile da raiz quando mudarem dependências da UI. Artefatos gerados, como `storybook-static`, e metadados `*:Zone.Identifier` ficam fora do conjunto de fontes. [Consumo de DeckJam UI](../design/design-system.md)

## Playground e catálogo da UI

A partir da raiz, `pnpm --filter @deckjam/ui dev` serve o playground. `pnpm --filter @deckjam/ui storybook` inicia o catálogo. `pnpm --filter @deckjam/ui build-storybook` gera a distribuição estática do catálogo e `pnpm --filter @deckjam/ui test:stories` exercita as stories em claro e escuro. O pacote também mantém `lint`, `typecheck`, `build` e `test:e2e` próprios.

## Evolução de uma capacidade

Começar pela unidade que detém a regra ou o mecanismo. Explicitar o import público quando outra unidade precisar atravessar a fronteira. Atualizar o desenho e os contratos afetados na Change. Cobrir a integração com as evidências que correspondem à responsabilidade alterada. [Topologia](../architecture/topology.md) · [Estratégia de verificação](../design/verification.md)

## Fluxos do produto

- [Fluxos técnicos do primeiro recorte](primeiro-recorte.md) descreve escrita, transições, navegação e troca de arquivos.
