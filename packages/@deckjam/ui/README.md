# Deck UI

Design system e playground em React, TypeScript e Vite. O Storybook e a aplicação usam os mesmos componentes shadcn/ui sobre Base UI e o mesmo tema Tailwind CSS v4.

## Uso local

No monorepo Content Deck, execute `pnpm install --frozen-lockfile` na raiz e use a versão do pnpm definida no manifesto da raiz. O catálogo e o lockfile da raiz resolvem a instalação conjunta. Use `pnpm --filter @deckjam/ui dev` para o playground e `pnpm --filter @deckjam/ui storybook` para o catálogo. Em distribuição independente, o pacote mantém seu catálogo e lockfile próprios.

O [workspace](http://localhost:5173) permite buscar, filtrar, criar e consultar projetos de demonstração em lista ou por status. Os projetos ficam em memória e o tema escolhido é salvo no navegador. O [catálogo do playground](http://localhost:5173/catalogo) tem busca, páginas de categoria e links diretos para 27 componentes e 12 padrões. A tabela de entregas aceita busca, filtro e ordenação. Os gráficos permitem consultar os valores em uma tabela. A tecla `F6` leva o foco às notificações abertas.

O [laboratório visual](http://localhost:5173/laboratorio) permite experimentar cores, fontes, tamanhos, pesos, entrelinha e margem interna em uma amostra editável. O contraste acompanha o tema ativo. Escolha uma combinação pronta ou dê um nome a uma combinação que passou no contraste para guardá-la neste navegador.

No [Storybook](http://localhost:6006), use **Tema** na barra do preview para comparar estados em claro e escuro. O Storybook documenta os 63 módulos de UI compartilhados, incluindo os componentes do preset Base Nova. A aplicação monta o provedor de notificações na raiz e o Storybook cria um gerenciador por story.

## Tema e manutenção

| Caminho | Responsabilidade |
| --- | --- |
| [DESIGN.md](DESIGN.md) | Topologias do workspace, decisões e critérios de aplicação |
| [Atlas of Choices](docs/guides/atlas-of-choices.md) | Direção de arte e linguagem visual do DeckJam |
| [Dossiê Timeless Interfaces](docs/guides/deck-ui-dossie-timeless-ui.md) | Diretrizes e hipóteses para aplicar o Atlas em interfaces |
| [Plano de evolução do Deck UI](docs/guides/plano-de-evolucao-deck-ui.md) | Prioridades, piloto em Projetos e critérios para adotar mudanças no sistema |
| [Plano de evolução estética](docs/guides/plano-de-evolucao-estetica.md) | Estudos por elemento e por família de componentes, com pranchas de comparação e critérios de escolha |
| [src/styles/theme.css](src/styles/theme.css) | Paleta, papéis semânticos, raio, ritmo e feedback |
| [src/index.css](src/index.css) | Entrada de estilos e mapeamento Tailwind |
| [components.json](components.json) | Configuração shadcn, aliases e base |
| [src/components/ui](src/components/ui) | Componentes do registry oficial e variantes locais |
| [src/components/patterns](src/components/patterns) | Formulário e menu do espaço, cartões, tabela, gráficos, ações e feedback |
| [src/features/projects](src/features/projects) | Playground e suas stories |
| [AGENTS.md](AGENTS.md) | Fluxo persistente de trabalho para agentes |
| [docs/design-decisions.md](docs/design-decisions.md) | Decisões iniciais e validação |

Altere o tema em `theme.css`, mantendo os pares semânticos de claro e escuro. Para novas fontes, atualize o carregamento e os usos em `index.css` e registre a intenção em `DESIGN.md`. Revise a galeria e os estados de foco e contraste no Storybook.

A partir de `packages/@deckjam/ui`, consulte `pnpm dlx shadcn@latest info --json`, `pnpm dlx shadcn@latest docs <componente>` e `pnpm dlx shadcn@latest add <componente> --dry-run`. Revise o diff antes de integrar mudanças ao código local. Use as [habilidades do workspace](../../../.agents/skills) para descoberta e stories.

## Validação de acessibilidade

Instale o navegador de teste com `pnpm exec playwright install chromium`. Em Linux, use `pnpm exec playwright install --with-deps chromium` se as bibliotecas de sistema do navegador estiverem faltando. Rode `pnpm test:a11y` para calcular o contraste dos tokens com Color.js e auditar com axe as telas e estados do workspace e do catálogo, nos dois temas. O teste também verifica as âncoras da marca e a progressão de luminância das escalas.

`pnpm test:a11y --reporter=html` gera um relatório com as razões de contraste e as auditorias axe anexadas, incluindo o laboratório visual. A suíte `pnpm test:e2e` inclui essas verificações. `pnpm test:stories` roda as stories em claro e escuro, incluindo os pares de cor exibidos e a galeria em largura reduzida.

## Reuso

A API pública inclui `@deckjam/ui` (todos os componentes de `src/components/ui` e suas partes), subcaminhos `components/*`, `patterns/*`, `styles.css` e `theme.css`. Use `Field` para compor formulários e `TooltipProvider` na árvore que usa `Tooltip`. Para realçar sintaxe em `CodeBlock`, importe `useHighlightedCode` pela entrada principal. As exportações apontam para TSX e CSS fonte. Use React 19 como peer e compile `styles.css` com Tailwind 4. O Content Deck consome o pacote privado por `workspace:*`. `pnpm pack` continua disponível para consumidores externos que precisem fixar um artefato sem registry. Veja o [diagnóstico de integração](docs/ecosystem-local.md).

Para uma nova marca, atualize os tokens semânticos dos dois temas, a documentação de intenção, as stories e as jornadas que cobrem os fluxos do produto.
