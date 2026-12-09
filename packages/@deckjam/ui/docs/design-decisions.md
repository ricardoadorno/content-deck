# Decisões e validação

## 7 de dezembro de 2026 · API pública e expansão do registry

O Deck UI usa o registry oficial shadcn no preset Base Nova como base. A expansão adiciona 36 módulos ao catálogo compartilhado e mantém as implementações locais e as versões anteriores da API. Os 63 módulos ficam disponíveis na entrada principal, nos subcaminhos e no Storybook. O playground mantém seus 27 exemplos de componentes.

A entrada `form` do registry Base Nova não contém arquivos. Formulários usam os elementos de `Field` com controles existentes. Componentes de comportamento especializado usam as dependências do registry, como Embla para Carousel e React DayPicker para Calendar. A política de tema continua nos tokens de claro e escuro do Deck UI. O realce de código usa temas de alto contraste; a paginação usa links nativos e as listas de equipes têm rótulos acessíveis.

## 5 de dezembro de 2026 · Componentes e composições

- A família B dá 8 px aos controles, 12 px aos cartões e 18 px aos diálogos. Os tokens por papel se aplicam também aos cantos internos que acompanham o cartão ou o diálogo. A escala genérica segue disponível para usos que não adotam esses papéis.
- FieldGroup usa intervalos de 16 px. As descrições em Projetos ganham entrelinha de 24 px e as células de Entregas usam 4 px de margem interna vertical. A densidade de Entregas fica na composição, onde a rolagem e o alvo de detalhe podem ser verificados juntos.
- O tema usa Mist para superfícies elevadas em claro e Ink 800 em escuro. Mist mantém margem acima de 3:1 para a borda funcional de um campo sobre o popover. Com o tom secundário claro testado, essa combinação ficava abaixo de 3:1.
- O primeiro acesso de ListFeedback usa o pictograma de carta na moldura. O texto e a ação sustentam a tarefa. A pasta continua disponível para a comparação em Storybook e a compreensão do pictograma exige revisão humana.

O Combobox preserva seus botões de abrir e limpar como ações de ponteiro, com o campo como ponto de entrada pelo teclado. As stories exercitam foco, seleção, limpeza e auditoria axe com a lista aberta. Passaram 78 stories por tema, 19 testes Playwright, lint, tipagem e os dois builds. [Plano de evolução estética](guides/plano-de-evolucao-estetica.md)

## 4 de dezembro de 2026 · Laboratório visual

O laboratório é uma rota do workspace carregada sob demanda. A prévia usa os mesmos tokens da galeria e calcula o contraste com Color.js. O tamanho e o peso da amostra determinam o limiar de contraste para texto. Entrelinha e margem interna podem ser comparadas diretamente na composição.

Combinações com contraste aprovado no tema ativo podem ser salvas no armazenamento local. Elas guardam os nomes dos tokens e os ajustes tipográficos e de espaço. Ao trocar de tema ou reaplicar um preset, o resultado reflete as cores efetivas do tema.

Passaram 59 stories por tema, 19 testes Playwright, lint, tipagem e os builds. O axe auditou a interface com combinações de contraste aprovado e insuficiente nos dois temas. A inspeção a 320 px cobriu o salto entre ajustes e prévia, texto longo e reaplicação após recarregar.

## 4 de dezembro de 2026 · Escalas de cor e acessibilidade automatizada

As cinco famílias de marca têm escalas de 50 a 950 em `theme.css`. As cores oficiais ocupam níveis explícitos e os aliases existentes resolvem para esses níveis. Papéis semânticos de exploração, descoberta, superfícies e gráficos reutilizam as escalas onde cabem. Fundamentos documenta as amostras e os pares de texto e superfície.

Color.js mede contraste e ordenação por luminância com os tokens resolvidos pelo navegador. O axe via Playwright audita o workspace, o agrupamento por status, o formulário com erro e o catálogo. As duas bibliotecas são dependências de desenvolvimento. O comando `pnpm test:a11y` executa a suíte em claro e escuro, com relatórios anexados por teste.

Passaram 40 pares de contraste por tema. Os menores valores medidos foram 4,78:1 para texto e 3,23:1 para elementos não textuais. A validação também aprovou as 55 stories em cada tema, os 16 testes Playwright, lint, tipagem e os dois builds. A galeria foi conferida em 320 e 1440 px nos dois temas.

