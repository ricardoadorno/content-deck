# PLN-001 — Integração técnica do primeiro recorte

Estratégia de Engenharia para materializar a [SPEC-001](../SPEC-001-primeiro-recorte.md) sobre o scaffold existente. As quatro Changes conservam suas fronteiras e resultados próprios.

## Estrutura de implementação

As fatias ficam em `apps/web`. Cada Module expõe seu `index.ts` como entrada para outros Modules e para o App. A divisão interna acompanha o comportamento de cada unidade.

| Caminho | Conteúdo e composição | Depende de |
| --- | --- | --- |
| `apps/web/src/app/` | Montagem existente, rotas, composição da conexão e dos serviços. Em `/`, combinar a criação de rascunho com as listas quando estiverem disponíveis. `/studio/:id` abre o editor. `/library` abre o mural. A composição fornece URLs para links do Studio e da prévia. | React Router e entradas públicas dos Modules. |
| `apps/web/src/modules/studio/` | Modelo, operações e persistência do Studio, página do item, sessão de autosave e extensão Markdown. Compor campos de escrita, badge e ações com `Button`, `Badge`, `Popover` e `Calendar` do DeckJam UI. | `tags`, Dexie, CodeMirror e UI. |
| `apps/web/src/modules/tags/` | Catálogo, normalização, unicidade, resolução e renomeação. O editor e a Library compõem seus controles de associação nas próprias fatias. | Dexie. |
| `apps/web/src/modules/studio-choice/` | Derivação, preferências, grade de listas e filtros. Compor `Table`, `Pagination`, `Tooltip` e `TooltipProvider`. A linha usa a URL fornecida pelo App. | Entradas de `studio` e `tags`, Dexie e UI. |
| `apps/web/src/modules/studio-files/` | Codec Studio v1, esquema de intercâmbio, diálogo de prévia e seleção de exportação. Usar `Dialog` e as operações públicas de acervo para ler e confirmar. | `studio`, parser JSONC, Zod e UI. A confirmação de tags fica dentro da operação de acervo. |
| `apps/web/src/modules/library/` | Operações de referências, persistência do Blob, entrada direta, mural e codec Library v1. Compor `Card`, `Badge` e `Dialog`. | `tags`, Dexie, APIs de arquivos do navegador, parser e Zod no intercâmbio e UI. |
| `apps/web/tests/` | Jornadas Playwright dos VAL-001 a VAL-004. Testes de regra e integração ficam nas fatias proprietárias. | Toolchain existente e superfícies públicas usadas na jornada. |

