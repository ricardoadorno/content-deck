# Constituição técnica do Content Deck

Direção proposta para o Content Deck. O checkout atual contém documentação e refinamento. A primeira materialização dessa arquitetura está descrita no [plano do scaffold](../../changes/CHG-005-scaffold-tecnico/plan.md).

## Identidades e localidade

| Identidade | Autoridade | Dependências estáticas entre unidades |
| --- | --- | --- |
| App | Executável, entrada, configuração do runtime, navegação, layout e composição de capacidades. | Modules e Packages. |
| Module | Capacidade semântica, incluindo regras, estado, operações, contratos e informação sob sua responsabilidade. Pode incluir UI, persistência e instrumentação locais. | Modules e Packages. |
| Package | Mecanismo técnico reutilizável, com comportamento e estado técnicos próprios. | Packages. |

Apps, Modules e Packages são identidades arquiteturais. Uma unidade pode ocupar um arquivo, um diretório ou um workspace. A presença de `package.json` indica empacotamento. Dependências entre unidades independentes passam por superfícies públicas e formam um grafo acíclico.

A aplicação web nasce em `apps/web` e concentra sua composição em `src/app`. Capacidades e mecanismos nascem no menor escopo em que suas responsabilidades sejam válidas, com código e testes organizados por fatia vertical. `apps/web/src/modules` e `apps/web/src/packages` recebem unidades locais quando surgirem. `modules/` e `packages/` na raiz recebem unidades promovidas por compartilhamento, isolamento, evolução independente ou fronteira própria. Uma unidade global pode ser consumida por uma unidade local. As unidades locais de um App pertencem ao seu escopo.

## Estado e informação

O componente controla estado de apresentação, a unidade de interação controla seus gestos e efeitos, e o App controla a composição. Estado semântico pertence ao Module responsável, estado técnico pertence ao Package correspondente e estado persistente pertence ao dono da informação. A unidade responsável pela derivação calcula o estado derivado. O compartilhamento segue a autoridade, a duração e a complexidade de cada estado. React State e reducers são as ferramentas iniciais. Coordenação adicional e máquinas de estados explícitas dependem de pressão concreta.

A aplicação roda no navegador, com acervo e preferências locais. IndexedDB oferece armazenamento por origem e Dexie oferece acesso, índices, transações e migrações. Operações semânticas e regras de integridade pertencem às capacidades proprietárias. A composição do App pode coordenar recursos compartilhados por capacidades. Backup, sincronização e recuperação além das garantias do navegador requerem mecanismos próprios quando entrarem no escopo.

## Interface e conteúdo

O DeckJam UI é um Package global em `packages/@deckjam/ui`. O App e seus Modules o consomem pelos exports públicos. O Package pode evoluir no mesmo checkout sem receber regras semânticas ou dependências do produto.

`@deckjam/ui` é a autoridade visual sobre tema, tokens, tipografia, geometria, estilos e componentes fundamentais. O App define o shell e a composição entre capacidades. Modules definem as interfaces específicas de suas capacidades. Mecanismos genéricos locais de interação podem viver em Packages.

Markdown é a direção para texto editável e interoperável. CodeMirror 6 cuida da edição, remark da análise e transformação estrutural e React Markdown da apresentação. O formato de intercâmbio entre sistemas, o documento interno do editor e o modelo semântico têm contratos próprios. Conteúdo externo é tratado como dado, com HTML arbitrário e código incorporado desabilitados e política explícita para URLs antes de habilitar renderização. Imagens mantêm sua representação binária quando o fluxo exigir esse tipo de conteúdo.

## Verificação e observabilidade

Modules verificam regras, operações, invariantes e contratos. Packages verificam comportamento técnico. Apps verificam composição e jornadas observáveis. A análise do grafo cobre fronteiras, superfícies públicas e ciclos. Testes em navegador dão evidência sobre a persistência real e sobre a integração das interfaces.

Instrumentação inicialmente local usa logging e Performance API quando houver operações que precisem ser compreendidas. Resultados, transições, duração, falhas e correlação podem ser registrados com identificadores técnicos e categorias de erro. Corpos, títulos, descrições, tags privadas, arquivos e imagens ficam fora da instrumentação de rotina.