## 4 de dezembro de 2026 · Workspace e Atlas of Choices

A interface do design system se apresenta como Deck UI e adota [Atlas of Choices](guides/atlas-of-choices.md) como referência visual. A abertura prioriza Projetos. Fundamentos e Catálogo ficam disponíveis no menu e no painel de referências, com os endereços existentes preservados. O [DESIGN.md](../DESIGN.md#topologias-do-workspace) registra a topologia de cada superfície e as hipóteses para os quatro produtos.

Projetos usa uma lista linear como vista inicial e oferece agrupamento por status como segunda leitura. As duas vistas compartilham os resultados da busca e do filtro. A criação adiciona a mesma entrada aos dois modos e o quadro empilha os campos quando falta largura. A demonstração opera em memória.

O painel do Atlas adapta o corpo-caminho das pranchas curvas, os nós da prancha ortogonal e a junção das molduras de carta para uma composição plana. Ela usa as cores consolidadas e é decorativa. Os links e os estados operacionais usam os tokens semânticos. O nome do pacote e a chave local do tema preservam os contratos existentes.

Passaram 54 stories em cada tema, 10 testes Playwright em Chromium, lint, tipagem e os dois builds. A inspeção visual em 1440, 390 e 320 px cobriu lista e agrupamento, com navegação por teclado e retorno de foco exercitados nas suítes.

## 2 de dezembro de 2026 · Fundação inicial

### Stack

A pasta continha referências e o manual, sem aplicação ou metadados Git. A fundação foi implementada na raiz como SPA com React 19.3.1, TypeScript 5.9.3 e Vite 8.4.1, em Node 24.16.0 e npm 12.0.2. O lockfile registra as versões resolvidas.

A CLI shadcn 4.23.1 inicializou o preset Nova. `shadcn info --json` confirmou `style: base-nova`, `base: base`, Lucide, Tailwind v4 e o alias `@`. O núcleo tem 15 módulos do registry oficial sobre Base UI 1.9.0, com customização local de tokens e variantes. O catálogo usa Storybook 11.0.1, Vitest 5.1.2 e Playwright 1.65.2.

### Identidade

O guia em `ref/` fornece os valores originais das cinco cores, a família de neutros e os papéis de índigo, jade e laranja. Os estudos visuais dão a gramática de arcos, módulos, círculos e losangos. A abertura do catálogo aplica essa gramática em uma composição abstrata, e as telas de trabalho usam a intensidade Quiet.

No tema escuro, um índigo mais luminoso preserva contraste na ação primária. Sucesso e aviso têm pares próprios. Bricolage Grotesque, Inter, a unidade de 4 px, o raio de 10 px, o símbolo modular e as cores funcionais são propostas de aplicação registradas em [DESIGN.md](../DESIGN.md).

### Operação

As habilidades oficiais de shadcn e Storybook foram instaladas no escopo de `.agents/skills/`. O `AGENTS.md` mantém o trecho oficial gerado pelo Storybook e indica o comando Vitest que valida os dois temas. A demonstração usa fixtures em memória e persiste apenas a escolha de tema. Os scripts de build produzem saídas estáticas separadas para aplicação e catálogo.

## 2 de dezembro de 2026 · Ampliação do catálogo

O registry oficial no preset `base-nova` adicionou Checkbox, Radio Group, Input Group, Combobox e Slider para formulários. Table, Progress, Dropdown Menu, Sheet, Alert Dialog e Toast atendem às composições de dados e aos fluxos de interação. As dependências compartilhadas do registry reutilizam os controles já presentes no projeto.

A galeria mostra preferências editáveis com validação, cartões de métrica e progresso, uma tabela de entregas com filtro e painel lateral e uma confirmação de arquivamento reversível. O toast usa o provedor da Base UI. A notificação da frente mantém a ação de fechar acessível, e os controles de notificações cobertas ficam ocultos enquanto a pilha está recolhida.

Gráficos de barras e linha usam o Chart do shadcn com Recharts e os tokens `chart-*` existentes. Cada gráfico inclui uma tabela de valores. Os exemplos de formulários, tabela, sobreposições e gráficos são carregados ao abrir suas abas. Os dados de demonstração ficam em memória. [Toast da Base UI](https://base-ui.com/react/components/toast) · [Chart do shadcn](https://ui.shadcn.com/docs/components/base/chart)

Nesta etapa, as 44 stories passaram nos dois temas com axe e os oito testes Playwright passaram em Chromium. Também passaram o lint, a tipagem e os builds da aplicação e do Storybook. A CLI do Storybook aprovou as 22 stories de `src/components/patterns` com axe após reiniciar o servidor local. O build do catálogo mantém o aviso de tamanho para dependências do Storybook. A revisão visual conferiu formulário, tabela e gráficos em desktop e mobile, a rolagem interna da tabela a 320 px, o contraste dos eixos em escuro e o foco nas notificações com `F6`.

## 2 de dezembro de 2026 · Páginas do catálogo

A aplicação expõe um índice em `/catalogo`, seis rotas por categoria e uma rota para cada um dos 27 componentes e 12 padrões. As categorias exibem as demonstrações em sequência e o índice mantém links individuais pesquisáveis. A navegação usa links nativos e o fallback do Vite para abertura direta e recarga das rotas. Em telas estreitas, o exemplo individual aparece acima da navegação lateral.

As páginas reutilizam os componentes shadcn/Base UI e as composições do playground, com carregamento por categoria. O estado misto de Checkbox usa um traço visual além do atributo acessível. A preferência de tema continua no armazenamento local.

A verificação no localhost abriu as 39 rotas individuais e comparou o índice com os arquivos instalados em `src/components/ui`. A navegação por âncoras dentro de categorias, a abertura de páginas individuais e a ordem do exemplo em telas estreitas foram conferidas em Chromium. Passaram os 10 testes Playwright, as 49 stories em cada tema, o lint, a tipagem e os builds da aplicação e do Storybook.

## Verificações da fundação inicial

| Verificação | Resultado |
| --- | --- |
| `npm ci` em uma pasta temporária | Aprovado com o `package-lock.json`. O npm 12 informou o bloqueio do pós-instalação de esbuild |
| `npm run lint` e `npm run typecheck` | Aprovados |
| `npm run build` | Aprovado |
| `npm run build-storybook` | Aprovado. O Vite emitiu aviso de tamanho para dependências do catálogo |
| `npm run test:stories` | 25 stories aprovadas em claro e escuro. 50 execuções com axe, contratos de interação e contraste de 13 pares de cor por tema |
| `npm run test:e2e` | 7 testes aprovados em Chromium. Incluem navegação, filtro e busca, validação e criação, retorno de foco, preferência de movimento e layout |
| `npx storybook tools docs list` | Listou as entradas reais do catálogo |
| `npx storybook tools test run src/components/ui/button.stories.tsx` | 3 stories aprovadas, sem violações axe. A configuração usa um projeto Vitest e roda os temas em sequência no script completo |

A revisão visual em Chromium cobriu a abertura em 1440 × 900 e 390 × 844, a galeria de cores, o diálogo de criação em escuro e o preview do Storybook com alternância de tema. Os testes também verificaram a ausência de overflow horizontal em 768 × 1024 e 320 × 720 nos dois temas. A opção `--changed` do Storybook fica disponível em uma futura cópia com Git. A revisão humana da tipografia e do símbolo está pendente.

## Monorepo pnpm

- O catálogo Vite, o Storybook e as respectivas suítes vivem neste repositório. O pacote privado `@deckjam/ui` exporta fontes, estilos e tokens para aplicativos consumidores. React e React DOM são dependências peer, com a versão de desenvolvimento fixada no catálogo do workspace.

- O nome canônico do pacote é `@deckjam/ui`. Consumidores do antigo `@human-infrastructure/ui` precisam atualizar a dependência e os imports ao migrar para esta biblioteca; pacotes distintos com o nome antigo devem ser avaliados separadamente.
- Um lockfile e um catálogo pnpm centralizam a instalação. Turborepo organiza os builds e seu cache local. As suítes de navegador executam a cada chamada.
- Os aliases internos são definidos em `imports` no manifesto do pacote. TypeScript, Vite e shadcn resolvem o mesmo mapeamento.
