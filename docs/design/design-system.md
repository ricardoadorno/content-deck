# Consumo de DeckJam UI

## Origem e superfície pública

O código da biblioteca consumida pelo Content Deck está em [`packages/@deckjam/ui`](../../packages/@deckjam/ui/README.md). O manifesto do App usa `"@deckjam/ui": "workspace:*"` como contrato. O pnpm liga o Package local e o lockfile da raiz fixa as dependências externas da biblioteca. A edição da UI ocorre no mesmo checkout e a validação no CI usa a cópia incluída nesse checkout.

A revisão inspecionada distribui TSX e CSS fonte. Oferece a entrada principal, `components/*`, `patterns/*`, `styles.css` e `theme.css`. React e React DOM 19 são peers. Consumidores consultam a API da revisão efetivamente instalada antes de adotar um componente. A UI compartilhada é a autoridade sobre cores, tipografia, tema, espaçamento, raio, estados de foco e componentes fundamentais.

O scaffold importa `Button` pelo subcaminho público `@deckjam/ui/components/button`. A entrada principal do pacote causou uma falha na pré-otimização do servidor Vite durante a execução local. O subcaminho passou no servidor de desenvolvimento e no build. [Registro da execução](../../changes/CHG-005-scaffold-tecnico/change.md#execution)

## Pipeline de estilos

O App importa `@deckjam/ui/styles.css` a partir de seu CSS de entrada e o Vite o compila com o plugin Tailwind na linha usada pela UI. A folha oficial usa detecção automática desabilitada e registra suas próprias fontes. Utilidades do consumidor exigem `@source` apontando para seu código e para outras unidades que as emitam. O App fica responsável por composição, dimensão e comportamento espacial. Fontes, reset, tema e tokens são consumidos da biblioteca. [Detecção de classes no Tailwind](https://tailwindcss.com/docs/detecting-classes-in-source-files)

O shell centraliza providers transversais quando houver consumo. Tooltips requerem `TooltipProvider`. A interface usa variantes e tokens públicos e mantém regras do produto perto da capacidade correspondente. A implementação shadcn permanece no DeckJam UI. O [README da UI](../../packages/@deckjam/ui/README.md) descreve o catálogo, o playground e as stories. Esses fluxos são executados no escopo do pacote. A configuração-fonte `.storybook/` está junto da UI. Os comandos de catálogo constroem ou testam as stories com os arquivos do Package. `storybook-static` é saída gerada. Estilos especializados do CodeMirror podem consumir tokens do DeckJam UI enquanto preservam as regras técnicas do editor.

## Pontos de integração das primeiras Changes

| Uso | Superfícies identificadas | Comportamento a verificar quando houver interface |
| --- | --- | --- |
| Escrita e revisão | Button, Badge, Calendar e Popover. | Abrir o calendário a partir da ação, foco previsível e retorno após seleção ou fechamento. |
| Escolha | Table, Pagination, Tooltip e TooltipProvider. | Link de linha acessível, descrição por teclado e ponteiro, paginação independente. |
| Troca de arquivos | Dialog e componentes de seleção da biblioteca. | Foco inicial e retorno, seleção explícita e consulta do item em outra aba. |
| Library | Card e Badge. | Leitura e navegação coerentes com cartões de alturas diferentes. |

A presença de exports foi conferida no checkout oficial. A composição, a semântica acessível e a adequação às jornadas dependem da implementação de cada Change.
