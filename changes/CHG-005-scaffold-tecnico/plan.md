# Plano técnico do scaffold

Proposta de Engenharia para a [CHG-005](change.md). A [constituição técnica](../../docs/architecture/constitution.md) registra as decisões duráveis. O resultado esperado é um checkout reproduzível que instala, executa e verifica uma aplicação web mínima com a UI oficial.

## Fundação executável

- Raiz privada do monorepo com `package.json`, `pnpm-workspace.yaml`, lockfile único, `turbo.json`, configuração-base TypeScript estrita, ESLint, Prettier, EditorConfig e Git ignore. O workspace reconhece `apps/*`, `modules/*`, `packages/*` e `packages/@deckjam/*`. Diretórios e configurações ganham arquivos quando tiverem uso.
- `apps/web` é o executável do produto. O Package da UI mantém o playground e o catálogo próprios. Vite serve e compila a SPA React. A entrada e a composição das rotas ficam em `src/app`. Usar React Router em modo declarativo, com rota inicial e uma superfície técnica mínima para verificar a UI. O shell e os providers ganham arquivos próprios quando a composição precisar deles.
- A referência inicial é Node 26 LTS, pnpm 12, React 19, Vite 8, TypeScript estrito e Tailwind 4. A seção de consumo da UI registra a combinação exata exercitada. Fixar a versão do pnpm em `packageManager`, manter a mesma linha Node no desenvolvimento e no GitHub Actions e registrar as versões resolvidas no lockfile. O restante da toolchain usa versões compatíveis confirmadas ao montar o workspace. [Node.js Releases](https://nodejs.org/en/about/previous-releases) · [Vite](https://vite.dev/guide/)
- Turborepo orquestra tarefas do workspace. `dev` é persistente e sem cache. `build` tem o `dist/` como saída e inclui os fontes consumidos da UI nas entradas de cache. Os scripts do playground e do catálogo são executados no escopo do pacote. Formatação e análise transversal do grafo podem rodar na raiz. O build gera artefatos estáticos. A hospedagem com URLs de histórico precisa responder com `index.html` nas rotas da SPA, inclusive ao recarregar ou abrir um item em outra aba. A escolha de hospedagem fica fora do scaffold.
- Git serve ao versionamento e GitHub Actions à integração contínua. Os comandos de desenvolvimento e CI compartilham as configurações locais. A organização fica na raiz até haver reutilização que justifique Packages próprios de tooling.

## Consumo de DeckJam UI

O manifesto local de `@deckjam/ui@0.1.0` declara pacote privado, React e React DOM `^19.0.0` como peers, Node `^22.22.0 || >=24` e exportações de TSX e CSS fonte. Os pontos públicos incluem `@deckjam/ui`, `components/*`, `patterns/*`, `styles.css` e `theme.css`. O catálogo exporta `Button`, `Badge`, `Calendar`, `Popover`, `Table`, `Pagination`, `Tooltip`, `Dialog` e `Card`. `TooltipProvider` pertence à composição que usa tooltips. As interações específicas precisam ser conferidas em cada Change. [Repositório oficial](https://github.com/ricardoadorno/ui)

Compilar `@deckjam/ui/styles.css` com `@tailwindcss/vite` da mesma linha do Tailwind usado pela UI. O CSS oficial usa `source(none)` e declara suas próprias fontes. O CSS de entrada do App pode declarar `@source` para seu código e para unidades consumidoras quando existirem. Tokens, fontes, resets, tema e componentes vêm da UI oficial. Os estilos do App ficam com composição, dimensão e comportamento locais. shadcn/UI permanece fundamento da biblioteca. Instalar `lucide-react` diretamente somente se o App importar ícones diretamente, alinhando a versão com a biblioteca. Para o editor, aplicar os tokens oficiais sobre o estilo técnico do CodeMirror quando ele entrar em uso. Storybook fica no repositório da UI. [Tailwind CSS e detecção de classes](https://tailwindcss.com/docs/detecting-classes-in-source-files)

**Origem da dependência.** A UI oficial é um Package global em `packages/@deckjam/ui`. O App consome `"@deckjam/ui": "workspace:*"`. Incluir `packages/@deckjam/*` nos padrões do workspace, resolver as entradas `catalog:` da biblioteca pelo catálogo da raiz e gerar o lockfile comum. A instalação do CI usa a cópia do Package presente no checkout. O import de componentes e estilos continua pela API pública do pacote. Os fluxos do playground e do Storybook pertencem à UI e são acionados separadamente. [Topologia](../../docs/architecture/topology.md#workspace-com-escopo) · [Fluxos da UI](../../docs/flows/README.md#atualização-do-deckjam-ui)

**Prova histórica da API.** A partir do commit local, `pnpm pack` gerou um tarball com SHA-256 `087df0aa5bddd871af71a2a9ad256091b1f6cea3baa92c2fd66c3d801a269339`. Em um consumidor temporário, Node 26.14.0, pnpm 12.26.0, React/React DOM 19.0.0, TypeScript 5.9.3, Vite 8.4.1, plugin React 6.3.1 e plugin Tailwind 4.3.5 passaram por instalação, instalação congelada em novo diretório, checagem TypeScript estrita e build. A prova importou componentes pela raiz e por subcaminho e confirmou no CSS gerado a presença de fontes oficiais e de uma utilidade usada pelo consumidor. O Chromium local falhou ao iniciar por falta de bibliotecas do sistema, entre elas `libglib-2.0.so.0`. Tema em execução, foco, acessibilidade e execução no runner do CI seguem para verificação do scaffold.

## Bibliotecas e pressão de uso

| Responsabilidade | Direção adotada ou proposta | Aplicação |
| --- | --- | --- |
| Edição e transformação | CodeMirror 6 com `@uiw/react-codemirror` e `@codemirror/lang-markdown`. React Markdown e `remark-gfm` para renderização. `unified`, `remark-parse` e `remark-stringify` para transformações estruturais. | Instalação quando houver edição, renderização ou transformação efetivamente no escopo. A decisão de produto sobre Markdown na CHG-001 continua aberta. WYSIWYG fica para investigação se a experiência o exigir. |
| Persistência e validação | IndexedDB/Dexie, `dexie-react-hooks` para consultas que precisem reagir a mudanças e Zod para fronteiras de dados. APIs nativas Web Crypto e File/Blob quando aplicáveis. | Instalação junto ao primeiro consumidor de cada mecanismo. Sem schema de exemplo, camada genérica de persistência ou fixtures de domínio no scaffold. |
| Mecanismos complementares | dnd-kit, TanStack Table/Virtual, date-fns, MiniSearch, react-resizable-panels, rehype-sanitize, Zustand, XState e `@xyflow/react` são opções. | Escolha conforme a necessidade real de interação, volume, processamento ou coordenação. |

A composição do scaffold usa o runtime e a UI oficial. O desenho de observabilidade começa com logging e Performance API. A instrumentação acompanha as operações reais e as restrições da [constituição](../../docs/architecture/constitution.md#verificação-e-observabilidade).

## Relação com as Changes de produto

| Change | Consequência para o desenho da base | Decisão que permanece no recorte de produto |
| --- | --- | --- |
| [CHG-001 Escrita e revisão](../CHG-001-escrita-e-revisao-studio/change.md#context) | A base precisa acomodar acesso por URL, UI oficial e escrita transacional local. O badge de salvamento deve refletir o resultado da escrita mais recente confirmada. | Limite de descrição, contrato do autosave e eventual Markdown visível. O modelo e as transições do Studio pertencem a esta Change. |
| [CHG-002 Escolha do próximo trabalho](../CHG-002-escolha-no-studio/change.md#context) | A listagem consome as operações de leitura do Studio e aplica atribuição por prioridade ao conjunto elegível antes da paginação. Tabela e tooltip oficiais são opções disponíveis. | Elegibilidade, ordenação padrão, janela de revisão e combinação de tags precisam de decisão de produto. |
| [CHG-003 Arquivos do Studio](../CHG-003-arquivos-studio/change.md#context) | A rota do item deve funcionar em outra aba. A confirmação precisa reler o estado persistido e validar a proteção do concluído junto à escrita. JSONC de entrada e JSON de saída são contratos próprios do Studio. | Engenharia ainda define schema e versão de arquivo, parser JSONC, erros, duplicatas e concorrência. Produto ainda pode definir vencimento separado e especificação. |
| [CHG-004 Referências da Library](../CHG-004-referencias-library/change.md#context) | Texto e binários precisam coexistir. Studio e Library compartilham identidade de tags, com a renomeação visível nos dois. A base permite uma superfície semântica local de tags quando for materializada. | Entrada, metadados e experiência de troca de arquivos dependem de Produto/Handoff. Formato de imagem e portabilidade serão definidos com esse escopo. |

CHG-002 e CHG-003 dependem do acervo e das operações da CHG-001 para uso integrado. A CHG-004 precisa do contrato comum de tags para integração e pode evoluir independentemente dos arquivos do Studio. Essas relações fornecem contexto para a fundação e preservam a avaliação individual de cada Change. [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados)

## Verificação do scaffold

O [contrato da toolchain](../../docs/contracts/toolchain.md) define os comandos de raiz. A [estratégia de verificação](../../docs/design/verification.md) define as evidências por fronteira e por ambiente.

A validação independente precisa conseguir instalar com lockfile congelado em checkout limpo, executar os comandos documentados e confirmar o comportamento da UI em navegador. A checagem de navegação cobre acesso direto e recarga na rota usada como prova. Testes com `fake-indexeddb` entram com a persistência e complementam os testes em IndexedDB real. A verificação em CI deve confirmar que o pacote local resolve pelo workspace, com instalação congelada em um checkout contendo suas fontes.
