# Content Deck — Product & Engineering Brief

**Ecossistema:** DeckJam  
**Categoria:** Information & Creative Systems  
**Estágio:** Fundação técnica e definição do MVP  
**Modelo de engenharia:** Spec 1.0 — Progressive Agentic Software Engineering  
**Status:** Direcionamento inicial proposto

## 1. Visão do produto

O Content Deck é um workspace pessoal de investigação, organização, exploração e produção de conteúdo digital.

Seu objetivo é transformar informações, referências, ideias e materiais digitais em um repertório estruturado que possa ser recuperado, classificado, relacionado, manipulado e combinado para produzir novos conteúdos.

O produto também funciona como laboratório de engenharia para investigar:

- Representação e classificação de informações.
- Organização e recuperação de repertórios.
- Manipulação e composição de conteúdos.
- Exploração de alternativas e decisões criativas.
- Proveniência e transformação de informações.
- Colaboração entre humanos e agentes de inteligência artificial.

Inicialmente, será uma ferramenta de uso pessoal, independente dos demais produtos do DeckJam, com possibilidade de evolução para um SaaS.

## 2. Proposta de valor

Reduzir a distância entre encontrar uma informação interessante e utilizá-la em uma produção concreta.

O Content Deck não deve servir apenas para acumular referências, mas para transformar o repertório acumulado em matéria-prima para investigação, escolhas e criação.

**Loop fundamental do produto:**

Capturar → Organizar → Explorar → Selecionar → Compor → Revisar → Reutilizar.

Essas atividades devem poder acontecer de maneira independente e iterativa, sem obrigar o usuário a seguir um workflow linear.

## 3. Escopo inicial

O desenvolvimento será dividido em dois níveis.

### Nano-MVP — Foundation

Estabelecer uma aplicação funcional, configurável, verificável e preparada para evolução.

- Application Shell.
- Navegação básica.
- Configurações do workspace.
- Temas claro, escuro e do sistema.
- Densidade visual confortável e compacta.
- Persistência local de preferências.
- Design system inicial.
- Engineering Harness para desenvolvimento com agentes.

Esse é o escopo do scaffold já produzido, cuja verificação integral ainda está pendente.

### MVP — Personal Creative Workspace

Permitir que o usuário complete um primeiro ciclo real de captura, organização, investigação e produção de conteúdo, sem depender de serviços externos ou inteligência artificial.

O MVP deve privilegiar simplicidade operacional, integridade dos dados e utilidade pessoal.

## 4. Features fundamentais

| Feature | Escopo inicial |
|---|---|
| **Workspace** | Shell, navegação, identidade e organização da aplicação. |
| **Settings** | Nome do workspace, aparência, densidade e restauração de preferências. |
| **Home** | Ações rápidas e acesso aos registros recentes. |
| **Library** | Cadastro, edição, exclusão e consulta de referências. |
| **Classification** | Tags, tipos de conteúdo e categorias básicas. |
| **Search & Filters** | Busca textual, ordenação e filtragem de registros. |
| **Collections** | Agrupamento intencional de referências. |
| **Lab** | Investigações com perguntas, notas, referências, alternativas e decisões. |
| **Studio** | Criação e edição de peças textuais utilizando referências. |
| **Creative Trace** | Identificação das referências e investigações associadas às peças. |
| **Data Management** | Exportação, backup e restauração do acervo local. |

A Library constitui a primeira capacidade central do produto. Lab e Studio devem começar com implementações pequenas, suficientes para demonstrar a utilização do repertório em uma produção.

## 5. Modelo informacional inicial

| Conceito | Responsabilidade |
|---|---|
| `Settings` | Preferências do ambiente. |
| `Reference` | Material digital capturado ou cadastrado. |
| `Tag` | Classificação atribuída a um registro. |
| `Collection` | Agrupamento de referências. |
| `Investigation` | Contexto de exploração de uma questão ou objetivo. |
| `Alternative` | Possibilidade considerada em uma investigação. |
| `Decision` | Escolha realizada e sua justificativa. |
| `Artifact` | Conteúdo produzido pelo usuário. |