O App integra as fatias e fornece navegação por parâmetros de composição. As fatias importam superfícies públicas das dependências da tabela. `studio` pode receber os pontos de entrada de troca na composição do App, evitando realimentar o grafo de dependências. Cada codec e esquema ficam com o Module do formato. [Regra das superfícies públicas](../../../docs/architecture/topology.md#importações-e-promoção) · [Fronteiras do acervo](../../../docs/contracts/acervo-local.md#fronteiras-e-autoridade)

## Dependências por primeiro uso

| Primeiro uso | Dependências e finalidade |
| --- | --- |
| TKT-001-01 e integração do catálogo | `dexie` para armazenamento e transações e `dexie-react-hooks` para leituras reativas em React. `fake-indexeddb` fica em desenvolvimento quando a suíte isolada precisar simular armazenamento. As jornadas continuam em IndexedDB real. |
| TKT-001-02 | `@uiw/react-codemirror` e `@codemirror/lang-markdown` para o campo. Declarar `@codemirror/language`, `@codemirror/view` e outros pacotes CodeMirror no App quando importados diretamente. Usar a árvore sintática e as decorações. [Referência do CodeMirror](https://codemirror.net/docs/ref/) |
| TKT-003-01 e TKT-004-02 | `jsonc-parser` para inspecionar a árvore e detectar propriedades repetidas. O Studio aceita JSONC. A Library configura a leitura em modo JSON estrito. Zod valida envelopes e itens nas respectivas fronteiras. Publicar o esquema estrutural versionado a partir do mesmo modelo validado em execução. Os testes cobrem as regras semânticas que dependem do documento inteiro, do acervo ou do binário. [JSONC Parser](https://github.com/microsoft/node-jsonc-parser) · [Zod e JSON Schema](https://zod.dev/json-schema) |
| Todas as fatias de UI | Manter `@deckjam/ui` via `workspace:*` e importar pelos exports públicos identificados na tabela. React, Vite e React Router já pertencem ao App. |

Declarar novas dependências em `apps/web/package.json` quando houver o primeiro consumidor, resolver versões compatíveis com a toolchain e registrar no lockfile da raiz. Decisões como nomes de arquivos privados, componentes auxiliares e organização dos testes locais ficam com Executor dentro da fatia proprietária.

## Passagem para execução

| Ticket | Entrega de fronteira ou consumo | Insumos para execução |
| --- | --- | --- |
| [TKT-001-01](../../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-01-criar-e-retomar-um-rascunho) | Conexão inicial, esquema de conteúdos, rota pública e superfície de criação, leitura e escrita. | [Acervo local](../../../docs/contracts/acervo-local.md#operações-de-conteúdo-do-studio) · [Autosave](../../../docs/flows/primeiro-recorte.md#escrita-local-e-transições) |
| [TKT-001-02](../../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-02-formatar-markdown-no-campo) | Extensão de apresentação sobre o mesmo documento do editor. | [Markdown no campo](../../../docs/flows/primeiro-recorte.md#markdown-no-campo) |
| [TKT-001-03](../../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-03-revisar-concluir-e-reabrir) | Operações atômicas de estado. | [Estados e operações](../../../docs/contracts/acervo-local.md#operações-de-conteúdo-do-studio) · [Flush antes da ação](../../../docs/flows/primeiro-recorte.md#escrita-local-e-transições) |
| [TKT-001-04](../../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-04-organizar-tags-compartilhadas) | Catálogo e associação reativos, consumidos por escolha, arquivos e Library. | [Superfície compartilhada de tags](../../../docs/contracts/acervo-local.md#superfície-compartilhada-de-tags) |
| [TKT-002-01 e TKT-002-02](../../CHG-002-escolha-no-studio/tickets.md) | Derivação da atribuição, filtros, páginas e persistência das preferências. | [Leitura e preferências](../../../docs/contracts/acervo-local.md#leitura-e-preferências-da-escolha) · [Escolha e navegação](../../../docs/flows/primeiro-recorte.md#escolha-e-navegação) |
| [TKT-003-01 e TKT-003-02](../../CHG-003-arquivos-studio/tickets.md) | Esquema e codec do Studio, prévia, importação transacional e exportação seletiva. | [Arquivo Studio v1](../../../docs/contracts/intercambio-local.md#arquivo-studio-versão-1) · [Concorrência](../../../docs/contracts/intercambio-local.md#confirmação-e-concorrência) |
| [TKT-004-01 e TKT-004-02](../../CHG-004-referencias-library/tickets.md) | Acervo binário, mural e intercâmbio próprio da Library. | [Referências](../../../docs/contracts/acervo-local.md#referências-da-library) · [Arquivo Library v1](../../../docs/contracts/intercambio-local.md#arquivo-library-versão-1) · [Concorrência](../../../docs/contracts/intercambio-local.md#confirmação-e-concorrência) |

O primeiro ticket do Studio fornece a rota, leitura e escrita consumidas pelas demais capacidades. A escolha pode testar a derivação com dados preparados pelo contrato de leitura. O codec do Studio pode ser verificado isoladamente. Sua integração de conflitos exige as operações de conteúdo, reabertura e tags. A Library pode verificar suas variantes e mídia antes da integração de tags. A integração com o acervo real usa as superfícies proprietárias, inclusive nos testes que preparam dados.

## Ordem de integração

1. Executar TKT-001-01 sobre o scaffold. Fixar rota do item, abertura do banco e operações de criação, leitura e escrita. A rota raiz já permite criar um rascunho enquanto as listas são implementadas.
2. Executar TKT-001-02, TKT-001-03 e TKT-001-04 sobre essa base. Integrar catálogo e associações, provar proteção de escrita e preservar a sessão do editor na navegação e alteração de estados.
3. Integrar CHG-002 com leitura, rota e tags. Integrar CHG-003 com acervo, tags e reabertura. Integrar CHG-004 com o catálogo compartilhado. As três integram por essas superfícies da CHG-001. A entrega de uma delas independe das outras duas.
4. Usar o ticket VAL da própria Change ao materializar suas jornadas. A avaliação independente e a evidência do CI hospedado da CHG-005 seguem seus registros próprios.

## Coordenação dos pontos compartilhados

- A composição do App, o esquema Dexie e o roteador são pontos compartilhados. Quem integra uma fatia que os altera coordena essa edição com as demais. Mudanças em mais de uma fatia no mesmo checkout precisam preservar rota, schema e comportamento já verificados.
- Encaminhar a cada Executor o ticket, suas duas ou três seções de contrato e as revisões das superfícies que ele consome. Operações de tags, estado e importação são implementadas por seus responsáveis e reutilizadas pelos chamadores.
- Os [tickets de validação](../SPEC-001-primeiro-recorte.md#validação-automatizada-por-change) devem usar o mesmo contrato na preparação de dados. Testar falha de escrita e corrida de revisão além da jornada feliz. Verificar a proteção persistida e a atualização da prévia com IndexedDB real e duas abas. As provas de datas usam relógio fixo e o dia civil correto na zona do cenário.

## Decisões e retorno aos responsáveis

As decisões de Engenharia referidas como “a confirmar” nos Tickets constam nos contratos e fluxos listados em [Passagem para execução](#passagem-para-execução). O pacote de execução usa essas referências e as aprovações já registradas na SPEC-001 e nas Changes.

Engenharia escolheu o limite técnico dos arquivos da Library, os formatos raster v1, a política de repetição do autosave, a gramática das identidades de intercâmbio e a ordenação de desempate e de saldo. Alterações que ampliem mídia aceita, restrinjam a descrição ou modifiquem a experiência aprovada retornam a Produto e Handoff. A consolidação formal das aprovações no REQ-001 e o ajuste editorial dos links dos Tickets pertencem aos responsáveis por esses artefatos. A execução pode usar as decisões já registradas.
