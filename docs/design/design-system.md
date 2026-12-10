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

## Auditoria de adoção do BATCH-027

DeckJam UI é a base visual. Para cada controle ou estado de interface, preferir um export público que cumpra o papel e preserve a interação aprovada. A contagem de 55 de 67 pontos é evidência da revisão avaliada, sem meta de cobertura percentual. A auditoria agrupa os 12 pontos fora da contagem da UI e revisa também os elementos de feedback e agrupamento destacados pelo Validator. [Matriz de adoção](../../changes/registry/evidence/BATCH-027/README.md#adoção-do-deckjam-ui)

### Substituições e composições com a biblioteca

| Superfície | Export público e decisão | Verificação |
| --- | --- | --- |
| Descrição no editor e critérios nas configurações das listas | Usar `Collapsible`, `CollapsibleTrigger` e `CollapsibleContent` de `@deckjam/ui/components/collapsible`. Compor o trigger com o `Button` oficial, como na story. Descrição inicia aberta. Cada critério inicia recolhido e mantém estado independente, identificado pela lista. Reutilizar os campos e a lógica de negócio atuais. | Tab encontra o gatilho, Enter e Espaço alternam `aria-expanded`, e painel fechado fica fora da navegação. Reabrir a descrição preserva texto, edição pendente e layout sem borda permanente. Recolher critérios preserva os valores ainda em edição. [API](../../packages/@deckjam/ui/src/components/ui/collapsible.tsx) · [Story](../../packages/@deckjam/ui/src/components/ui/collapsible.stories.tsx) |
| Erros de leitura e de operação em páginas e diálogos | Usar `Alert` e `AlertDescription` nos avisos de falha que pertencem à página ou ao lote. Usar `FieldError` associado ao controle quando o problema pertence a um campo. Manter o badge de salvamento com anúncio de status. | Um anúncio por erro, texto em português e associação acessível ao campo onde couber. Falhas de prévia continuam distinguíveis de entradas inválidas. [Alert](../../packages/@deckjam/ui/src/components/ui/alert.tsx) · [Field](../../packages/@deckjam/ui/src/components/ui/field.tsx) |
| Envio de arquivos e entrada da Library | Compor `Field`, `FieldLabel`, `FieldSet` e `FieldLegend` nas entradas de arquivo, título e grupos de tipo ou tags. Os controles já vêm do kit. Nas opções de seleção por cartão, conservar um rótulo associado ao controle e a área clicável atual. | Clicar o rótulo ativa ou foca seu controle. Nome acessível, mensagens de validação, grupos desativados e seleção por teclado continuam funcionando. [Field](../../packages/@deckjam/ui/src/components/ui/field.tsx) |
| Carregamento e acervo vazio | Usar `Spinner` com mensagem localizada em esperas visíveis de página ou leitura de arquivo, com uma única região de status. Usar `Empty` no mural sem referências. A tabela do Studio já compõe `TableRow` e `TableCell` oficiais para a ausência de resultados, preservando os cabeçalhos. | Estados de carregamento, falha e vazio são distinguíveis. A navegação e a estrutura da tabela continuam válidas. [Spinner](../../packages/@deckjam/ui/src/components/ui/spinner.tsx) · [Empty](../../packages/@deckjam/ui/src/components/ui/empty.tsx) |
| Prévia de importação do Studio | Usar `Card` como superfície visual das entradas válidas e inválidas. Conservar o agrupamento semântico e o grid de versões lado a lado em conflito. | Nome e estado da entrada, mensagens por item, escolhas e link para outra aba permanecem acessíveis. [Card](../../packages/@deckjam/ui/src/components/ui/card.tsx) |

### Composições locais justificadas

- **Oito links de navegação.** Permanecem links reais do React Router no shell, no retorno do editor e da Library, na tabela e na abertura da versão local em outra aba. O kit fornece variantes para apresentação de ações. A composição local conserva `href`, navegação do roteador, cliques modificados e abertura de aba. A linha de tabela usa uma ação de ponteiro complementar ao link focável. O retorno do editor aciona o flush pela navegação. [Button](../../packages/@deckjam/ui/src/components/ui/button.tsx) · [Navegação](../flows/primeiro-recorte.md#escolha-e-navegação)
- **CodeMirror.** O campo de corpo precisa de cursor, seleção, histórico e decorações que preservem fonte Markdown. Usa os tokens do kit e convive com `Input` e `Textarea` oficiais nos outros campos. [Markdown no campo](../flows/primeiro-recorte.md#markdown-no-campo)
- **Cartão no mural.** O `article` de `ReferenceTile` dá nome acessível, foco e medição ao mural. O visual do cartão já é `Card`. O item de lista e a medição com `ResizeObserver` pertencem à Library. Preservar ordem de leitura e foco, uma coluna a 320 px e três ou quatro colunas nos tamanhos aprovados. [ReferenceTile](../../apps/web/src/modules/library/ReferenceTile.tsx)
- **Tags e filtros.** `Badge` composto com botão já é uso da biblioteca. A seleção, os gestos de associação e a edição no lugar são interação do produto. Manter `Badge` e `Input` públicos, e corrigir o encaixe e a persistência conforme o ticket de tags. Painéis, grid, listas semânticas, labels e regiões de anúncio podem permanecer locais quando sua função é composição ou quando o controle já é oficial. [Operação das tags](../flows/primeiro-recorte.md#escrita-local-e-transições)

Os dois disclosures e as correções de tags e datas entram no retorno imediato ao Executor. Feedback e formulários têm pontos de adoção identificados acima para revisão delimitada. Os achados de adoção são independentes do aceite de LIB-01 e LIB-02 na revisão avaliada. [Passagem para o Executor](../../changes/refinement/plans/PLN-002-revisao-batch-027.md#passagem-para-o-executor)