Uma referência poderá conter título, tipo, URL de origem, descrição, conteúdo textual, tags e datas de criação e atualização.

Inicialmente, os tipos de referência poderão incluir links, textos, notas, imagens referenciadas por URL e vídeos referenciados por URL.

Fragmentos, relações semânticas tipadas, classificações multidimensionais e versionamento avançado serão introduzidos conforme a necessidade.

Esses conceitos não exigem, necessariamente, entidades persistentes ou módulos independentes.

## 6. Design e experiência

### Direção visual

O Content Deck deverá possuir uma identidade de ferramenta criativa profissional, combinando clareza informacional, modularidade e personalidade visual.

A linguagem visual seguirá os fundamentos do Human Infrastructure e do DeckJam:

- Playful Constructivism como direção artística.
- Operational Geometry como linguagem gráfica.
- Superfícies predominantemente neutras.
- Formas geométricas, modularidade e hierarquia tipográfica.
- Cores utilizadas para comunicar significado e destacar operações.
- Aparência consistente nos temas claro e escuro.

A interface não deve parecer um jogo, embora possa incorporar padrões de seleção, exploração e composição inspirados em jogos.

### Estrutura da interface

| Região | Responsabilidade |
|---|---|
| Sidebar | Navegação entre áreas do produto. |
| Header | Contexto atual e ações principais. |
| Workspace | Área central de exploração ou produção. |
| Inspector | Propriedades e relações do elemento selecionado, quando necessário. |
| Dialogs e Popovers | Configurações e operações contextuais. |

### Componentes iniciais

Button, Input, Select, Checkbox, Textarea, Card, Badge, Dialog, Dropdown, Sidebar, Tabs, SearchField, EmptyState, Alert, ResourceCard e indicadores de carregamento.

Os componentes devem surgir a partir das necessidades reais das funcionalidades.

### Princípios de interação

Priorizar manipulação direta, feedback claro, navegação previsível, acessibilidade por teclado, estados vazios úteis, tratamento explícito de falhas e preservação do controle do usuário.

Não utilizar animações, dashboards, gamificação ou elementos decorativos que prejudiquem a eficiência do workspace.

## 7. Stack tecnológica

| Tecnologia | Finalidade |
|---|---|
| TypeScript | Linguagem principal e contratos. |
| React | Interface e composição de experiências. |
| Vite | Ambiente de desenvolvimento e build. |
| CSS e Design Tokens | Estilização, temas e linguagem visual. |
| IndexedDB | Persistência local dos dados. |
| pnpm Workspaces | Gerenciamento do monorepo. |
| Turborepo | Coordenação de tarefas entre unidades. |
| Node.js | Tooling e execução de verificações. |
| Node Test Runner | Testes de operações e regras. |
| Playwright | Verificação E2E das jornadas. |
| Git e GitHub | Versionamento e organização do trabalho. |
| AGENTS.md e Skills | Contexto e procedimentos de desenvolvimento agêntico. |

Storybook poderá ser introduzido quando o catálogo de componentes justificar uma superfície própria de documentação e experimentação.

Não haverá inicialmente backend, autenticação, banco de dados remoto, infraestrutura distribuída ou dependência de provedores de IA.

## 8. Arquitetura de software

Adotar a topologia progressiva da Spec 1.0, organizada em Apps, Modules e Packages.

| Unidade | Responsabilidade |
|---|---|
| App | Entrega web, apresentação, navegação e composição de fluxos. |
| Module | Autoridade sobre uma capacidade, suas operações, estados e invariantes. |
| Package | Mecanismos composáveis e reutilizáveis sob contratos identificáveis. |

### Topologia inicial

    content-deck/
    ├── apps/
    │   └── content-deck/
    │       ├── src/
    │       │   ├── app/
    │       │   ├── features/
    │       │   ├── modules/
    │       │   │   └── settings/
    │       │   └── main.tsx
    │       └── tests/
    │           ├── unit/
    │           └── e2e/
    ├── packages/
    │   └── ui/
    ├── docs/
    ├── changes/
    ├── research/
    ├── tooling/
    ├── .agents/
    │   └── skills/
    ├── AGENTS.md
    ├── README.md
    ├── package.json
    ├── pnpm-workspace.yaml
    └── turbo.json

### Modules candidatos à evolução

| Module | Autoridade |
|---|---|
| Settings | Preferências e configurações. |
| References | Repertório, classificação e referências. |
| Investigations | Perguntas, alternativas e decisões. |
| Artifacts | Documentos, composição e produção. |

Somente Settings pertence ao scaffold atual. Os demais módulos devem emergir durante a implementação dos comportamentos correspondentes.

Creative Trace, backup, busca e coleções podem começar como operações ou fluxos locais, sem constituir módulos independentes.

### Princípios arquiteturais

- Behavior-first e organização por vertical slices.
- Fronteiras semânticas antes de abstrações.
- Operações e contratos explícitos.
- Acoplamento intencional às ferramentas.
- Autoridade identificável sobre dados e comportamentos.
- Estado local, persistido e derivado claramente distinguível.
- Dependências estáticas sem ciclos entre fronteiras independentes.
- Evolução estrutural proporcional à complexidade observada.
- Independência arquitetural dos demais projetos do DeckJam.

Não introduzir repositories genéricos, motores universais de workflows, microserviços ou bibliotecas compartilhadas de domínio antecipadamente.

## 9. Histórias iniciais

As histórias abaixo representam sugestões de trabalho, sujeitas a refinamento e aprovação.

### Foundation

| ID | História | Critério básico de aceitação |
|---|---|---|
| US-01 | Como usuário, quero acessar o workspace para utilizar suas funcionalidades. | A aplicação inicia e apresenta navegação funcional. |
| US-02 | Quero personalizar o nome do workspace. | Um nome válido é salvo e exibido. |
| US-03 | Quero alterar o tema da aplicação. | O tema escolhido é aplicado corretamente. |
| US-04 | Quero configurar a densidade visual. | A interface respeita a preferência selecionada. |
| US-05 | Quero manter minhas configurações entre sessões. | Preferências são recuperadas após recarregar. |
| US-06 | Quero restaurar as configurações padrão. | A restauração confirmada não afeta outros dados. |

### Library

| ID | História | Critério básico de aceitação |
|---|---|---|
| US-07 | Quero cadastrar uma referência digital. | A referência é validada, armazenada e exibida. |
| US-08 | Quero editar e excluir referências. | As operações preservam a integridade das relações existentes. |
| US-09 | Quero classificar referências com tags. | Posso associar tags e recuperar registros classificados. |
| US-10 | Quero pesquisar e filtrar meu repertório. | Os resultados correspondem aos critérios informados. |
| US-11 | Quero agrupar referências em coleções. | Posso recuperar os materiais de uma coleção. |

### Investigation & Creation

| ID | História | Critério básico de aceitação |
|---|---|---|
| US-12 | Quero iniciar uma investigação sobre determinado assunto. | Uma investigação pode ser criada e retomada. |
| US-13 | Quero associar referências à investigação. | Os materiais permanecem acessíveis no contexto. |
| US-14 | Quero registrar abordagens e decisões. | Alternativas e escolhas podem ser consultadas posteriormente. |
| US-15 | Quero criar uma peça a partir de uma investigação. | A peça é criada preservando sua associação de origem. |
| US-16 | Quero editar e exportar uma peça. | O conteúdo textual pode ser salvo e exportado em Markdown. |
| US-17 | Quero consultar a origem de uma produção. | As referências e investigações associadas são recuperáveis. |

### Data & Reliability

| ID | História | Critério básico de aceitação |
|---|---|---|
| US-18 | Quero exportar um backup do meu acervo. | Um arquivo JSON válido é produzido. |
| US-19 | Quero restaurar meu acervo. | Os dados e relações abrangidos pelo backup são recuperados. |
| US-20 | Quero ser informado quando uma operação falhar. | A aplicação distingue falha de sucesso e não sobrescreve dados indevidamente. |

## 10. Verificação, estado e observabilidade

Cada Feature deverá considerar, proporcionalmente à sua complexidade, quatro categorias de requisitos:

| Categoria | Compromisso |
|---|---|
| BR — Behavioral | Realizar o comportamento esperado. |
| QR — Quality | Preservar integridade, qualidade e restrições. |
| VR — Verification | Possuir capacidade permanente de demonstrar suas garantias. |
| OR — Observability | Permitir compreender resultados e falhas relevantes. |

Os cenários críticos devem ser definidos antes da implementação correspondente.

As principais jornadas de verificação serão:

- Configurar o workspace e recuperar suas preferências.
- Cadastrar, classificar e recuperar uma referência.
- Criar uma investigação e associar materiais.
- Produzir uma peça preservando sua origem.
- Exportar e restaurar o acervo sem perder relações.
- Identificar e tratar falhas relevantes de persistência.

Estados de carregamento, edição, gravação, conclusão e falha devem possuir semântica compreensível. A utilização de bibliotecas formais de máquinas de estado não é necessária inicialmente.

Logs estruturados locais, resultados explícitos de operações e inspeção do IndexedDB devem constituir a primeira base de observabilidade, sem coleta remota de informações privadas.

## 11. Engineering Harness

O desenvolvimento deverá ser preparado para colaboração contínua entre humanos e agentes.

**AGENTS.md:** ponto de entrada com contexto do projeto, políticas essenciais, comandos e referências autoritativas.

**Skills iniciais:**

- `product-context` — compreensão do produto e requisitos.
- `module-design` — fronteiras, contratos e arquitetura.
- `change-execution` — implementação de mudanças governadas.
- `verification-observability` — testes, evidências e instrumentação.
- `ui-development` — componentes, design system e interfaces.

**Conhecimento do projeto:**

- `docs/` — produto, arquitetura e garantias estabelecidas.
- `changes/` — mudanças propostas ou executadas e suas evidências.
- `research/` — hipóteses, experimentos e descobertas.
- `tooling/` — verificações e mecanismos de engenharia.

Evitar duplicação documental, geração especulativa de requisitos e formalização desproporcional.

## 12. Evolução do produto

| Incremento | Objetivo |
|---|---|
| 00 — Foundation | Workspace configurável e fundação técnica reproduzível. |
| 01 — Library | Capturar, classificar e recuperar referências. |
| 02 — Repertoire | Organizar coleções e utilizar materiais em diferentes contextos. |
| 03 — Investigation | Explorar perguntas, alternativas e decisões. |
| 04 — Creation | Compor, editar e exportar artefatos. |
| 05 — Provenance | Preservar origens e relações das produções. |
| 06 — Consolidation | Demonstrar integridade, recuperação e utilidade do MVP. |

Após o MVP, investigar fragmentação de conteúdo, relações semânticas, classificação avançada, composição multimídia, escolhas contextuais e operações assistidas por agentes.

A adoção de backend, sincronização, colaboração multiusuário e monetização dependerá de necessidades demonstradas.

## 13. Fora do escopo inicial

- Autenticação e múltiplas organizações.
- Sincronização em nuvem.
- Marketplace e pagamentos.
- Editor audiovisual completo.
- Banco vetorial e grafo de conhecimento avançado.
- Agentes autônomos e workflows complexos de IA.
- Redes sociais e publicação automatizada.
- Aplicativos móveis nativos.

## 14. Critério de conclusão do MVP

O MVP estará funcionalmente completo quando for possível capturar referências, organizá-las, recuperá-las, utilizá-las em investigações, produzir uma peça textual, consultar sua origem e preservar o acervo entre sessões e por backup.

A conclusão técnica dependerá também de build reproduzível, verificações das jornadas críticas, tratamento adequado de falhas, observabilidade suficiente e documentação coerente com a implementação.

O primeiro critério de valor do produto será sua capacidade de participar de atividades reais de investigação e criação, e não a quantidade de funcionalidades implementadas.

---

**Nota de escopo:** este documento preserva a visão anterior do Content Deck, a topologia da Spec 1.0 e a stack do scaffold existente. As funcionalidades posteriores a Settings, a direção de interface, as histórias e sua ordem são propostas de evolução. A inspeção do ZIP confirma a estrutura inicial, mas não substitui a execução integral do build e dos testes E2E, ainda pendentes. Nenhuma demanda comercial é considerada validada.
