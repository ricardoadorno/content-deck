---
title: "Deck UI — Timeless Interfaces"
subtitle: "Dossiê de direção visual, padrões de interação e arquitetura extensível de design system"
version: "0.2.0"
date: "2026-12-04"
language: "pt-BR"
status: "Proposta de suplemento para validação; não altera decisões consolidadas do Atlas"
parent_document: "atlas-of-choices.md (v2.0)"
scope: "product-ui, design-system, interaction, accessibility, visual-quality"
---

# Deck UI — Timeless Interfaces

**Atlas of Choices · Operational Geometry · Intelligence at Play**  
**Hipótese de acabamento: Soft Functionalism**  
**Hipótese de interação: Constructive UI**

> Estruturas reconhecíveis, superfícies acolhedoras, objetos manipuláveis e possibilidades em movimento.

Este dossiê transforma a direção de arte do Atlas of Choices em um programa operacional para projetar, implementar, avaliar e evoluir interfaces. Seu ponto de partida são as sete referências visuais selecionadas pelo autor na conversa sobre Timeless UI e a análise subsequente de seus mecanismos comuns. A finalidade não é reproduzir telas, criar uma estética uniforme para todo produto ou aprovar automaticamente um novo design system. É estabelecer uma gramática capaz de produzir soluções próprias, confortáveis e reconhecíveis em diferentes contextos.

A interface é uma ferramenta de trabalho antes de ser uma vitrine. Seu valor artístico deve aparecer na organização, nas relações entre objetos, na precisão e na maneira como ela convida a agir. Sua expressividade varia de acordo com a tarefa. Um formulário pode ser silencioso e ainda pertencer ao mesmo universo que uma cena de cartas em transformação.

## Sumário

1. [Contrato com o Atlas e precedência](#1-contrato-com-o-atlas-e-precedência)
2. [Evidências e leitura das sete referências](#2-evidências-e-leitura-das-sete-referências)
3. [Filosofia de interface atemporal](#3-filosofia-de-interface-atemporal)
4. [Princípios estéticos e sua execução](#4-princípios-estéticos-e-sua-execução)
5. [Arquitetura espacial e composição](#5-arquitetura-espacial-e-composição)
6. [Tokens, cor e temas](#6-tokens-cor-e-temas)
7. [Geometria, materialidade e densidade](#7-geometria-materialidade-e-densidade)
8. [Tipografia, iconografia e ilustração](#8-tipografia-iconografia-e-ilustração)
9. [Padrões de interação duráveis](#9-padrões-de-interação-duráveis)
10. [Biblioteca de componentes](#10-biblioteca-de-componentes)
11. [Padrões compostos e superfícies de produto](#11-padrões-compostos-e-superfícies-de-produto)
12. [Estados, agência e operações assíncronas](#12-estados-agência-e-operações-assíncronas)
13. [Motion e continuidade](#13-motion-e-continuidade)
14. [Acessibilidade, responsividade e localização](#14-acessibilidade-responsividade-e-localização)
15. [Arquitetura de implementação extensível](#15-arquitetura-de-implementação-extensível)
16. [Design Judge, anti-slop e visual QA](#16-design-judge-anti-slop-e-visual-qa)
17. [Laboratório e validação](#17-laboratório-e-validação)
18. [Roadmap e critérios de entrega](#18-roadmap-e-critérios-de-entrega)
19. [Contrato para agentes de design e código](#19-contrato-para-agentes-de-design-e-código)
20. [Governança e integração ao Atlas](#20-governança-e-integração-ao-atlas)
21. [Constituição de bolso e fontes](#21-constituição-de-bolso-e-fontes)

[Anexo A — Matriz de contraste de candidatos](#anexo-a-matriz-de-contraste-de-candidatos)

# 1. Contrato com o Atlas e precedência

## 1.1. Hierarquia da linguagem

```text
Atlas of Choices                 linguagem visual guardiã
├── Playful Constructivism       direção de arte
├── Operational Geometry          gramática de unidades e relações
├── Intelligence at Play         filosofia expressiva
├── Gestural Plasticity          extensão artística opcional
└── Deck UI                      implementação em produtos digitais
    ├── Soft Functionalism       hipótese de acabamento visual
    ├── Constructive UI          hipótese de padrões de interação
    ├── Foundations              tokens, tipografia, espaço, cor
    ├── Components               controles e objetos de interface
    ├── Patterns                 soluções compostas por tarefa
    └── Domain adapters          Learning, Content, Agent, Roguelike...
```

Os dois nomes novos são descritores internos de trabalho, não marcas, escolas históricas estabelecidas ou novos pilares. Timeless UI é uma propriedade aspiracional: não há como provar atemporalidade de uma interface recém-concebida.

## 1.2. O que permanece, o que evolui

| Estado | Decisão |
|---|---|
| Consolidado no Atlas | Cinco pilares, paleta original, linguagem visual, geometria operacional, modos Quiet/Active/Expressive, núcleo de referências clássicas |
| Consolidado no Atlas | Plasticidade Gestual opcional; clareza, verdade do conteúdo, acessibilidade e tarefa prevalecem sobre metáfora |
| Diretriz existente | Separar marca, tokens semânticos e componentes; extrair padrões a partir de necessidades reais; preservar diferenças de domínio |
| Evidência desta curadoria | Preferência declarada pelas sete imagens; não implica aprovação de todos seus detalhes |
| Proposta deste suplemento | Soft Geometry, Layered Surfaces, Chromatic Restraint, Tactile Minimalism, Illustrative Integration, Quiet Chrome, Comfortable Density, Typographic Quietness |
| Proposta deste suplemento | Valores de radius, espaçamentos, temas, tokens de estados, arquitetura de packages, contratos e critérios de QA |
| Em aberto | Tipografia final, escopo e stack dos produtos, variantes definitivas, sistema de motion implementado, ativos finais e aprovação do suplemento |

## 1.3. Ordem de decisão quando princípios entram em conflito

1. Segurança, integridade de conteúdo, permissões e consequências reais.
2. Tarefa do usuário, acessibilidade e controle humano.
3. Compreensão, eficiência e consistência.
4. Coerência estrutural e identidade do Atlas.
5. Preferência estética e surpresa expressiva.

Exemplo: um card inclinado pode ser uma boa imagem de campanha. Em uma biblioteca onde o usuário compara dezenas de recursos, a inclinação prejudica leitura e alinhamento. Usar cards estáveis, reservando o gesto para a ilustração ou para feedback temporário de movimentação. A identidade não foi abandonada: sua modularidade permanece na organização do repertório.

## 1.4. O que significa extensibilidade

A extensão deve preservar contratos, não congelar aparências. Um produto pode aumentar densidade, introduzir um tipo de objeto ou adotar um layout diferente sem reescrever o núcleo. Cada novo padrão deve declarar: problema, condições de uso, anatomia, comportamento, estados, acessibilidade, composição visual, dependências de tokens, exemplos e contraexemplos.

Não confundir extensível com configurável até o infinito. Uma API com vinte opções de decoração por componente vira um gerador de inconsistência. Oferecer poucas variantes semânticas, composição e slots; promover novas variantes ao núcleo apenas quando houver evidência de necessidade transversal.

# 2. Evidências e leitura das sete referências

## 2.1. Corpus e método

As sete imagens foram fornecidas na conversa e são tratadas como evidência de gosto, não como testes de produto. A numeração abaixo segue a ordem do envio. Os títulos MyFolder, Venraft, Technolize, Ofspace e Untitled UI são identificadores visíveis ou descritivos; não se confirma autoria, data, licença, interação real ou origem editorial a partir dos screenshots. Não se inferem fontes exatas, hexadecimais ou medidas a partir das imagens. Para publicação externa, obter atribuição e licença.

Decompor cada referência em: massa, intervalo, cor, superfície, tipografia, hierarquia, densidade, affordance (pistas de ação) e potencial de transformação. Em seguida, selecionar o mecanismo, não os elementos proprietários.

## 2.2. Fichas de análise

### R01 — Prancha de componentes azuis, modais e controles

**Observação.** Fundo claro; modais brancos e azuis; massas cromáticas delimitadas; sombras difusas; controles com estrutura retangular suavizada; diálogo de confirmação, calendário, mapa e seletor de datas. Contraste entre grandes campos calmos e pequenas zonas de ação. Um controle de sessão escuro se diferencia das superfícies claras.

**Mecanismo:** cada componente tem autonomia visual; cor e elevação separam contextos. Hierarquia pode ser invertida em uma superfície de marca, usando ação clara sobre fundo saturado.

**Transferência:** experimentar um painel de início de sessão ou criação com Indigo como campo, enquanto formulários longos permanecem neutros. Usar superfícies invertidas somente quando labels, inputs, erros, foco e controles tiverem contraste comprovado. O componente temporário deve ter limites legíveis.

**Não importar:** sombras azuis intensas em cada elemento; labels minúsculos ou opacidade tão baixa que campos desaparecem; botão branco sobre cor como padrão para qualquer ação.

**Teste:** construir o mesmo formulário em neutro, Indigo invertido e neutro com cabeçalho cromático. Manter conteúdo e espaçamento; comparar compreensão, erro, leitura e reconhecimento sem logotipo.

### R02 — MyFolder, interface móvel escura

**Observação.** Base carvão, cards de pastas ligeiramente mais claros, ícones de contorno, listas recentes, barras de armazenamento e ação de criação azul. Onboarding com pictogramas de arquivo em composição espacial. Escalas e agrupamentos relativamente consistentes.

**Mecanismo:** objetos reconhecíveis tornam um acervo abstrato navegável. A interface escura constrói níveis pela luminosidade das superfícies, não apenas pela sombra. Um estado inicial expressivo pode coexistir com listas utilitárias.

**Transferência:** DeckCard e ResourceRow compartilham identidade do objeto (tipo, título, estado, metadado), mas não precisam compartilhar layout. Usar dark theme com neutros derivados de Deep/Ink e acento contrastante. Criar um estado vazio de repertório com poucas cartas e encaixe visual.

**Não importar:** card para toda informação; card dentro de card para simular organização; métricas sem rótulo; FAB como única forma de realizar uma ação.

**Teste:** comparar grid de cards com lista compacta para localizar um recurso entre 30 itens. Usar dados e nomes longos em português, sem depender do ícone para identificar um recurso.

### R03 — Diálogos Save Change e Delete File ilustrados

**Observação.** Grandes formas arredondadas brancas, ilustração preta/amarela que cruza a moldura, personagens reduzidos, tipografia central e botões contrastantes. A imagem não está isolada em uma caixa independente: participa da composição.

**Mecanismo:** integração entre gesto artístico e estrutura do componente; o encontro de planos cria uma peça reconhecível com poucos recursos.

**Transferência:** fazer uma moldura de estado vazio cuja abertura coincide com o movimento de uma carta; uma dobra pode marcar a passagem entre onboarding e ação. Usar o repertório Atlas, não personagens ou motivos da referência.

**Não importar:** a mesma cor de destaque para salvar e excluir sem semântica clara; ilustração grande em toda confirmação; texto central em conteúdo longo; humor ao lidar com perda de dados.

**Teste:** comparar uma versão ilustrada e outra plana em primeiro uso; usar apenas versão objetiva para exclusão irreversível. Medir se a cena ajuda a entender o próximo passo ou somente atrai atenção.

### R04 — Venraft, ambiente espacial de configuração

**Observação.** Cena tridimensional ocupa o centro; controles de navegação, zoom, ferramentas e colaboração surgem na periferia; botões aparecem próximos de partes do ambiente; faixa inferior apresenta catálogo de objetos.

**Mecanismo:** a interface enquadra o objeto de trabalho. Ferramentas contextuais evitam que o usuário abandone o campo principal para modificar um objeto. Biblioteca e palco são relacionados, mas distintos.

**Transferência:** em canvas de relações, posicionar toolbar estável, inspector contextual e repertório de elementos sem ocupar o palco. Em comparação de resultados, o conteúdo pode receber o mesmo protagonismo sem 3D.

**Não importar:** perspectiva como requisito; dezenas de controles flutuantes que escondem conteúdo; painel de chat sempre aberto; operações só acessíveis por pin ou hover.

**Teste:** tarefa de selecionar, mover e editar um módulo. Comparar inspector fixo e ação contextual; observar oclusão, erros, alcance, teclado e espaço em telas menores.

### R05 — Technolize, workspace de tarefas

**Observação.** Sidebar de tom claro, navegação hierárquica, título e breadcrumbs, abas, linhas de tarefas agrupadas por estado. Limites de regiões discretos e baixo ruído geral.

**Mecanismo:** organização estrutural por hierarquia, alinhamento e agrupamento em vez de ornamento. O espaço de trabalho parece contínuo, não uma coleção de widgets desconexos.

**Transferência:** AppShell com navegação previsível, grupos de seção, título útil e lista funcional; sidebar distinguida por superfície, não por dezenas de contornos. Usar seleção legível com cor, forma e semântica.

**Não importar:** cinzas pálidos para conteúdo necessário; menu excessivamente longo; ações escondidas em ícones pouco conhecidos; bordas e sombras decorativas em cada subseção.

**Teste:** navegar entre projetos e recuperar uma tarefa após retornar. Verificar se título, seção ativa, histórico e breadcrumb permitem retomar o contexto.

### R06 — Ofspace, tarefas em interface móvel

**Observação.** Superfícies brancas grandes, cantos suaves, agrupamento por áreas de trabalho, controle segmentado e tela de edição de tarefa. Avatares, indicadores de progresso e card destacado por leve elevação.

**Mecanismo:** o agrupamento e o ritmo vertical conferem conforto; a elevação pontual sugere que um objeto é independente. Alternância de modos é compacta e próxima do conteúdo.

**Transferência:** listas de atividades com cabeçalhos claros, edição de propriedades em sheet ou tela própria; selecionar uma entidade e alterar seus dados preservando o contexto.

**Não importar:** controles segmentados pequenos com textos truncados; elevação para item aleatório; avatares sem valor informativo; progresso circular para qualquer métrica.

**Teste:** comparar densidade confortável com espaçosa em dispositivo real; medir tempo de edição, necessidade de scroll, legibilidade e precisão dos toques.

### R07 — Untitled UI, dashboard de clientes

**Observação.** Sidebar simples, tabelas, abas, filtros, cards de métricas, seleção múltipla, estados e ações. Proporções controladas, uma cor de ação, densidade de informação alta sem perder alinhamento.

**Mecanismo:** maturidade utilitária. O dashboard não depende de ilustrações para funcionar. Tipografia e tabela estabelecem hierarquia; filtros e métricas possuem função específica.

**Transferência:** adotar a disciplina de DataTable, Toolbar, FilterBar, Status e paginação; fornecer alternativas a cards quando a comparação é tabular. A assinatura do Atlas pode aparecer na relação geométrica, na iconografia e no ritmo, não em uma nova caixa para cada número.

**Não importar:** template administrativo inteiro; gráficos e badges sem necessidade; números fictícios de crescimento para decorar; avatar e logo como preenchimento visual.

**Teste:** tabela de recursos com busca, filtros combinados, ordenação, seleção e ações em lote. Verificar tarefas reais e redução responsiva, depois avaliar personalidade sem logotipo.

## 2.3. Matriz de evidências (qualitativa)

| Mecanismo observado | Referências especialmente úteis | Princípio a testar |
|---|---|---|
| Suavização formal | R01, R02, R03, R06 | Radius por escala e função |
| Separação por superfícies | R01, R02, R05, R06 | Planos neutros com elevação localizada |
| Cor como foco | R01, R02, R03, R07 | Ação dominante e acentos restritos |
| Conteúdo em primeiro plano | R04, R05, R07 | Chrome periférico e estável |
| Objeto digital reconhecível | R02, R04, R06 | Identidade de entidade e manipulação |
| Ilustração integrada | R02, R03 | Expressão seletiva em momentos de descoberta |
| Densidade e hierarquia | R05, R06, R07 | Agrupamento e ritmo antes de containers |

A análise revela preferências de acabamento, mas não comprova que os padrões funcionam bem em todas as tarefas. Algumas imagens contêm contrastes frágeis, controles diminutos e contêineres redundantes. Extraímos o que é aproveitável sem validar esses defeitos como características de gosto.

# 3. Filosofia de interface atemporal

## 3.1. Atemporalidade funcional e estética

Atemporalidade funcional é a permanência de mecanismos que continuam úteis diante da mudança de tecnologia: selecionar, localizar, agrupar, comparar, editar, retornar, explorar e entender consequência. Atemporalidade estética é a capacidade de sustentar boa leitura e identidade sem depender de um acabamento passageiro. Uma não garante a outra.

Botões, tabelas, listas e painéis não são arcaicos por serem antigos. Um layout pode utilizar padrões familiares com tratamento contemporâneo. Uma inovação gráfica que aumenta o esforço de reconhecimento precisa provar vantagem para o usuário. A qualidade não está em parecer diferente a qualquer custo.

| Permanente ou durável como princípio | Variável e sujeito a revisão |
|---|---|
| Hierarquia, legibilidade, agrupamento | Família tipográfica e proporções específicas |
| Foco, seleção, feedback | Forma exata do indicador |
| Ação reversível, consequência explícita | Aparência do histórico |
| Repertório e composição | Cards, lista, árvore ou canvas conforme domínio |
| Separação entre trabalho e chrome | Layout de navegação em cada dispositivo |
| Consistência e acessibilidade | Valores de radius e elevação |

## 3.2. Soft Functionalism: acabamento sem sentimentalismo

Soft não significa bege, pastel, pouco contraste, cápsulas ou estética de brinquedo. Significa que o rigor não precisa assumir uma aparência agressiva: transições de superfície discretas, contornos controlados, ritmo confortável, tipografia precisa e sombras com função espacial. O acabamento é subordinado à estrutura. Pode existir uma tela escura, densa e suave.

## 3.3. Constructive UI: ação como linguagem

A identidade se torna comportamento quando o usuário consegue perceber e manipular entidades, conectar recursos, combinar operações, observar resultados e revisar decisões. O sistema deve mostrar o que é possível, o que está selecionado, o que mudou e o que pode ser desfeito. Essa hipótese se conecta à tradição de manipulação direta, aos objetos construtivos do núcleo Atlas e aos seus pilares de agência e movimento.

## 3.4. Tradução dos cinco pilares

| Pilar Atlas | Em UI | Evidência de qualidade | Anti-exemplo |
|---|---|---|---|
| Inteligência estrutural | Agrupamento, propriedades, relações e estados | Usuário identifica objetos e consequências sem esforço excessivo | Cards idênticos para tudo |
| Calor humano | Ritmo, legibilidade, voz natural e recuperação respeitosa | Uso confortável e mensagens compreensíveis | Mascote sorrindo diante de perda de dados |
| Curiosidade lúdica | Exploração opcional, preview, pictograma com surpresa | Experimentação voluntária sem bloquear tarefa | Gamificação obrigatória de formulário |
| Escolha e agência | Opções reais, permissão, reversibilidade | Usuário pode decidir, cancelar, editar e revisar quando suportado | Automação executada sem consentimento apropriado |
| Movimento e transformação | Feedback causal, continuidade, mudança de estado | Alteração é percebida sem perder contexto | Loading que encena etapas inexistentes |

A expressão visual pode ser discreta e a interação intensamente lúdica. A identidade não exige logotipo, três cores, mascote, cards ou fluxo em todas as telas.

# 4. Princípios estéticos e sua execução

## 4.1. Soft Geometry

Começar pela estrutura retangular ou modular; suavizar os vértices quando isso reduz dureza perceptiva e mantém a identidade funcional. O raio deve variar por escala, papel e relação com os elementos internos. Uma cápsula é uma forma distinta, não um raio padrão. Controles adjacentes precisam compartilhar altura e eixo. Bordas internas de contêiner aninhado não devem parecer arbitrárias: se há uma margem constante, testar raio interno aproximado ao externo menos a margem, sem converter isso em fórmula rígida.

Aplicar formas Atlas em pictogramas e objetos cuja operação se beneficia da semântica: círculo (entidade), tile (módulo), losango (decisão), caminho (relação), moldura (contexto), carta (repertório). Para fechar, pesquisar e editar, conservar convenções reconhecíveis.

## 4.2. Layered Surfaces

Uma interface tem topologia. Separar fundo, palco, área interna, elemento flutuante e diálogo. Usar primeiro proximidade e espaço; depois diferenças de fundo; por último borda ou sombra quando necessárias. Uma borda pode ser necessária para affordance e contraste, não apenas decoração. Elevação comunica relação de camada; não significa que todo botão precisa de sombra.

```text
overlay   diálogo modal, com backdrop e foco
raised    menu, popover, objeto em manipulação
surface   conteúdo principal e painéis funcionais
inset     agrupamento interno, campo ou região recuada
canvas    fundo estável do aplicativo
```

O mapa é conceitual, não uma escala CSS automática. Inset pode ser mais escuro que canvas; raised deve permanecer distinguível no dark mode, mesmo sem sombra visível.

## 4.3. Chromatic Restraint

Definir uma cor dominante de ação, neutros que sustentem leitura e acentos locais. Uma tela pode ter uma zona cromática ampla se houver propósito: onboarding, editor de tema, objeto de marca. O mesmo produto pode usar superfícies neutras durante tarefas de alta concentração. Cor de marca, de categoria, de estado e de interação pertencem a canais separados.

## 4.4. Tactile Minimalism

Sensação de objeto não depende de simular plástico, papel ou vidro. A silhueta, o limite, a posição e o feedback dão manipulabilidade. Uma sombra durante arrasto pode comunicar que o objeto deixou sua posição; um placeholder mantém o lugar de origem. No repouso, o objeto pode voltar à aparência plana. A seleção precisa de sinal independente da elevação.

## 4.5. Illustrative Integration

Usar ilustração com função: explicar uma relação, dar contexto a um primeiro uso, humanizar uma descoberta ou marcar uma transformação. Integrar por moldura, continuidade de linha ou abertura. Preservar o texto HTML, o botão e o foco; a ilustração pode transbordar decorativamente sem cobrir controles. Não utilizar imagem para representar dado crítico que não existe em texto. Uma ilustração de agente nunca prova que o produto possui agente real.

## 4.6. Quiet Interface Chrome

O chrome é a infraestrutura de navegação e ferramentas ao redor do conteúdo. Quanto mais longa e concentrada for a tarefa, menos ele deve disputar atenção. Isso não significa esconder navegação essencial em menus. A ação frequente pode estar visível; ações raras podem viver em menu contextual. Se um painel contextual abre, preservar o palco, não alterar toda a hierarquia. Reduzir elementos temporários antes de reduzir a clareza.

## 4.7. Comfortable Density

A densidade é determinada por frequência de ação, quantidade de itens, leitura, precisão motora e dispositivo. Uma lista administrativa precisa exibir dados suficientes para comparação; uma biblioteca inicial pode beneficiar-se de espaço maior. A densidade não pode reduzir targets abaixo dos requisitos aplicáveis nem cortar conteúdo necessário.

## 4.8. Typographic Quietness

A tipografia define estrutura sem precisar gritar. Títulos descritivos, ritmo de minúsculas, pesos moderados, numerais alinhados, labels próximos de controles. Preferir hierarquia por posição, peso e espaçamento a labels em caixa-alta, linhas coloridas decorativas e microtextos. Um título grande pode ser legítimo em uma introdução, mas um editor não precisa parecer landing page.

## 4.9. Modos de expressão, densidade e tema são independentes

| Modo Atlas | Aplicação em UI | Expressão permitida | Limite |
|---|---|---|---|
| Quiet | Formulário, lista, código, editor, configurações | Contraste preciso, pequenos sinais, ritmo | Não ocultar estados nem confundir neutralidade com ausência de identidade |
| Active | Biblioteca, comparação, onboarding | Pictogramas e campos de cor locais, feedback perceptível | Não transformar cada objeto em um herói |
| Expressive | Introdução, campanha dentro de produto, conclusão relevante | Geometria narrativa, grande contraste, gesto e ilustração | Não interferir em uso contínuo ou ações críticas |

Tema light/dark, densidade compact/comfortable/spacious, modo expressivo e preferência de movimento são eixos separados. É possível ter uma biblioteca Dark + Compact + Active ou um formulário Light + Comfortable + Quiet. Não criar um tema inteiro para cada combinação; resolver tokens por eixos independentes e testar suas interações.

---

# 5. Arquitetura espacial e composição

A unidade de projeto é a tarefa, não a tela. Antes de desenhar o layout, escrever uma frase que identifica o objeto de trabalho, a transformação desejada e o contexto que precisa permanecer disponível. Exemplo: “Encontrar um recurso de pesquisa e adicioná-lo a um deck sem perder a coleção de origem”. A partir disso, distinguir o palco (o que se manipula), o repertório (o que se pode usar), o contexto (onde se está) e os instrumentos (como agir). Nem toda tela precisa dos quatro simultaneamente.

## 5.1. Quatro arquétipos, uma linguagem

| Arquétipo | Tarefa predominante | Estrutura recomendada | Expressão | Referência útil |
|---|---|---|---|---|
| Instrument | Ler, editar, administrar, executar | Lista, formulário, tabela, documento; navegação lateral ou superior | Quiet | R05, R07 |
| Library | Encontrar, selecionar, organizar repertório | Busca, filtros, lista/grid alternáveis, detalhe contextual | Quiet / Active | R02, R07 |
| Workbench | Construir e relacionar objetos | Palco, toolbar, inspector, acervo; opção de lista/árvore | Quiet / Active | R04 |
| Playground | Testar parâmetros, explorar relações, aprender | Controle próximo do efeito, comparação, reset, explicação | Active / Expressive | R03, R04; Bret Victor como referência conceitual |

Esses arquétipos são estratégias de composição, não templates obrigatórios ou categorias de produtos. Um mesmo recurso pode atravessar três deles. A biblioteca encontra um artefato; o instrumento o edita; o workbench o relaciona a outros; o playground explora suas possibilidades. Preservar navegação, identidade do objeto e estado quando mudar de contexto.

## 5.2. Esqueleto de workspace

```text
┌──────────────────────────────────────────────────────────────┐
│ Marca / espaço     Contexto atual       Busca       Conta    │
├──────────────┬───────────────────────────────┬───────────────┤
│ Navegação    │ Título + ações pertinentes    │ Inspector     │
│ persistente  │───────────────────────────────│ contextual    │
│              │                               │               │
│ Espaços      │       PALCO DE TRABALHO        │ Propriedades  │
│ Coleções     │                               │ Relações      │
│ Histórico    │ Conteúdo, objetos, dados       │ Ações          │
│              │                               │               │
│              │ Toolbar local se necessária   │               │
└──────────────┴───────────────────────────────┴───────────────┘
```

A estrutura é modular: a área de navegação pode colapsar; o inspector pode virar sheet; a toolbar pode ficar no topo ou próxima do objeto. Não implantar todas essas regiões em uma página simples. Se nenhuma informação precisa ser comparada com a seleção, o inspector pode ser substituído por uma tela de detalhe. A quantidade de chrome deve responder à frequência de troca de contexto.

### Critérios de composição

- Uma ação primária por grupo de decisão, não necessariamente por tela inteira. Em uma tabela, selecionar e editar são ações diferentes; não competir com o botão de criação no cabeçalho.
- Cabeçalho de página descreve o objeto ou tarefa. Breadcrumb é reservado para hierarquia real, não um segundo título ornamental.
- Usar agrupamento por proximidade antes de cards. Reservar contêiner para objeto independente, agrupamento interativo ou separação funcional.
- Eixos alinhados: rótulos, colunas numéricas, ícones e controles têm referências comuns. Corrigir centragem óptica sem abandonar grid.
- O espaço negativo é localizado: margem entre seções maior que intervalo dentro de grupo. Não impor uma área vazia fixa.
- Elementos flutuantes devem ter âncora, ordem de camadas, comportamento de fechamento, relação de foco e tratamento de oclusão. Um tooltip não substitui um nome acessível.
- Usar títulos à esquerda como default para leitura e comparação; centralização pode funcionar em diálogos breves, empty states e momentos introdutórios.

## 5.3. Escolher o contêiner certo

| Estrutura | Quando escolher | Quando evitar |
|---|---|---|
| Lista | Leitura sequencial, nomes, metadados e ações simples | Comparações de muitas propriedades simultâneas |
| Tabela | Comparação de atributos e ordenação de dados | Conteúdo visual cuja miniatura é o principal sinal de identidade |
| Grid de cards | Objetos independentes com preview, título e ações | Formulário comum, texto contínuo ou painel que precisa de densidade |
| Árvore | Hierarquia navegável real | Relações de muitos para muitos que exigem outra visualização |
| Canvas | Posição, topologia ou relação espacial é significativa | CRUD linear, quando o canvas só acrescenta zoom e pan |
| Documento | Leitura, argumentação, escrita e conteúdo contínuo | Ações em lote ou manipulação espacial complexa |
| Inspector | Edição contextual de uma seleção preservando o palco | Fluxos longos com muitos passos ou espaço insuficiente |
| Diálogo | Decisão pontual que requer atenção e bloqueia o contexto | Tarefas longas, navegação normal ou informações não urgentes |

## 5.4. Ritmo responsivo

O breakpoint é consequência da falha do conteúdo, não de uma largura de dispositivo escolhida arbitrariamente. Como hipótese de protótipo, testar 320, 375, 768, 1024, 1440 e 1920 CSS px; também zoom e tamanhos de texto aumentados. Usar container queries para componentes cujo comportamento depende da largura que recebem. A mesma biblioteca pode ter três colunas em uma página e uma em um inspector, sem duplicar o componente.

Em largura limitada: reduzir colunas, mover informação secundária para detalhe, transformar inspector em sheet ou rota, manter ação relevante ao alcance, preservar seleção ao retornar. Evitar reduzir todo texto proporcionalmente à largura ou ocultar atributos essenciais. Tabelas genuinamente bidimensionais podem exigir scroll horizontal dentro de região identificável; não transformar linhas em cards se isso destruir comparação importante.

---

# 6. Tokens, cor e temas

## 6.1. Contrato de quatro níveis

| Nível | Exemplo | Responsabilidade |
|---|---|---|
| Referência | `ref.color.indigo.500` | Valor bruto de paleta ou derivação aprovada para estudo |
| Semântico | `sys.color.action.primary.bg` | Papel em determinada aparência e contexto |
| Componente | `cmp.button.primary.bg.default` | Alias semântico ou exceção motivada |
| Domínio | `domain.workflow.node.port.valid` | Semântica especializada, sem alterar o núcleo |

Os hexadecimais do Atlas pertencem à camada de referência e não podem ser silenciosamente modificados. Um botão em dark mode pode apontar para uma variação mais clara de Indigo na camada semântica, preservando a cor de marca como valor original. A cor de um erro não é um novo pilar cromático. Nenhum consumidor de aplicação deve depender diretamente do valor bruto para desenhar controles.

Princípios de naming: nomes por finalidade, não por aparência (`text.secondary`, não `gray-600` em uma regra de componente); estado explícito (`hover`, `pressed`, `focus`, `selected`); direção de leitura por propriedades lógicas; versões registradas. Evitar alias cíclico, fallback silencioso de token inexistente e múltiplas fontes de verdade.

## 6.2. Paleta de referência — preservada

| Nome Atlas | HEX | Emprego de referência |
|---|---|---|
| Electric Indigo | #2944C8 | Identidade primária; candidato de ação em tema claro |
| Digital Jade | #00A785 | Conexão, descoberta, evolução; expressão |
| Electric Orange | #FF6500 | Energia, curiosidade, acento expressivo |
| Midnight Ink | #1C2538 | Estrutura, texto, profundidade |
| Warm Cloud | #F7F6F2 | Campo, respiro, temperatura |

Neutros já documentados: Pure #FFFFFF, Mist #FCFBF9, Surface #EFEDE8, Border #DEDCD6, Muted #A5A39E, Slate #626875 e Deep #121927. Não usar Muted como texto funcional padrão sobre Cloud, pois o contraste é insuficiente. Border é útil como separador decorativo, mas não garante contraste de limite essencial de controle. A seção 12 do Atlas contém a base de contraste e precedência.

## 6.3. Proposta de mapeamento semântico light / dark

Todos os valores novos abaixo são **candidatos de implementação**, não uma nova paleta oficial. Foram escolhidos para permitir um protótipo coerente, e devem ser medidos nos pares efetivos, inclusive estados e sobreposições. Tema escuro não é uma inversão automática. Os neutros escuros são ligeiramente frios por derivação de Ink; comparar com uma variante mais neutra antes de fechar a direção.

| Papel | Light | Dark | Observação |
|---|---|---|---|
| `surface.canvas` | #F7F6F2 | #121927 | Fundo estável |
| `surface.base` | #FFFFFF | #1C2538 | Palco de trabalho |
| `surface.inset` | #EFEDE8 | #172031 | Região recuada |
| `surface.raised` | #FFFFFF | #293449 | Menus e elementos elevados |
| `surface.hover` | #F0F2F7 | #303B50 | Feedback local, não único sinal |
| `surface.selected` | #E8ECFC | #313D65 | Seleção com sinal adicional |
| `text.primary` | #1C2538 | #F7F6F2 | Texto principal |
| `text.secondary` | #626875 | #B6BECC | Metadados e descrição |
| `border.subtle` | #DEDCD6 | #3B4659 | Separação não essencial |
| `border.control` | #828997 | #8492AB | Limite essencial quando necessário |
| `action.primary.bg` | #2944C8 | #A5B4FF | Botão principal |
| `action.primary.fg` | #FFFFFF | #121927 | Texto do botão |
| `action.primary.hover` | #2038AC | #B8C4FF | Feedback de ponteiro |
| `action.primary.pressed` | #1D2D8F | #90A4FF | Pressionado |
| `action.link` | #2944C8 | #A5B4FF | Link em superfície; sublinhar quando apropriado |
| `focus.ring` | #2944C8 | #B8C4FF | Validar contra base e componente |
| `state.success.fg` | #006B55 | #7AE1BC | Com texto/ícone |
| `state.success.bg` | #E3F6EE | #173D35 | Estado, não cor de marca |
| `state.warning.fg` | #8A4900 | #FFD39A | Com texto/ícone |
| `state.warning.bg` | #FFF1D8 | #49351F | Estado, não Orange automático |
| `state.danger.fg` | #AA2939 | #FFABB6 | Ações destrutivas/erros |
| `state.danger.bg` | #FDE9EC | #492A37 | Estado, não única pista |
| `state.danger.action.bg` | #A82436 | #FFABB6 | Botão destrutivo; fg Pure/Deep respectivamente |
| `state.info.fg` | #2944C8 | #B8C4FF | Informação útil |
| `state.info.bg` | #E8ECFC | #313D65 | Informação útil |

Cuidado: `text.secondary` em uma superfície diferente da prevista pode falhar. Um token semântico representa um contrato de par (foreground/background) e não uma permissão para aplicar a cor sobre qualquer plano. Para superfícies de marca, criar famílias explícitas `on-indigo`, `on-jade`, `on-orange`, com estados completos; não herdar texto de tema neutro. Links que se diferenciam de texto apenas por cor exigem verificação adicional.

## 6.4. Matriz de contraste — método

Para cada componente, enumerar o foreground, o background efetivo, a função (texto normal, grande, gráfico essencial ou separação decorativa), o limiar aplicável e o resultado. Usar a fórmula WCAG de luminância relativa sRGB; transparência deve ser composta sobre o fundo real antes da medição. Para gradientes, imagem ou backdrop dinâmico, testar a condição menos favorável ou aplicar superfície sólida previsível.

Aprovar somente pares que atinjam o limiar sem arredondar para cima. Texto normal AA: 4,5:1; texto grande: 3:1, respeitada a definição da norma; componentes e gráficos essenciais: 3:1 quando aplicável. Um ícone ornamental pode dispensar contraste funcional; um ícone que executa ação, não. A norma contém exceções específicas, que não devem virar justificativa genérica para baixa legibilidade.

O anexo de contraste ao final registra medições dos pares sólidos candidatos; isso não é certificação de acessibilidade de componentes. Particular atenção ao foco quando seu anel coincide com a cor do botão. Testar anel com offset e, se necessário, uma borda interna/externa contrastante.

## 6.5. Receitas cromáticas por tarefa

| Receita | Base | Acento | Uso |
|---|---|---|---|
| Quiet instrument | Cloud/Pure ou Deep/Ink | Indigo semântico | Trabalho prolongado, leitura, administração |
| Active library | Base neutra | Indigo + cor categórica moderada | Repertórios, previews e exploração |
| Branded inversion | Indigo sólido | Cloud/Pure; apoio controlado | Primeiro uso, painel curto, evento de marca |
| Expressive discovery | Cloud ou Ink | Jade/Orange localizados, com texto Ink quando adequado | Ilustração, introdução, descoberta |
| Monochrome proof | Ink/Cloud | Nenhum | Testar hierarquia, sinais de estado e parentesco |

A distribuição cromática não possui regra 60/30/10 obrigatória. Uma tela em modo Quiet pode usar apenas um acento pequeno, enquanto uma apresentação pode ter grande campo saturado. Não confundir saturação da marca com status do sistema: a mesma categoria precisa de rótulo persistente quando a aparência muda.

## 6.6. Exemplo de estrutura de tokens (JSON)

Trecho compatível com a ideia de grupos, tipos e aliases de design tokens; o pipeline real deve validar o formato adotado, inclusive a representação de cores e unidades. O exemplo não é um arquivo pronto de produção e não pressupõe uma ferramenta específica de transformação.

```json
{
  "ref": {
    "color": {
      "indigo": { "$type": "color", "$value": { "colorSpace": "srgb", "components": [0.160784, 0.266667, 0.784314], "alpha": 1 } },
      "pure": { "$type": "color", "$value": { "colorSpace": "srgb", "components": [1, 1, 1], "alpha": 1 } }
    },
    "radius": {
      "control": { "$type": "dimension", "$value": { "value": 8, "unit": "px" } }
    }
  },
  "sys": {
    "action": {
      "primary": {
        "background": { "$type": "color", "$value": "{ref.color.indigo}" },
        "foreground": { "$type": "color", "$value": "{ref.color.pure}" }
      }
    }
  },
  "cmp": {
    "button": {
      "background": { "$type": "color", "$value": "{sys.action.primary.background}" },
      "radius": { "$type": "dimension", "$value": "{ref.radius.control}" }
    }
  }
}
```

Manter arquivos semânticos light/dark separados ou um mecanismo explícito de resolução de tema. Registrar qual versão da especificação DTCG e qual transformador são adotados antes de declarar interoperabilidade. CSS custom properties são uma saída prática para a web, não a única representação possível dos tokens.

## 6.7. Governança de tokens

Cada token deve ter descrição, tipo, camada, proprietário, contexto, alias, status e data de revisão. Para promover um valor: demonstrar uso, verificar contraste e densidade, comparar pelo menos dois contextos quando a proposta é transversal, registrar migração. Um token novo não deve ser criado apenas porque uma tela tem uma cor ou margem diferente; primeiro avaliar composição e reutilização. Valores temporários de exploração podem viver em sandbox de domínio com prefixo experimental e prazo de revisão.

---

# 7. Geometria, materialidade e densidade

## 7.1. Escala de suavidade

A hipótese recomendada é suavidade controlada. Testar três famílias completas em vez de mudar um raio isolado. Exemplo de conjuntos (CSS px):

| Papel | A — precisa | B — equilibrada | C — suave |
|---|---:|---:|---:|
| Indicador/elemento pequeno | 3 | 4 | 6 |
| Controle | 5 | 8 | 10 |
| Card | 8 | 12 | 16 |
| Painel independente | 10 | 14 | 20 |
| Modal/sheet | 12 | 18 | 24 |
| Circular/cápsula | Forma intencional | Forma intencional | Forma intencional |

O conjunto B é o ponto de partida, não a escolha definitiva. Componentes densos podem ter menos suavização por escala; uma superfície grande pode ter raio maior sem que seus filhos repitam esse valor. Não arredondar a sidebar a cada nível nem introduzir borda de card em todas as linhas. Em tabelas, bordas externas podem receber suavidade, linhas internas permanecem estruturais. Para pills, definir finalidade: status compacto, filtro aplicado, opção segmentada ou ação curta realmente adequada à forma.

## 7.2. Espaço e alinhamento

Base proposta de 4 px: 0, 4, 8, 12, 16, 24, 32, 48, 64. Ajustes ópticos de 2 px são permitidos em composição de ícones e componentes pequenos quando documentados. Não criar espaçamentos semânticos globais para cada ajuste. Definir `space.inline`, `space.control.gap`, `space.group`, `space.section`, `space.page` como aliases. Exemplo: distância label/campo 6–8; campo/campo 16; grupos 24–32; seções 32–48. Medir a relação em vez de exigir uniformidade matemática.

## 7.3. Densidades independentes de tema e expressão

| Métrica (hipótese web) | Compact | Comfortable | Spacious |
|---|---:|---:|---:|
| Altura mínima de controle | 32 | 40 | 48 |
| Linha de lista, min-height | 36 | 48 | 56 |
| Padding de card | 12 | 16 | 24 |
| Espaço entre grupos | 16 | 24 | 32 |
| Texto comum inicial | 14 | 14–16 | 16 |

Valores em CSS px quando tamanho padrão de texto. Altura mínima não é altura fixa: permitir crescimento por conteúdo, zoom e traduções. Compact não pode impedir acesso por toque, teclado ou ampliação. A meta interna inicial para ações táteis frequentes é 44–48 CSS px quando o layout permitir, mais conservadora que o mínimo AA de 24 × 24 CSS px (com exceções da norma). Ícone visível de 16 px pode estar dentro de área acionável maior.

## 7.4. Elevação como semântica espacial

| Nível | Candidato light | Dark | Uso |
|---|---|---|---|
| 0 | Sem sombra | Sem sombra | Superfícies estáveis, listas, tabelas |
| 1 | `0 1px 2px rgba(28,37,56,.08)` | Contraste de plano | Objeto independente se limite não basta |
| 2 | `0 4px 12px rgba(28,37,56,.12)` | Raised + contorno | Popover, menu, arraste |
| 3 | `0 12px 32px rgba(28,37,56,.16)` | Raised + backdrop | Diálogo / overlay |

Sombras são candidatas; evitar depender delas para separar informação essencial. Em dark mode, a mudança de luminosidade é frequentemente mais perceptível. Não usar glow cromático como indicador único de foco. Ordem de camadas e sombra são decisões relacionadas, mas independentes. Definir uma escala de stacking context (base, sticky, popover, modal, toast) com regras de portal e escopo; impedir que um toast cubra uma confirmação crítica.

## 7.5. Estados materiais de um objeto

```text
Repouso      → seleção (contorno + indicação de estado)
Seleção      → arraste (elevação local + placeholder)
Arraste      → destino válido (pista + texto/indicador)
Arraste      → destino inválido (pista + razão quando útil)
Soltar       → nova posição + confirmação recuperável
Cancelar     → posição anterior preservada
```

A percepção de objeto manipulável emerge de estabilidade e mudança significativa. Não animar sombra ou posição de todos os cards ao passar o mouse: quando o card é um link, hover discreto é suficiente. Quando o card contém menu e seleção, separar seus alvos; não aninhar botões dentro de um botão. Para ordenar, oferecer também ações “Mover para cima”, “Mover para baixo” ou destino explícito por menu.

---

# 8. Tipografia, iconografia e ilustração

## 8.1. A voz tipográfica na interface

O DNA editorial propõe familiaridade na superfície, competência na base e profundidade disponível. Em UI, isso se traduz em títulos objetivos, labels próximos ao objeto, linguagem de ação concreta e metadados que não competem com o conteúdo. A tipografia precisa sobreviver sem ilustração. Não usar grandes headlines de marketing em cada tela de trabalho nem fonte monoespaçada como atalho para parecer técnico.

O Atlas já lista Inter, Manrope, Source Sans 3 e IBM Plex Sans como candidatos. A primeira rodada deve comparar essas famílias, mantendo peso, conteúdo, largura e hierarquia tão equivalentes quanto possível. Nenhuma está aprovada aqui. Verificar licença e cobertura de português antes de empacotar arquivos. Em uma aplicação que usa dados, testar numerais tabulares e alinhamento decimal; em código, diferenciar `0/O`, `1/l/I`, pontuação e ligaduras opcionais.

## 8.2. Escala funcional candidata

| Papel | Tamanho inicial / entrelinha | Peso inicial | Uso |
|---|---|---|---|
| Caption / metadado | 12 / 18 | 400–500 | Informação secundária legível |
| Label | 13–14 / 20 | 500 | Campo, ação e identificação |
| Body | 14–16 / 22–24 | 400 | Interface corrente |
| Body reading | 16–18 / 25–29 | 400 | Documento e leitura extensa |
| Section | 16–18 / 24–26 | 600 | Grupos e regiões |
| Page title | 24–28 / 30–36 | 600–700 | Título da tarefa |
| Display local | 32–40 / 38–48 | 600–700 | Introdução/descoberta; uso restrito |
| Code | 13–15 / 20–23 | 400–500 | Código, logs, valores técnicos |

Em implementação web, usar `rem` para tipografia e respeitar preferências do usuário. Não impor altura fixa a texto. Entrelinha de texto corrido por volta de 1,5–1,65 e largura de leitura próxima de 45–75 caracteres são hipóteses ópticas, não exigências para todas as áreas. Label de tabela pode ser compacto, mas legível; metadado essencial não deve ser esmaecido até desaparecer.

## 8.3. Bateria de seleção de fonte

Construir quatro amostras com o mesmo conteúdo: dashboard, formulário, biblioteca e documento. Incluir “Autenticação e autorização”, “Repositórios compartilhados”, “Configuração de execução”, números `1.234,56`, `0,00%`, timestamps, identificadores, acentos `ã ç ê ó` e texto longo. Avaliar: aberturas, largura, x-height percebida, kerning, distinção de caracteres, qualidade em 12–16 px, peso médio, numerais, fallback, renderização em sistemas e relação com a geometria Atlas. Testar também font loading e alterações de layout. A fonte ganha por adequação a essas tarefas, não por beleza de uma palavra isolada.

## 8.4. Iconografia funcional e pictogramas Atlas

A biblioteca deve separar:

1. **Ícones funcionais** (16/20/24 px): pesquisa, voltar, fechar, editar, copiar, excluir, menu e outros controles convencionais. Priorizar reconhecimento e consistência de traço. Não reinventar símbolos familiares para parecer autoral.
2. **Pictogramas operacionais** (32/48/64 px): explorar, selecionar, relacionar, combinar, revisar, interromper, construir e transformar. Derivados de primitivas Atlas com rótulo textual em contextos funcionais.
3. **Ilustrações expressivas** (escalas maiores): composições de cartas, agentes, caminhos, figura-fundo e plasticidade gestual seletiva. Não substituem ícone de ação, texto ou dado.

Construir icon grid inicial 24 px, com área ativa e ajuste óptico, conforme o Atlas. Testar espessuras de traço 1,5–2 px e versões preenchidas apenas quando ajudam diferenciação. Não usar fill como único indicador de seleção. O glifo pode ser pequeno, mas seu alvo é maior. Ícones decorativos ficam ocultos de tecnologias assistivas; botões de ícone precisam de nome acessível. Um tooltip não é esse nome por si só.

## 8.5. Gramática operacional aplicada a objetos

| Primitiva | Possível tradução | Restrição |
|---|---|---|
| Círculo | Entidade, posição, ficha | Não virar sinônimo universal de agente |
| Tile | Recurso, módulo, campo | Distinguir card, input e botão pelo comportamento |
| Losango | Ponto de decisão | Só usar como nó de condição real quando a lógica o suporta |
| Caminho | Relação, rota, fluxo | Diferenciar junção, cruzamento e direção |
| Moldura | Contexto, agrupamento | Não cercar toda região sem motivo |
| Carta | Repertório, opção, artefato | Card convencional pode ser suficiente |
| Centelha | Descoberta, transformação | Não significar IA automaticamente |

A assinatura deve nascer de relações e não da repetição de um símbolo em todas as páginas. Criar uma prancha de pictogramas próprios com o mesmo vocabulário de massa, contorno e vazio. Avaliar sem cores e com rótulos. Se o pictograma for ambíguo, a interface mantém texto explícito e o símbolo pode permanecer expressivo.

## 8.6. Integração ilustrativa

Aplicar em primeiro uso, biblioteca vazia, introdução de recurso, descoberta e apresentação. Evitar em confirmação destrutiva, falha séria, permissão negada, formulário repetitivo e região de alta densidade. A cena deve responder: qual acontecimento visual? qual objeto? qual gesto? qual relação com o próximo passo? Uma peça pode cruzar uma moldura visual, mas não a região de foco e clique. Definir slot de ilustração com tamanho responsivo, proporção e tratamento decorativo ou informativo, não uma posição absoluta rígida. Em reduced motion, preservar a cena sem animação.

### Receita de empty state Atlas

```text
Cena pequena: carta incompleta + módulo que pode encaixar
Título: “Crie seu primeiro deck”
Descrição: “Reúna os recursos de um projeto em um só lugar.”
Ação: “Criar deck”
Ação secundária opcional: “Importar recursos”, se disponível
```

Se a biblioteca não está vazia mas os filtros não encontram itens, a cena muda ou desaparece. A ação passa a ser “Limpar filtros”. Se houve falha de rede, informar falha e oferecer tentativa real; não fingir que não há dados.

---

# 9. Padrões de interação duráveis

A biblioteca de patterns não deve se confundir com uma biblioteca de componentes. Um botão é um componente; uma seleção reversível de múltiplos objetos com feedback e ações em lote é um padrão. Um padrão resolve um problema recorrente de interação, possui contexto de uso e critérios de sucesso. A tabela abaixo funciona como índice inicial; as famílias mais importantes recebem contratos detalhados.

| ID | Pattern | Problema | Expressão Atlas | Prioridade de investigação |
|---|---|---|---|---|
| P01 | Center Stage | Chrome compete com o trabalho | Campo, moldura | Núcleo |
| P02 | Object-Centered UI | Comandos abstratos dificultam ação | Entidade, carta, propriedades | Núcleo |
| P03 | Spatial Workspace | Relações importam para o trabalho | Tabuleiro, caminhos, conexões | Condicional ao domínio |
| P04 | Progressive Disclosure | Complexidade prematura | Profundidade disponível | Núcleo |
| P05 | Overview + Detail | Perder contexto ao investigar | Atlas, escala, repertório | Núcleo |
| P06 | Direct Manipulation | Ações indiretas aumentam esforço | Mover, encaixar, selecionar | Núcleo quando aplicável |
| P07 | Safe Exploration | Medo de errar impede experimentação | Escolha, revisão, retorno | Núcleo |
| P08 | Explorable Interface | Explicação passiva não revela relação | Jogo, transformação | Condicional |
| P09 | Contextual Inspector | Editar propriedades sem perder palco | Objeto e capacidade | Condicional |
| P10 | Composable Blocks | Construir com recursos reutilizáveis | Recombinação, encaixe | Diferencial candidato |
| P11 | Command Palette | Navegação lenta para especialistas | Atalho, repertório de ações | Evolutivo |
| P12 | Faceted Navigation | Encontrar em acervos grandes | Atlas de possibilidades | Núcleo para acervos |
| P13 | Small Multiples / Comparison | Comparar alternativas inconsistentes | Escolha e consequências | Diferencial candidato |
| P14 | Inline Editing | Interrupção para alterações simples | Operação localizada | Evolutivo |
| P15 | Live Preview | Consequência de mudança invisível | Transformação | Condicional |
| P16 | History Timeline | Recuperação de estados e compreensão | Movimento e retorno | Conforme capacidade real |
| P17 | Semantic Zoom | Informação inadequada à escala | Cartografia | Condicional |
| P18 | Contextual Toolbar | Excesso de comandos fora de contexto | Instrumento periférico | Condicional |
| P19 | Status and Recovery | Falta de visibilidade de operação | Estado, limite e continuidade | Núcleo |
| P20 | Multi-select / Batch Actions | Ação repetitiva sobre coleção | Repertório, seleção | Conforme necessidade |

## 9.1. P01–P05: organizar o campo

**Center Stage.** Definir uma área dominante para o objeto de trabalho. Navegação global é estável, ações locais pertencem ao palco, e ferramentas temporárias não podem impedir a leitura do objeto. Em editor, permitir foco sem destruir o estado dos painéis; ao sair do foco, restaurar a disposição anterior. Em dashboard, o palco pode ser uma tabela, não uma grande ilustração. Avaliar quanto espaço útil resta no menor viewport de uso previsto.

**Object-Centered UI.** Modelar entidades antes de desenhar cartões: identidade estável, tipo, nome, atributos, relações, permissões, ações possíveis e estado. Uma mesma entidade aparece em linha, card, preview ou nó, com semântica e comportamento compartilhados. Seleção não é abertura, abertura não é edição, edição não é execução. O rótulo da ação deve revelar a diferença. Se houver menu contextual, não depender dele como única entrada para ação essencial. Evitar objetos “bonitos” que não possuem identidade no modelo de dados.

**Spatial Workspace.** Canvas só se justifica se posição, proximidade, topologia ou composição espacial forem relevantes. Incluir mapa/zoom quando necessário, enquadrar seleção, distinguir modos pan/seleção/conexão e preservar a localização após edição. Conectores representam relações reais, com direção e compatibilidade definidas. Fornecer navegação estrutural por árvore ou lista e comandos explícitos de conexão/reordenação; arrastar não pode ser a única alternativa quando não é essencial. Medir custo de localizar e retomar um objeto em comparação com representação linear.

**Progressive Disclosure.** Mostrar o mínimo suficiente para agir corretamente; detalhes adicionais ficam acessíveis sob demanda. Não esconder consequências, custo, permissão, campos obrigatórios ou a informação que explica o que será executado. Mostrar que existe configuração adicional com label claro. Preservar escolhas quando a seção é recolhida; se um filtro escondido afeta resultado, indicar sua presença. Evitar surpresa tardia. Em formulários longos, dividir por finalidade, não criar acordeões arbitrários para reduzir altura.

**Overview + Detail.** A visão geral oferece posição e contexto; a seleção revela detalhe sem desorientar. Em uma biblioteca, usar master/detail com identidade sincronizada por ID e rota quando compartilhamento for útil. Em gráfico, panorama e zoom preservam escala e localização; em workflow, árvore de etapas e inspector mostram propriedades da seleção. No mobile, navegar ao detalhe e restaurar scroll, busca e seleção no retorno. Se o objeto deixa de existir ou acesso muda, explicar a transição e oferecer recuperação.

## 9.2. P06–P08: ação, segurança e descoberta

**Direct Manipulation.** Sempre que a operação puder ser compreendida no próprio objeto, favorecer seleção, edição inline, reordenação ou encaixe com feedback imediato. A atualização visual pode ser otimista apenas quando a ação é reversível e o rollback é seguro; caso contrário, mostrar pendência. Em falha, não manter resultado fictício. Uma representação alternativa por teclado e controles explícitos deve exercer a mesma capacidade. A interface parece um instrumento porque o usuário percebe ação e consequência, não porque cada card tem sombra.

**Safe Exploration.** Desfazer, refazer, cancelar, duplicar, preview, versões e comparação são capacidades distintas. Só oferecer as que existem. Separar rascunho local, versão persistida e efeito externo. Uma operação reversível pode ter ação “Desfazer” após confirmação; uma exclusão irreversível, transferência ou publicação exige tratamento de risco apropriado. Um histórico não implica que tudo seja restaurável. O botão “Restaurar” deve explicar o que será substituído ou criado como nova versão, e preservar permissões.

**Explorable Interface.** O controle deve ficar próximo da representação de seu efeito; usar parâmetros rotulados, limites claros, valor padrão útil, reset e explicação. Mostrar dados e resultados calculados honestamente, distinguindo simulação de execução real. Se o modelo é simplificado, declarar a simplificação. Evitar recompensas arbitrárias, animações de vitória e gamificação que não contribuem. Para conteúdo educacional, o leitor deve conseguir formular uma hipótese, alterar uma variável e observar um efeito; oferecer alternativa textual quando a representação visual não é acessível.

## 9.3. P09–P13: repertório e construção

**Contextual Inspector.** Abrir para a seleção atual, agrupar propriedades por função, destacar campos editáveis, apresentar operações indisponíveis com explicação quando pertinente. Em seleção múltipla, distinguir valores mistos e ações realmente compatíveis. Definir auto-save, salvar/cancelar ou commit por campo de forma consistente. Em viewport estreito, virar sheet/rota com retorno ao mesmo objeto. Não usar inspector para despejar tudo que o backend expõe.

**Composable Blocks.** Cada bloco possui tipo, entradas, saídas, limites, dependências, propriedades editáveis e identidade. Um recurso pode existir sem estar conectado. Validar compatibilidade antes de criar relação; exibir razão de incompatibilidade e alternativa quando possível. Oferecer inserção por busca/ação explícita além de drag. No caso de uma sequência, permitir reordenar sem inventar conexões semânticas. Não introduzir nós se o problema pode ser resolvido por lista. Um componente visual não se torna bloco de domínio só por ser arrastável.

**Command Palette.** Acesso rápido a ações e objetos para quem conhece o sistema. Comandos devem estar indexados por rótulo, aliases úteis e escopo, respeitando permissões e contexto. A tecla de atalho deve ser documentada, não conflitar com entradas comuns e possuir alternativa visível. Usar implementação acessível de combobox/lista de opções ou diálogo conforme comportamento. Buscar não deve disparar ações destrutivas automaticamente. Distinguir navegar, executar e criar no resultado; ações críticas abrem fluxo de confirmação apropriado. O padrão é aceleração, não substituição da navegação básica.

**Faceted Navigation.** Busca textual e filtros semânticos independentes. Definir combinação AND/OR de facetas, contar resultados reais quando disponível, mostrar filtros aplicados, permitir remoção individual e limpar conjunto. Diferenciar zero resultados de biblioteca vazia, falta de acesso e falha de consulta. Preservar parâmetros na navegação e compartilhar por URL quando seguro. Evitar chips para dezenas de filtros ocultos; painel pode ser mais adequado.

**Small Multiples / Comparison.** Usar escala, ordem e atributos comuns quando a comparação é quantitativa; em resultados qualitativos, alinhar critérios e textos, indicar diferenças de versão e origem. Uma alternativa não deve parecer recomendada só por ocupar a primeira posição ou por ter cor mais vibrante, salvo critério declarado. Permitir ver original, diferenças, custo e consequência quando relevantes. Se houver escolha, mostrar seleção e ação posterior. Se o produto não permite ramificações ou versões, não desenhá-las como funcionalidade existente.

## 9.4. P14–P20: precisão e continuidade

| Pattern | Regra de execução | Teste decisivo |
|---|---|---|
| Inline editing | Ação explícita ou affordance reconhecível; campo mantém contexto; Enter/blur/Salvar conforme contrato; Escape cancela se seguro | Alterar nome longo, erro de validação e retorno ao foco |
| Live preview | Separar edição de publicação; renderização rápida ou estado de cálculo; preview não é confirmação de efeito externo | Alterar valor, observar resultado, cancelar e verificar estado anterior |
| History timeline | Tempo, autor/origem, tipo de evento e versão reais; ordenação clara; restauração somente se suportada | Identificar uma alteração e recuperar/duplicar sem ambiguidade |
| Semantic zoom | Níveis de detalhe definidos por tarefa; preservar correspondência entre entidade reduzida e expandida | Aproximar e afastar mantendo posição e seleção |
| Contextual toolbar | Ações dependem da seleção; posição previsível; não encobrir o alvo; também acessíveis pelo teclado | Selecionar objetos diferentes, usar ação e voltar ao foco |
| Status and recovery | Explicar pendência, falha, sucesso e alternativa; progresso determinado só quando mensurável | Simular rede lenta, falha, retry e cancelamento |
| Multi-select / batch actions | Indicar quantidade e escopo; distinguir página visível e todos os resultados; listar efeitos e resultados parciais | Selecionar com filtros, mudar página e executar lote com falha parcial |

## 9.5. Template para documentar qualquer novo pattern

```yaml
id: PXX
name: nome estável
status: experimental
problem: dificuldade observável na tarefa
context: condições em que a solução se aplica
non_goals: situações em que outra solução é preferível
atlas_mechanisms: [operational-geometry, agency]
composition: regiões e hierarquia
anatomy: componentes e slots
behavior: regras de seleção, navegação, commit e recuperação
states: [default, selected, pending, error]
accessibility: semântica, teclado, foco, ponteiro, alternativa
responsive: comportamento por espaço disponível
privacy_and_permissions: limites e informações sensíveis
examples: exemplos e contraexemplos
validation: tarefas, critérios e evidências
owner: responsável pela manutenção
```

O template obriga uma hipótese estética a demonstrar utilidade e permite expandir a biblioteca sem acumular screenshots como se fossem especificação.

---

# 10. Biblioteca de componentes

## 10.1. Famílias e fronteiras

- **Primitivas:** Box, Stack, Inline, Grid, Text, Heading, Icon, VisuallyHidden, Divider. Responsabilidade: layout, semântica e tokens; não regras de negócio.
- **Functional:** Button, IconButton, Link, Field, TextInput, Textarea, Select, Combobox, Checkbox, RadioGroup, Switch, Tabs, Menu, Dialog, Tooltip, Popover, Table, Status, Alert, Progress, Skeleton. Responsabilidade: comportamento reconhecível, acessibilidade e estados.
- **Constructive:** ResourceCard, ResourceRow, ObjectIcon, SelectionToolbar, Inspector, Board, Node, Connector, ReorderList, ComparisonPanel. Responsabilidade: objetos e operações; reaproveitar primitives e functional.
- **Expressive:** AtlasPictogram, IllustrationSlot, EmptyState, OnboardingPanel, DiscoveryMoment. Responsabilidade: contexto e personalidade; sem lógica de autorização ou execução.
- **Patterns:** composições completas de tarefa (Library, Editor, Workflow, SearchResults, BatchReview). Consomem componentes e recebem dados/adapters do domínio.

Não construir tudo antecipadamente. Começar pela menor família que permita uma fatia vertical real. Um Button com 30 variantes decorativas é pior que três variantes semânticas bem testadas. Um componente complexo pode nascer localmente e ser promovido após usos distintos.

## 10.2. Catálogo de especificações mínimas

| Componente | Anatomia / variantes iniciais | Contrato de estado e uso |
|---|---|---|
| Button | Label, ícone inicial/final opcional; primary, secondary, ghost; intent default/danger | Ativa ação, não navega; pending protege de duplicidade conforme backend; foco visível; nome não muda arbitrariamente |
| IconButton | Glifo + área clicável + nome acessível | Toggle com estado explícito quando aplicável; não depender de tooltip ou hover |
| Link | Texto descritivo, opcional ícone externo | Navega; preservar semântica, histórico e convenção de link; não estilizar todo link como botão |
| Field | Label, input, ajuda, mensagem de erro, indicador requerido | Associação programática; erro não só cor; ajuda e erro próximos; placeholder não substitui label |
| TextInput / Textarea | Limite identificável; prefix/suffix quando útil | Disabled, readonly e invalid distintos; preservar texto em falha; permitir seleção/cópia quando apropriado |
| Select | Label, valor, opções | Nativo quando suficiente; customizado só por necessidade; comportamento previsível |
| Combobox | Campo, opções filtradas, valor, estado de consulta | Nome, foco, seleção e anúncio conforme APG; lidar com zero resultados, rede e texto não válido |
| Checkbox | Caixa, label, opcional descrição | Seleção independente; estado misto para agregação; alvo inclui label |
| RadioGroup | Grupo rotulado, opções exclusivas | Valor único; navegação esperada; não usar para múltiplas seleções |
| Switch | Controle + label persistente | Alteração binária, tipicamente imediata; distinguir de checkbox em formulário com commit |
| Tabs | Tablist, tabs e painéis | Abas para conteúdo relacionado; teclado adequado; rota/link se for navegação entre páginas |
| SegmentedControl | Grupo curto de modos/opções | Usar semântica de tabs/radio/button conforme finalidade real; não representar todas as coisas pelo mesmo role |
| Menu | Gatilho + itens de ação | Comandos, não conteúdo arbitrário; foco e Escape; ações perigosas separadas quando necessário |
| Popover | Âncora + conteúdo temporário | Define modalidade, fechamento e foco conforme conteúdo; não é automaticamente menu ou diálogo modal |
| Tooltip | Texto suplementar breve | Aparece por foco/hover, pode ser dispensado e não encobre conteúdo; não contém ação interativa |
| Dialog | Título, descrição quando útil, corpo, ações, fechar quando seguro | Foco inicial, confinamento modal, retorno ao gatilho ou destino lógico; backdrop e scroll controlados |
| Table | Cabeçalhos, linhas, células, ordenação opcional | HTML table para dados; grid ARIA só com interação composta e teclado implementado; legenda/escopo apropriados |
| Status | Ícone/forma opcional + label | Estado textual e contraste; não se parece com botão se não interativo |
| Alert / Banner | Mensagem, severidade, ação opcional | Notificação contextual; anúncio conforme urgência; persistência para informação importante |
| Toast | Confirmação breve e ação recuperável opcional | Não é único canal para erro crítico ou informação que precisa ser lida depois |
| Progress | Label, valor ou indeterminado, informação de etapa real | Não fabricar percentuais; anúncio com parcimônia; distinguir concluído de persistido |
| Skeleton | Estrutura de carregamento | Não simular dados; reduzir movimento; tratar falha e evitar layout shift |
| EmptyState | Título, explicação, ação real, ilustração opcional | Primeiro uso, no-results, sem acesso e erro são situações distintas |
| ResourceCard | Identidade, título, preview/pictograma, metadado, ação | Não aninhar alvos interativos; seleção/abertura distintas; preservar identidade em outras vistas |
| ResourceRow | Mesma identidade do card, linha compacta | Colunas/labels legíveis; ações explícitas; não duplicar regras do card |
| Inspector | Cabeçalho do objeto, propriedades, ações | Sincronização com seleção; tratamento de alterações pendentes; versão responsiva |
| Node / Connector | Tipo, título, estado, portas, relação e direção | Compatibilidade e semântica reais; ação alternativa ao arraste; erros locais |

As especificações de teclado e semântica detalhadas devem ser conferidas no WAI-ARIA Authoring Practices Guide (APG). Preferir HTML nativo quando ele resolve o comportamento. Um conjunto de roles não torna um componente acessível sem implementação e teste de interações.

## 10.3. Exemplo aprofundado — Button

| Eixo | Valores de estudo | Regra |
|---|---|---|
| Hierarquia | primary, secondary, ghost | Determinada pela ação, não pela preferência cromática |
| Intenção | default, danger | Danger para efeito destrutivo; não confundir com Orange |
| Densidade | compact, comfortable, spacious | Vem do contexto de densidade; override motivado |
| Estado | default, hover, pressed, focus-visible, disabled, pending | Estados ortogonais, com precedência definida |
| Conteúdo | label, leadingIcon, trailingIcon | Texto obrigatório salvo IconButton com nome acessível |

`pending` não é confirmação de sucesso. Um spinner pode substituir ícone, mantendo label/altura e nome. Para tarefas longas, indicar onde acompanhar e se cancelar é possível. Para `disabled`, avaliar se o usuário precisa conhecer a condição para habilitar. Um botão HTML `disabled` não recebe foco; se é necessário tornar ação indisponível descobrível, considerar `aria-disabled` com bloqueio efetivo da ação e explicação, conforme contexto. Não usar `aria-disabled` como enfeite.

## 10.4. Exemplo aprofundado — ResourceCard

```text
┌──────────────────────────────────┐
│ [preview/pictograma opcional]     │
│ Pesquisa de interfaces       [⋯] │
│ 12 recursos · 2 alterações       │
│ [Selecionar]                     │
└──────────────────────────────────┘
```

O card representa uma entidade real, com ID, tipo, título, metadados e ações. Se o título abre o detalhe, pode ser um link; seleção pode ser checkbox; menu é botão separado. O preview não é outra ação se apenas ilustra a entidade. A lista equivalente deve consumir o mesmo objeto de apresentação. Se a seleção for exclusiva, usar grupo e semântica correspondente em vez de checkbox. Se não existir seleção, retirar o controle; não construir estados inúteis por simetria.

**Estados:** repouso; hover discreto; foco em cada alvo; selecionado com indicação textual/semântica e contorno; indisponível com razão quando útil; loading; erro de preview sem impedir acesso ao título; conteúdo longo; operação pendente. Testar título com 80 caracteres, ausência de imagem, metadado incompleto, usuário sem permissão e falha de ação.

**Decisão de identidade:** cards são lugares privilegiados para pictogramas Atlas porque representam repertório. Ainda assim, um card sem pictograma continua sendo um objeto funcional; uma tabela de centenas de objetos não precisa de uma ilustração em cada linha.

## 10.5. Exemplo aprofundado — Dialog e confirmação destrutiva

Anatomia: título específico, mensagem com objeto e consequência, ação primária contextual, ação de cancelar/voltar quando apropriado. Usar contraste de perigo sem depender de cor. Em operação de risco, foco inicial pode favorecer ação menos destrutiva ou texto informativo, conforme APG e contexto. Definir comportamento de Escape e clique no backdrop sem descartar dados silenciosamente. Após fechar, retornar foco a local lógico; se o gatilho foi excluído, próxima entidade ou título de região. Evitar modal dentro de modal; se a tarefa exige sequência longa, considerar uma rota dedicada.

Exemplo de copy: “Excluir ‘Pesquisa de interfaces’?”; “O deck será removido. Os recursos da biblioteca permanecerão disponíveis.” Essa frase só pode ser usada se o backend realmente preservar os recursos. A confirmação deve representar a consequência real, não texto genérico. Quando a exclusão é recuperável, considerar desfazer em vez de confirmação repetitiva; quando irreversível, apresentar escopo e consequência antes de executar.

## 10.6. Definition of Done de um componente

Um componente só é candidato ao núcleo quando possui: finalidade; anatomia; API semântica; variantes necessárias; estados incluindo falha; tokens e aliases; exemplos de uso correto/incorreto; comportamento por teclado e ponteiro; nome e relações acessíveis; layouts estreitos e conteúdo real; testes visuais e funcionais; documentação de dependências e limitações. Uma captura estática bonita não satisfaz esses critérios. Manter exemplos com dados fictícios claramente identificados, evitando que demos sejam confundidas com funcionalidades liberadas.

---

# 11. Padrões compostos e superfícies de produto

## 11.1. Biblioteca de repertórios

A biblioteca é o primeiro candidato de diferenciação: o significado de Deck como repertório e Jam como recombinação torna o acervo uma parte importante da experiência. A especificação não pressupõe funcionalidades atualmente implementadas.

**Arquitetura:** título de coleção, ação de criação/importação se disponível, busca, facetas, ordenação, vista lista/grid quando a troca tem valor, região de resultados e detalhe contextual. A busca deve ter nome acessível. O título da coleção descreve o escopo. A contagem corresponde aos filtros e permissões efetivos. A navegação pode ter favoritos ou recentes se esses estados existirem.

**Fluxo de referência:** abrir coleção → pesquisar por “interface” → filtrar tipo → abrir detalhe → adicionar ao deck → confirmar destino e estado. A interface preserva busca e filtros quando se volta ao acervo. Um recurso adicionado não desaparece da biblioteca salvo regra explícita. Se o vínculo já existe, informar em vez de duplicar silenciosamente.

| Região | Quiet | Active |
|---|---|---|
| Cabeçalho | Título, contexto, ação | Pequena assinatura de repertório quando adequada |
| Resultados | Lista / tabela, ícone funcional | Grid com previews/pictogramas de capacidade |
| Seleção | Checkbox e toolbar contextual | Mesma seleção com destaque geométrico controlado |
| Vazio | Mensagem e ação | Cena Atlas de composição quando é primeiro uso |

**Validação:** localizar um item entre 30–100, reconhecer tipo sem depender de cor, alternar vistas e retomar seleção, remover filtro, lidar com recurso sem preview e permissões insuficientes. Medir tempo, erros e confiança percebida; comparar com uma lista convencional, não apenas entre duas grades visualmente atraentes.

## 11.2. Workbench de composição

**Arquitetura:** palco, painel de repertório, seleção, inspector e ações de transformação. Cada objeto tem identidade e propriedades; relação só é desenhada se for real. Se o domínio utiliza sequência linear, uma lista reordenável pode substituir canvas. Se utiliza grafo, definir o que são nó, porta, aresta, direção, dependência e ciclo. Não representar o fluxo interno de um modelo como se fosse conhecido.

```text
REPERTÓRIO          PALCO                          INSPECTOR
[A] pesquisar      [Input] ── [Explorar] ── [R]   Tipo: Explorar
[B] comparar                     │                 Entrada: ...
[C] revisar                      └─ [Comparar]      Saída: ...
Inserir recurso    Seleção / zoom / undo            Validar / salvar
```

**Operações:** inserir, selecionar, mover, conectar, configurar, duplicar, excluir, desfazer, validar. Cada operação tem um método principal e uma alternativa acessível; conexão exige checagem de compatibilidade, direção e restrições. A interface de execução, se existir, distingue configuração do workflow de instância de execução. A posição visual de um nó não deve alterar semântica silenciosamente.

**Validação:** criar uma pequena composição, corrigir uma conexão inválida, alterar propriedade sem perder contexto e recuperar uma alteração. Simular conflito de edição e permissão. Comparar canvas e lista para usuários iniciantes e experientes. Reprovar canvas se não houver ganho claro de compreensão da relação.

## 11.3. Composer, geração e revisão

A interação com IA deve separar intenção, contexto, autorização, execução, resultado e decisão humana. Não teatralizar raciocínio interno, progresso ou agentes que não existem.

```text
Intenção ── Contexto ── Configurações necessárias
   │
   ├── Revisar escopo / custo / permissão quando relevantes
   └── Enviar → Pendente → Resultado parcial ou final
                                 │
                                 ├── Inspecionar fontes / limites
                                 ├── Editar ou comparar (se suportado)
                                 └── Aceitar / aplicar / descartar
```

O composer usa campo familiar e anexos com status real. Configurações avançadas são reveladas sem ocultar consequências. Se a operação produz texto, o resultado deve ser legível e copiável; se produz efeito externo, é necessário deixar claro quando esse efeito acontece e que autorização se exige. “Gerar alternativa” não deve sobrescrever o original sem confirmação. “Cancelar” só pode prometer interrupção se o sistema realmente puder fazê-la; caso contrário, explicar o que o usuário consegue interromper (por exemplo, acompanhamento local) e o que ainda pode concluir.

**Comparação:** preservar origem, prompt/configuração quando útil, versionamento e critérios de avaliação. Exibir diferenças no mesmo eixo; não destacar automaticamente opção da IA como melhor. Se há recomendações, apresentar razões e incerteza. Se o sistema não possui fontes ou histórico, não preencher o espaço com simulação.

## 11.4. Instrumento de administração e configuração

Tarefas administrativas beneficiam-se de layout convencional: cabeçalho conciso, navegação estável, seções por assunto, tabela para comparação, ações de edição claramente nomeadas. A marca reside na precisão, no ritmo, na paleta e no tratamento dos detalhes, não em grandes ilustrações. Alterar permissões, credenciais ou dados deve usar feedback explícito e recuperação proporcional ao risco. Em formulário longo, oferecer resumo de erros com links/foco aos campos quando apropriado; preservar valores não sensíveis quando a submissão falha. Dados secretos não devem reaparecer em logs, exemplos ou screenshots.

## 11.5. Onboarding e estados iniciais

Tratar onboarding como acesso à primeira ação significativa, não como apresentação obrigatória de todas as possibilidades. Uma pequena ilustração integrada pode contextualizar o objetivo; manter título direto, ação real e saída quando possível. Passos numerados só se há etapas reais e definição de progresso. Retomar primeiro uso onde faz sentido. Não inventar conteúdo inicial do usuário; dados de demonstração identificados e removíveis.

**Taxonomia de vazio:** primeira utilização (“Crie seu primeiro deck”); filtro sem resultados (“Nenhum recurso corresponde a esses filtros”); exclusão (“Não há itens nesta coleção”); sem permissão (“Você não tem acesso a este conteúdo”, quando seguro revelar); falha (“Não foi possível carregar os recursos”); offline (“Sem conexão”, quando detectado). Cada estado possui uma recuperação diferente. Não usar o mesmo mascote e o mesmo texto para todos.

## 11.6. Adaptação entre domínios

A seção 16 do Atlas prevê Deck UI como implementação transversal e adaptação ao domínio. Esta matriz é proposta, não definição de roadmap ou existência de módulos:

| Domínio de estudo | Prioridade funcional | Expressão preferencial | O que não transportar |
|---|---|---|---|
| Learning | Exploração, leitura, prática e feedback | Active em experimentos; Quiet em leitura | Badges, rankings e progresso fictício |
| Content | Escrita, curadoria, revisão e comparação | Quiet no editor; Active em repertório | Hero visual que rouba espaço de escrita |
| Agent | Configuração, execução, estados e controle | Quiet/Active com relações verificáveis | Mascote como prova de autonomia ou consciência |
| Roguelike / jogos | Regras, posição e escolhas significativas | Active/Expressive conforme tarefa | Aparência de cassino, gamificação de controles utilitários |

Esses nomes são rótulos de investigação coerentes com o manual, não novos produtos. Cada adaptador define objetos e tarefas reais, mantendo o núcleo funcional compartilhado. Se o domínio exige uma visualização nova, primeiro desenvolver localmente e documentar seu contrato.

---

# 12. Estados, agência e operações assíncronas

## 12.1. Separar estado visual, de domínio e de transporte

Um card pode estar selecionado, representar um artefato arquivado e estar sincronizando com o servidor ao mesmo tempo. Não comprimir tudo num único enum `status`. Separar seleção local (UI), situação do objeto (domínio), estado de operação (request/job) e autorização (capability). A renderização deriva desses eixos; evitar combinação impossível ou ambígua. Fonte de verdade de execução e autorização pertence ao serviço, não ao token visual.

```ts
// Contrato ilustrativo, não API aprovada.
type RequestPhase = 'idle' | 'pending' | 'succeeded' | 'failed' | 'cancelled';
type EntityState = 'draft' | 'active' | 'archived';
type ResourceView = {
  id: string;
  title: string;
  kind: string;
  entityState: EntityState;
  selected: boolean;
  capabilities: { edit: boolean; remove: boolean; connect: boolean };
  operation: { phase: RequestPhase; requestId?: string; message?: string };
};
```

Campos acima são exemplos. O cancelamento pode significar solicitação de cancelamento ou cancelado confirmado, conforme backend; quando necessário, modelar `cancelling` separadamente. A UI não deve converter `pending` em sucesso após timeout arbitrário.

## 12.2. Matriz de feedback

| Situação | Feedback | Recuperação / limite |
|---|---|---|
| Ação local reversível | Mudança imediata + estado | Undo ou retorno quando implementado |
| Requisição breve | Estado pending sem deslocar layout | Erro contextual e retry seguro |
| Operação longa | Job identificado, mensagem honesta | Acompanhar; cancelar apenas se suportado |
| Progresso desconhecido | Indicador indeterminado e texto | Não inventar 0–100% |
| Resultado parcial | Indicar incompletude, itens disponíveis | Não apresentar parcial como final |
| Falha recuperável | Motivo compreensível e ação | Retry, editar parâmetros ou voltar |
| Falha de autorização | Ação indisponível e razão segura | Solicitar acesso se funcionalidade existe |
| Conflito | Identificar versão e opções | Revisar, mesclar ou recarregar conforme capacidade |
| Offline | Estado da conectividade quando detectável | Preservar rascunho quando possível; explicar sincronização |
| Exclusão irreversível | Confirmar consequência antes | Não prometer undo |

## 12.3. Integridade e segurança na experiência

A interface não é fronteira de segurança. Servidor valida autorização, escopo e integridade; `disabled` não impede execução maliciosa. Em ações não idempotentes, impedir submissão duplicada e definir idempotência/reconciliação conforme serviço. Se requisição falha por timeout, o efeito pode ter ocorrido: a mensagem precisa refletir incerteza quando real. Não repetir automaticamente uma operação potencialmente destrutiva sem mecanismo seguro. Para upload, indicar arquivo aceito, validação, falha e remoção; nunca simular que um arquivo foi processado antes de confirmação.

**Anúncios acessíveis:** mensagens de status assíncronas podem ser anunciadas sem mover foco arbitrariamente; usar regiões de status ou alerta conforme urgência, sem emitir cada token de uma resposta de IA para leitores de tela. Para erros críticos de formulário, fornecer resumo e associação aos campos. Erro não deve ser tratado como oportunidade de humor quando há perda ou risco.

---

# 13. Motion e continuidade

O movimento expressa causa e consequência, não atividade permanente. Motion pode revelar uma relação entre estados, indicar continuidade espacial ou fornecer feedback. Para uma ação simples, mudança instantânea é suficiente. A Gestural Plasticity do Atlas permanece opcional e não se torna efeito padrão de componente.

## 13.1. Escala experimental

| Papel | Duração candidata | Emprego |
|---|---:|---|
| Feedback imediato | 0–100 ms | Press, seleção, mudança discreta |
| Transição local | 120–180 ms | Hover, abertura de região pequena |
| Mudança de superfície | 180–260 ms | Popover/sheet, expansão de painel |
| Transformação expressiva | 250–450 ms | Reconfiguração ou introdução rara |

Esses tempos são hipóteses. Medir em dispositivo real; o resultado funcional não precisa aguardar animação de entrada. Preferir curvas com desaceleração natural na entrada e sem elasticidade automática. Evitar efeitos de salto em controle frequente. Animação pode ser interrompida ou revertida sem travar ação.

## 13.2. Operações Atlas em motion

| Operação | Comportamento candidato | Limite |
|---|---|---|
| Selecionar | Contorno/fill/indicador muda em posição | Não mover o objeto sem necessidade |
| Encaixar | Aproximação ou realce de destino válido | Só quando conexão existe e é permitida |
| Reordenar | Objeto muda de posição; vizinhos se ajustam | Placeholder e destino claro; alternativa sem arraste |
| Revelar | Expansão controlada, mantendo origem | Conteúdo essencial continua acessível |
| Retornar | Reconstituição de estado anterior | Não sugerir reversão de efeito externo inexistente |
| Ramificar | Alternativas aparecem de origem comum | Não fabricar caminhos possíveis |
| Transformar | Antes/depois ou transição local | Não mascarar falha com celebração |

## 13.3. Preferência de movimento reduzido

Respeitar `prefers-reduced-motion` e eventual configuração do produto. Substituir deslocamentos, escala, parallax, loop e zoom por mudança estática ou fade discreto quando apropriado. Não tornar animação a única informação de estado. Acessibilidade e contexto devem prevalecer sobre a vontade de demonstrar a marca. Evitar flashes e animação involuntária; conteúdo que se move automaticamente exige avaliação dos critérios aplicáveis. Indicadores de progresso podem permanecer compreensíveis com texto e estado estático.

---

# 14. Acessibilidade, responsividade e localização

A meta proposta para produto web é WCAG 2.2 nível AA, sujeita à avaliação integral do escopo aplicável. As referências normativas são o texto oficial da WCAG e as páginas de entendimento; APG é orientação de implementação, não certificação. Não declarar conformidade pelo simples uso de biblioteca ou por um screenshot. Esta seção lista itens prioritários e não substitui auditoria de todos os critérios aplicáveis.

## 14.1. Requisitos operacionais prioritários

| Área | Aplicação no Deck UI |
|---|---|
| Contraste | Texto normal ≥ 4,5:1; texto grande e informação não textual aplicável ≥ 3:1, com exceções específicas da norma |
| Cor | Rótulos, forma, ícone ou padrão adicional para status, seleção e conexões |
| Teclado | Operar tarefas sem mouse; ordem lógica; evitar armadilhas; padrões APG quando widgets compostos forem necessários |
| Foco | Indicador visível; elementos focados não podem ficar totalmente ocultos por conteúdo criado pelo autor (2.4.11 AA); meta interna: totalmente visíveis quando viável |
| Target | 24 × 24 CSS px ou alternativa/exceção aplicável em 2.5.8 AA; meta interna para toque frequente 44–48 px quando possível |
| Drag | Alternativa de ponteiro sem arrastar para funções não essenciais ao gesto; teclado continua necessário |
| Zoom e reflow | Texto ampliado a 200%; reflow nos casos aplicáveis a 320 CSS px de largura equivalente, sem perder conteúdo ou função; exceções de conteúdo bidimensional genuíno |
| Semântica | Nomes, roles, valores, relações e estados corretos; HTML nativo preferido |
| Formulários | Labels permanentes, instruções necessárias, identificação de erro e sugestões quando apropriadas |
| Status | Mensagens percebidas por tecnologias assistivas sem foco obrigatório onde aplicável |
| Autenticação | Evitar barreiras cognitivas; considerar 3.3.8 AA e suportar gerenciadores de senha/paste quando pertinente |
| Movimento | Respeitar preferências; avaliar conteúdo em movimento e flashes conforme critérios aplicáveis |

## 14.2. Canvas, gráficos e ilustrações

Uma interface espacial precisa de representação alternativa de entidades, propriedades, relações e ações. Não basta descrever um canvas inteiro em `alt`. Oferecer árvore/lista/tabela sincronizada, navegação por objeto, rótulos de conexão, ações de inserir/mover/conectar sem drag e inspeção textual de estado. Para visualização quantitativa, fornecer dados ou resumo significativo e escala honesta. Ícones e cenas decorativos não precisam de leitura redundante; conteúdo informativo precisa de alternativa equivalente. A relação espacial deve permanecer compreensível sem distinguir Jade de Orange.

## 14.3. Testes de uso e tecnologias assistivas

Combinar verificador automatizado com inspeção manual. Testar Tab/Shift+Tab, Enter, Space, Escape, setas nos widgets compostos, retorno de foco, menus e diálogos, foco em scroll/headers sticky, zoom, ampliação de texto, alto contraste/forced colors, contraste de estado, mouse e toque. Usar leitores de tela em combinações relevantes ao público, por exemplo NVDA com Firefox/Chrome e VoiceOver com Safari; validar também no mobile se parte do produto. Registrar plataforma, versão e limitações. Automatização não verifica sozinha ordem significativa, compreensão de rótulos ou qualidade de alternativas.

## 14.4. Localização e linguagem

Português brasileiro é parte da familiaridade, mas o design deve suportar expansão textual, outros idiomas e formatos locais. Não desenhar títulos com largura fixa para uma única tradução. Usar strings parametrizadas com pluralização apropriada; separar valores de formatação; datas com contexto de fuso quando importa; formatos numéricos e monetários pelo locale; não concatenar frases que impedem tradução. Truncamento só quando necessário e com forma acessível de recuperar o texto completo. Testar nomes de pessoa, caminhos, identificadores longos, acentos, nomes de recursos e mensagens de erro. Não criar microcopy excessivamente irreverente em situação de segurança ou perda de dados.

## 14.5. Performance e percepção

O acabamento não deve comprometer latência, estabilidade de layout ou consumo em hardware modesto. Usar vetores simples para pictogramas, previews dimensionados, fontes com estratégia de carregamento, evitar blur e sombras grandes em dezenas de elementos, virtualizar listas somente quando necessário e testar implicações para navegação/tecnologias assistivas. Para canvas, renderizar região útil sem sacrificar alternativa estrutural. Medir tempos de interação e renderização em condições reais. Um skeleton bem desenhado não resolve lentidão crônica.

---

# 15. Arquitetura de implementação extensível

## 15.1. Separação de responsabilidades

O Deck UI deve ser concebido como uma biblioteca de contratos que pode ter implementações em diferentes tecnologias. Como primeiro cenário, este dossiê usa web, CSS e TypeScript em exemplos; React, Vue, Svelte, bibliotecas headless, ferramentas de tokens e runners de testes são escolhas de engenharia a validar, não decisões do Atlas. Não acoplar a gramática da marca a uma biblioteca de componentes específica.

```text
Atlas of Choices (direção guardiã)
          ↓
Design tokens de referência + semânticos
          ↓
Primitivas acessíveis → componentes funcionais
          ↓                      ↓
Pictogramas Atlas → componentes construtivos / expressivos
          ↓                      ↓
Padrões compostos e adapters de domínio
          ↓
Produtos e tarefas reais → evidência → propostas de evolução
```

Dependências apontam para o núcleo, não no sentido contrário. `tokens` desconhece componentes, componentes funcionais desconhecem entidades de negócio, patterns recebem dados e ações, adapters traduzem o domínio. Aplicação é responsável por autorização, efeitos externos, persistência e recuperação. Isso permite reutilizar Button ou Dialog sem importar lógica de workflow, agente ou conteúdo.

## 15.2. Estrutura de repositório candidata

```text
brand/
  atlas-of-choices.md                  # guardião existente
  deck-ui-dossie-timeless-ui.md          # este suplemento
  decisions/                           # RFCs e ADRs
packages/
  tokens/
    src/ref/                           # paleta original e escalas candidatas
    src/sys/light/                     # aliases e pares semânticos
    src/sys/dark/
    src/density/
    src/motion/
    src/component/                     # exceções motivadas
    contracts/                         # schema e pares de contraste
    dist/                              # artefatos gerados, não editados à mão
  ui-primitives/
  ui-functional/
  ui-constructive/
  ui-expressive/
  atlas-icons/
  atlas-illustrations/
  patterns/
  adapters/                            # domínio, sem vazamento para primitives
apps/
  ui-lab/                              # catálogo, variantes e tarefas de teste
  example-workspace/                   # fatia vertical demonstrativa
quality/
  fixtures/                            # conteúdo sintético explícito e casos-limite
  visual-baselines/
  accessibility/
  judge-rubrics/
  experiment-reports/
```

Começar monorepo ou módulos de um mesmo repositório, sem criar packages publicados antes de haver necessidade. O desenho acima explicita fronteiras e não obriga granularidade física. Evitar duplicar uma implementação por domínio; encapsular comportamento, compor partes e promover variantes com evidência. Manter dependências de componente e tokens sincronizadas por CI.

## 15.3. Pipeline de tokens

1. Autor define mudança em JSON ou formato canônico escolhido, com metadados e justificativa.
2. Validador verifica nomes, tipos, aliases resolvidos, ciclos e referências inexistentes.
3. Teste de contratos verifica pares de contraste e estados em temas relevantes.
4. Transformador gera CSS custom properties e outros destinos necessários; não editar saída gerada.
5. UI Lab renderiza stories/cenários por tema, densidade e modo expressivo.
6. Comparação visual e testes de interação detectam regressão.
7. Revisão humana aprova mudança; versão/changelog registram impacto e migração.

O formato de design tokens do Design Tokens Community Group é uma referência de interoperabilidade a considerar. Fixar a edição e validar o transformador antes de depender de recursos específicos; não assumir compatibilidade entre todo software de design e toda implementação de tokens. Se integrar Figma ou outra ferramenta, definir direção de sincronização, revisão de diffs e como resolver divergências. Evitar dois masters concorrentes.

## 15.4. CSS — exemplo coerente com os candidatos

```css
/* Fragmento ilustrativo. Gerar estes aliases a partir do token source. */
:root {
  --deck-ref-indigo: #2944c8;
  --deck-ref-jade: #00a785;
  --deck-ref-orange: #ff6500;
  --deck-ref-ink: #1c2538;
  --deck-ref-cloud: #f7f6f2;
  --deck-ref-deep: #121927;
  --deck-ref-pure: #fff;
  --deck-surface-canvas: var(--deck-ref-cloud);
  --deck-surface-base: var(--deck-ref-pure);
  --deck-text-primary: var(--deck-ref-ink);
  --deck-text-secondary: #626875;
  --deck-border-control: #828997;
  --deck-action-bg: var(--deck-ref-indigo);
  --deck-action-fg: var(--deck-ref-pure);
  --deck-action-hover: #2038ac;
  --deck-action-pressed: #1d2d8f;
  --deck-focus-ring: #2944c8;
  --deck-radius-control: 8px;
  --deck-radius-card: 12px;
  --deck-control-min-block: 2.5rem;
  --deck-space-2: .5rem;
  --deck-space-3: .75rem;
  --deck-duration-local: 150ms;
}
[data-theme="dark"] {
  --deck-surface-canvas: var(--deck-ref-deep);
  --deck-surface-base: var(--deck-ref-ink);
  --deck-text-primary: var(--deck-ref-cloud);
  --deck-text-secondary: #b6becc;
  --deck-border-control: #8492ab;
  --deck-action-bg: #a5b4ff;
  --deck-action-fg: var(--deck-ref-deep);
  --deck-action-hover: #b8c4ff;
  --deck-action-pressed: #90a4ff;
  --deck-focus-ring: #b8c4ff;
}
[data-density="compact"] { --deck-control-min-block: 2rem; }
[data-density="spacious"] { --deck-control-min-block: 3rem; }
.deck-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--deck-space-2);
  min-block-size: var(--deck-control-min-block);
  padding: .5rem var(--deck-space-3);
  border: 1px solid transparent;
  border-radius: var(--deck-radius-control);
  background: var(--deck-action-bg);
  color: var(--deck-action-fg);
  font: inherit;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
  transition: background-color var(--deck-duration-local) ease-out;
}
@media (hover: hover) {
  .deck-button:not(:disabled):not([aria-disabled="true"]):hover {
    background: var(--deck-action-hover);
  }
}
.deck-button:not(:disabled):not([aria-disabled="true"]):active {
  background: var(--deck-action-pressed);
}
.deck-button:focus-visible {
  outline: 2px solid var(--deck-focus-ring);
  outline-offset: 3px;
}
.deck-button:disabled, .deck-button[aria-disabled="true"] {
  opacity: .65;
  cursor: not-allowed;
}
@media (pointer: coarse) {
  .deck-button { min-block-size: max(var(--deck-control-min-block), 2.75rem); }
}
@media (prefers-reduced-motion: reduce) {
  .deck-button { transition: none; }
}
@media (forced-colors: active) {
  .deck-button { border: 1px solid ButtonText; }
  .deck-button:focus-visible { outline-color: Highlight; }
}
```

Esse trecho ilustra resolução de tema e densidade, não uma implementação completa de Button. Estados disabled, foco em superfícies invertidas, loading, intents, ícones, cor forçada e interações precisam ser validados. `aria-disabled` exige impedir a ativação no código; CSS sozinho não o faz. Não usar opacidade indiscriminada para texto que continua necessário à tarefa.

## 15.5. API por semântica, não por liberdade decorativa

```ts
// Exemplo de contrato agnóstico de framework.
type Hierarchy = 'primary' | 'secondary' | 'ghost';
type Intent = 'default' | 'danger';
type Density = 'compact' | 'comfortable' | 'spacious';
interface ActionSpec {
  label: string;
  hierarchy?: Hierarchy;
  intent?: Intent;
  density?: Density;
  disabled?: boolean;
  pending?: boolean;
  leadingIcon?: string;
  trailingIcon?: string;
  onActivate: () => void;
}
```

A API de implementação pode precisar de props nativas e composição de refs, eventos e slots. Não expor `backgroundColor`, `glow`, `cornerRoundness`, `gradient` em cada componente como caminho comum. Se o uso requer variação visual, resolver por contexto semântico, composição ou extensão documentada. Oferecer escape hatch controlado para domínios legítimos e não punir experimentação em laboratório; limitar a promoção ao núcleo.

## 15.6. UI Lab e fixtures

O laboratório é a primeira entrega utilizável do sistema. Não precisa ser um produto público. Deve permitir visualizar cada estado isolado e em composições reais, alternar tema, densidade e viewport, testar conteúdo curto/longo, teclado, erro, loading, reduced motion e modo expressivo. Manter fixtures de dados determinísticos e falhas simuladas identificadas, sem informações de clientes. Incluir três tipos de exemplo: componente isolado, padrão composto e tarefa ponta a ponta.

Exemplo de matriz de cobertura: Button × hierarquia × intent × estados × light/dark × densidade. Não gerar milhares de screenshots redundantes; cobrir todos os estados críticos e combinar eixos por riscos, usando pares quando apropriado. Testes de interação executam ação, não apenas capturam tela. Fixar fontes, viewport, escala e dados nos baselines visuais. Mudança de screenshot exige explicação, não atualização automática de referência.

## 15.7. Integração gradual

Construir primeiro uma fatia vertical (biblioteca simples + detalhe + criação + confirmação), verificar os tokens em uso e extrair componentes repetidos. Depois, testar um segundo contexto (instrumento administrativo ou editor). Só então promover padrões compartilhados e expandir para canvas ou superfícies especiais. Não iniciar com reescrita geral de produtos, catálogo completo de tokens ou migração de todas as telas. Se já houver UI, inventariar divergências, priorizar problemas de legibilidade/estado e migrar por componente ou região, mantendo compatibilidade durante transição.

---

# 16. Design Judge, anti-slop e visual QA

O Atlas já prevê avaliação multidimensional, crítica baseada em evidência e gates independentes. O suplemento especializa essa lógica para interfaces reais. Não confundir gosto estético com acessibilidade ou eficiência comprovada; não transformar um único LLM em autoridade normativa. O Design Judge é uma camada de apoio à revisão, não um substituto de testes e aprovação humana.

## 16.1. Pipeline de avaliação

```text
Brief + tarefa + restrições + estado real
  → inspeção funcional e integridade
  → verificação determinística (tokens, contraste, overflow, semântica)
  → leitura visual global (foco, hierarquia, composição)
  → análise localizada (tipografia, geometria, camadas, craft)
  → checagem de interação e acessibilidade
  → crítica independente + comparação de alternativas
  → correção mínima → regressão → revisão humana
```

A ordem evita polir um fluxo que não resolve a tarefa. Para screenshot isolado, declarar o que não é verificável: teclado, foco real, autorização, semântica, persistência, reação a falhas. O avaliador não deve atribuir esses atributos a partir de aparência. Para produto implementado, executar tarefas e capturar evidências dos estados observados. Um gate falho não é compensado por uma nota estética alta.

## 16.2. Gates de aceitação

| Gate | Falha bloqueante | Evidência necessária |
|---|---|---|
| G1 — Intenção | Fluxo não cumpre a tarefa declarada | Execução da tarefa ou protótipo explicitamente limitado |
| G2 — Integridade | Dado falso, estado enganoso, ação sem efeito esperado | Modelo de dados, estado observado, confirmação real |
| G3 — Acessibilidade | Controle essencial inacessível, contraste crítico, foco perdido | Verificação automatizada e manual pertinente |
| G4 — Agência | Consequência oculta, cancelamento fictício, ação indevida | Teste de permissões, confirmação e recuperação |
| G5 — Robustez | Layout quebra em conteúdo/viewport suportado | Casos-limite e responsividade |
| G6 — Coerência Atlas | Descaracterização sem motivo, paleta nuclear alterada sem aprovação | Rastreabilidade e comparação com fundamentos |
| G7 — Implementação | Tokens inválidos, regressão crítica, componente não operacional | CI, testes funcionais e revisão |

Estados do gate: `pass`, `fail`, `not_verifiable`, `not_applicable`. `not_verifiable` em requisito crítico não é aprovação de produção; significa que falta evidência. Em uma exploração visual, pode ser aceito como limitação do estágio, desde que não haja afirmação de prontidão funcional.

## 16.3. Rubrica qualitativa após os gates

| Dimensão | 1 — Deficiente | 3 — Adequado | 5 — Excelente |
|---|---|---|---|
| Composição | Tudo compete; foco confuso | Hierarquia funcional, ajustes locais | Foco claro, ritmo preciso, uso eficiente do campo |
| Tipografia | Pesos, escala e legibilidade incoerentes | Texto legível, hierarquia consistente | Ritmo, leitura e densidade refinados, personalidade apropriada |
| Soft Geometry | Raio aleatório ou excessivo | Família consistente | Relações de escala e função perceptíveis sem rigidez |
| Superfícies | Cards/sombras arbitrários | Camadas distinguíveis | Espaço e elevação esclarecem a topologia com economia |
| Cor | Acentos competem ou obscurecem estados | Paleta coerente e contraste adequado | Cor localiza ação, relações e expressão sem ruído |
| Densidade | Espaço desperdiçado ou informação comprimida | Adequada à tarefa | Leitura confortável com alta eficiência conforme contexto |
| Craft | Alinhamento e detalhes quebrados | Execução consistente | Ajuste óptico, precisão e coerência nos estados |
| Identidade | Template genérico ou metáfora forçada | Parentesco visual reconhecível | Mecanismos Atlas aparecem no comportamento e na forma |
| Calor/ludicidade | Frio ou infantilizado sem intenção | Intensidade proporcional | Familiaridade e prazer emergem da tarefa e da expressão |
| Agência | Ações e estados ambíguos | Ações compreensíveis e previsíveis | Exploração segura, escolha e recuperação conforme capacidade real |

Pontuações são âncoras de discussão, não medidas físicas. Não somar mecanicamente dimensões de uma tabela administrativa e de um onboarding como se fossem equivalentes. Expressividade ausente pode ser adequada; `not_applicable` não equivale a zero. Comparações A/B devem manter tarefa, dados e restrições. Registrar qual diferença causa o ganho.

## 16.4. Anti-patterns específicos de UI gerada

| Sintoma | Diagnóstico | Correção prioritária |
|---|---|---|
| SaaS genérico | Template reaplicado com cor nova | Partir da tarefa e da entidade, não do layout pronto |
| Bloat visual | Componentes grandes sem função | Ajustar densidade, agrupar e reduzir chrome |
| Card dentro de card | Hierarquia por caixas redundantes | Usar espaço, alinhamento, seção ou divisor |
| Pill everywhere | Todas as ações, filtros e superfícies parecem iguais | Reservar cápsula a papéis que justificam a forma |
| Glow e sombras contínuas | Efeitos em todos os objetos | Voltar ao plano e usar elevação por contexto |
| UI lavada | Texto e limites frágeis | Medir contraste e adotar tokens semânticos corretos |
| Superfícies coloridas sem regra | Cor de marca substitui semântica | Separar ação, estado, categoria e expressão |
| Dashboard fictício | Números e gráficos inventados para preencher | Dados reais ou fixtures explícitas; retirar métricas sem função |
| Navigation soup | Sidebar, tabs, breadcrumb e toolbar duplicados | Definir hierarquia real e eliminar rotas redundantes |
| Fake affordance | Card ou chip parece clicável sem ação | Corrigir aparência ou implementar a ação real |
| Hidden essentials | Comandos só por hover/gesto/atalho | Disponibilizar controles acessíveis e previsíveis |
| AI theatre | Progresso, agente ou raciocínio simulado | Representar apenas operações e estados verificáveis |
| Forced playfulness | Ilustração em erro crítico ou repetição | Restringir expressão ao contexto que beneficia |
| Token drift | Hex, radius e margens locais sem justificativa | Resolver com alias/composição ou proposta registrada |
| Brand literalism | Cartas, nós e centelhas em cada controle | Testar sem metáfora; preservar mecanismos úteis |

## 16.5. Contrato estruturado de saída do juiz

```yaml
review_id: UI-REVIEW-0001
artifact: versão e ambiente
stage: prototype
intent: localizar e adicionar um recurso
surface: library
expression_mode: active
theme: light
density: comfortable
viewport: informado na captura
inputs:
  brief: referência
  screenshot: referência
  interaction_trace: null
  token_report: null
observed_reading: descrição objetiva do que se percebe
gates:
  intent: not_verifiable
  integrity: not_verifiable
  accessibility: not_verifiable
  agency: not_verifiable
  robustness: not_verifiable
  atlas_coherence: not_verifiable
  implementation: not_verifiable
findings: []
# Cada finding: location, severity, evidence, consequence,
# correction, verification_method, confidence.
preserve: []
experiments: []
scorecard: []
unknowns: []
decision: needs_evidence
```

Os valores acima são exemplo vazio, não um resultado de avaliação. Implementar schema com enums e campos obrigatórios; evidência pode ser coordenada/região do screenshot, ID de elemento, saída de teste ou observação humana. Severidade: critical bloqueia uso/segurança/integridade; major prejudica tarefa ou identidade de forma relevante; minor é refinamento local. A intervenção proposta deve ser específica: “aumentar contraste do label” é mais verificável que “deixar premium”; citar o componente, par cromático e condição ajuda.

## 16.6. Calibração de avaliação por LLM

Criar conjuntos de exemplos aprovados, rejeitados e pares controlados com um defeito por vez. Avaliadores humanos registram critérios e divergências. O juiz analisa sem saber qual variante é preferida; randomizar ordem em pares e repetir com configurações controladas para detectar viés posicional. Avaliar concordância entre julgadores e humanos, sensibilidade a defeitos críticos, falsos positivos e estabilidade. Separar avaliação de screenshots, DOM/semântica, interação e benchmark de tarefa. Não treinar o juiz para penalizar ausência de cor/mascote quando Quiet é adequado. Registrar versão de modelo, prompt, schema e fixture; reavaliar após atualização. Um juiz que sempre prefere a variante mais enfeitada não está capturando o objetivo.

## 16.7. Inspeção visual concreta

Inspecionar em tamanho real, miniatura e zoom localizado. Começar sem ler a justificativa do designer: qual é a tarefa percebida? o que parece clicável? qual é o foco? Depois, comparar com intenção. Verificar alinhamentos, clipping, espaços relativos, bordas, raio, continuidade de curvas, precisão de ícones, peso de texto, estados sobrepostos, modais, listas longas e contraste. Em uma tela que utiliza imagem, inspecionar recorte e relação com ações. Não confundir redução de ornamento com redução de informação. A revisão deve preservar o que funciona e registrar apenas mudanças justificadas.

---

# 17. Laboratório e validação

A pesquisa deve produzir decisões transferíveis. Uma prancha estética isolada não é suficiente; manter estrutura, tarefa e conteúdo constantes para distinguir efeito de raio, cor, sombra ou tipografia. Usar versões identificadas e registro de hipótese. Não transformar preferência inicial do autor em resultado de teste de usuário.

## 17.1. Bateria inicial de experimentos

| ID | Hipótese | Variáveis controladas | Resultado a observar |
|---|---|---|---|
| E01 — Radius | Suavidade moderada aproxima sem perder precisão | Mesmos componentes, tamanhos, cor e conteúdo; A/B/C de §7 | Reconhecimento de ação, percepção de precisão e calor |
| E02 — Elevação | Sombra localizada esclarece hierarquia | Plano vs seletivo vs elevado | Oclusão, leitura de camada, ruído e confiança |
| E03 — Tema | Neutros derivados do Atlas funcionam em uso prolongado | Light/dark, mesmas tarefas | Contraste, conforto, leitura e reconhecimento |
| E04 — Tipografia | Uma sans combina clareza com caráter | Inter / Manrope / Source Sans 3 / IBM Plex Sans; mesma composição | Leitura, densidade, acentos, numerais e identidade |
| E05 — Cor | Acento contido é suficiente para assinatura | Mono vs Indigo vs Indigo + acento localizado | Identidade sem logotipo e distinção de estado |
| E06 — Card/lista | A vista adequada depende da tarefa | Mesmos 40 recursos e busca | Tempo de localização, comparação, erro e preferência |
| E07 — Ilustração | Cena integrada beneficia primeiro uso | Vazio textual vs pictograma vs cena | Compreensão do próximo passo e distração |
| E08 — Chrome | Inspector contextual preserva o palco | Fixo vs contextual vs rota | Tempo de edição, perda de contexto e oclusão |
| E09 — Construção | Manipulação de objetos melhora compreensão | Sequência/lista vs canvas em tarefa relacional | Correção, esforço e controle percebido |
| E10 — Agência | Revisão reduz medo de experimentar | Fluxo com preview/undo real vs fluxo direto quando seguro | Exploração, erros, recuperação e entendimento |
| E11 — Densidade | Compact e comfortable beneficiam tarefas distintas | Mesma estrutura e dados | Informação por viewport, legibilidade e interação |
| E12 — Marca retirada | Identidade sobrevive sem ornamento | Com/sem mascote, logotipo, Orange, ilustração | Reconhecimento relativo e coerência da família |

## 17.2. Pranchas de comparação a produzir

**Prancha A — Foundations:** quatro famílias tipográficas, três conjuntos de radius, quatro níveis de superfície, pares light/dark, seis estados de ação. Não misturar variações em um só mockup.

**Prancha B — Functional:** formulário de configuração, tabela de recursos, diálogos de confirmação, filtros e navegação. Usar textos plausíveis em português e fixtures sem números promocionais fictícios.

**Prancha C — Constructive:** biblioteca com card/lista, objeto selecionado e inspector, conexão de módulos, comparação de resultados e histórico. Demonstrar capacidades apenas em protótipo rotulado ou sistema funcional.

**Prancha D — Expressive:** onboarding, primeiro deck, descoberta de ferramenta e transição de transformação. Três intensidades, sem forçar ilustração em operação destrutiva.

**Prancha E — Cross-domain:** mesma gramática em quatro arquétipos, com diferença de densidade e comportamento. Testar parentesco sem usar logotipo ou repetir o mesmo layout.

## 17.3. Plano de teste de tarefas

Selecionar participantes pertinentes ao domínio, incluindo iniciantes e usuários experientes quando ambos são públicos, e pessoas que utilizam tecnologias assistivas. Em rodada formativa, começar com um grupo pequeno para descobrir problemas, não para inferir estatisticamente preferência universal. Formular tarefas com objetivo, não instruções de clique. Registrar: conclusão independente; erros; pedidos de ajuda; tempo quando relevante; perda de contexto; compreensão de consequência; confiança; comentários espontâneos. Testar também falhas, nomes longos, dados vazios, latência e permissões.

Exemplo de tarefa: “Encontre o recurso de tipografia, adicione ao deck de pesquisa e retorne à coleção mantendo os filtros.” Não dizer qual card, botão ou menu usar. Depois, perguntar o que mudou e se a ação pode ser desfeita. O resultado deve mostrar que a interface comunica o modelo correto, não apenas que o usuário conseguiu terminar.

**Critérios internos iniciais:** nenhum defeito crítico de acesso, perda de dados ou estado falso; tarefas principais executáveis com teclado; sem regressão material em conclusão de tarefa em comparação à solução convencional; melhorias estéticas não podem reduzir compreensão ou acessibilidade. Metas quantitativas só devem ser fixadas após baseline, amostra e contexto definidos. Não inventar percentuais de sucesso.

## 17.4. Registro de experimento

```yaml
experiment_id: E01
hypothesis: suavidade moderada melhora acolhimento sem perder precisão
variants: [precise, balanced, soft]
constant: tarefa, conteúdo, tipografia, cor, densidade
participants: a definir
methods: comparação visual e execução de tarefa
observations: []
metrics: []
confounds: []
accessibility_findings: []
decision: pending
next_test: a definir
```

Um resultado pode ser “não conclusivo”. Registrar por que, sem converter gosto pessoal em evidência universal. Uma variante pode vencer para Library e perder para Instrument; isso pode justificar um token ou uma regra de composição por papel, em vez de uma estética global.

---

# 18. Roadmap e critérios de entrega

Não há cronograma fechado: escopo, equipe, stack, ativos disponíveis e maturidade dos produtos ainda não foram confirmados. As fases abaixo são dependências e critérios de conclusão, não prazos estimados.

| Fase | Entregáveis | Critério de saída |
|---|---|---|
| 0 — Alinhamento | Leitura do Atlas, corpus de referências, inventário de UI existente, tarefas prioritárias | Fundamentos e conflitos registrados; hipóteses distinguidas de regras aprovadas |
| 1 — Foundation Lab | Tokens candidatos, radius A/B/C, light/dark, tipografia, escala e contraste | Pares críticos verificados; primeira escolha fundamentada; estados básicos desenhados |
| 2 — Functional slice | Button, Field, nav, Dialog, Table/lista, feedback, formulário real | Tarefa completa, teclado, erros, conteúdo longo, tema e densidade testados |
| 3 — Constructive slice | ResourceCard/Row, biblioteca, seleção, detalhe, comparação simples | Identidade e estado compartilhados; tarefas comparadas com layout convencional |
| 4 — Expressive layer | Pictogramas, empty states e onboarding contextual | Expressão melhora contexto ou compreensão sem roubar função |
| 5 — Domain extension | Workbench, canvas ou outros patterns justificados | Capacidade de domínio comprovada; alternativas acessíveis e estados reais |
| 6 — Governance | Versionamento, decisões, CI, documentação, QA e catálogo de exemplos | Processo de evolução e regressão reproduzível |

## 18.1. Primeira fatia vertical recomendada

Construir uma biblioteca de recursos pequena, mas funcional, com duas vistas somente se ambas forem úteis, busca, detalhe e criação. Acrescentar um formulário de configuração e uma ação de exclusão ou arquivamento de demonstração com comportamento real e seguro. Essa fatia expõe tipografia, superfícies, cor, densidade, objetos, navegação, ações, estados e acessibilidade sem depender de canvas ou tecnologia de IA. Se um produto real já oferece uma tarefa equivalente, preferir seus dados e requisitos autorizados em vez de inventar um aplicativo.

### Backlog inicial ordenado

- Inventariar tarefas e objetos existentes; escolher a fatia vertical e documentar estados.
- Criar tokens de referência e mapeamentos semânticos com teste de contraste; preservar paleta oficial.
- Implementar primitivas de layout/texto e componentes básicos com semântica.
- Criar Lab de estados, fixtures e visual baselines.
- Construir fluxo completo de biblioteca: encontrar → abrir → criar/editar → retornar.
- Introduzir seleção e pictogramas autorais de capacidade com teste em monocromia.
- Comparar radius, tipografia e superfícies em contexto; escolher candidatos.
- Testar teclado, reflow, toque, tecnologias assistivas e falhas.
- Rodar Design Judge e crítica humana; corrigir sem reescrever a tela inteira.
- Documentar padrões confirmados e decisões ainda experimentais; só então ampliar.

## 18.2. Definition of Done da fatia vertical

A tarefa real funciona em contexto declarado; os estados não são fictícios; componentes essenciais são acessíveis; layout sobrevive a conteúdo longo, zoom e viewport suportado; tokens são rastreáveis; feedback de falhas preserva dados e contexto conforme capacidade; exemplos e contraexemplos são documentados; avaliação visual aponta evidências; revisão humana aprova o estágio. A entrega de um conceito ou protótipo recebe DoD próprio e não pode ser apresentada como produto funcional.

---

# 19. Contrato para agentes de design e código

O agente deve consultar o Atlas e este suplemento antes de desenhar. Se receber somente um screenshot de inspiração, extrair mecanismos e propor variações sem reproduzir a referência. Se receber código existente, respeitar sua arquitetura, verificar tokens e componentes reutilizáveis antes de criar outros. Nenhum agente deve inventar capacidades de produto, métricas, estados de IA, permissões ou evidência de validação.

## 19.1. Brief estruturado para geração de UI

```yaml
objective: tarefa específica do usuário
product_domain: contexto real
surface: library | instrument | workbench | playground
entities: objetos reais e atributos
primary_action: ação e consequência
secondary_actions: ações de apoio
state_contract: loading, empty, error, success, permissions
expression_mode: quiet | active | expressive
theme: light | dark | system
density: compact | comfortable | spacious
atlas_mechanism: relação, encaixe, escolha, revisão ou outro
constraints: viewport, idioma, dados, tecnologia, acessibilidade
references: mecanismos selecionados, não layouts para copiar
non_goals: o que não deve ser construído
acceptance: tarefas e critérios de teste
```

Não obrigar preenchimento de todos os campos se a tarefa é simples. O agente deve inferir apenas escolhas de composição de baixo risco, registrar decisões implícitas e pedir informação essencial quando não é possível inferir sem inventar capacidade ou alterar intenção.

## 19.2. Prompt-base para agente de design

```text
Você está projetando uma superfície do Deck UI, extensão de implementação
visual do Atlas of Choices. Preserve a paleta consolidada e os cinco pilares.
Priorize a tarefa, acessibilidade, agência e estados reais. Soft Functionalism
é hipótese de acabamento: geometria suave controlada, planos discretos,
cor disciplinada, tipografia precisa e profundidade seletiva. Constructive UI
é hipótese de interação: objetos reconhecíveis, repertórios, seleção,
composição, feedback e revisão quando suportados.

1. Identifique tarefa, entidade, ação e consequência.
2. Escolha arquétipo e densidade apropriados. Use estrutura convencional
   quando suficiente; não imponha canvas, cards, robôs ou fluxogramas.
3. Modele anatomia, navegação, hierarquia e estados antes de ornamentar.
4. Reutilize tokens e componentes; explicite qualquer novo candidato.
5. Aplique cor, raio, elevação e ilustração com função declarada.
6. Inclua alternativas acessíveis, estados de erro e recuperação reais.
7. Entregue conceito/protótipo claramente identificado, justificativa breve,
   testes previstos, limites e decisões pendentes.

Evite UI genérica de SaaS, cards aninhados, brilho ornamental, baixo contraste,
texto fictício, ações sem função e sinais de IA que representam capacidades
não verificadas. Não copiar aparência das referências; transferir mecanismos.
```

## 19.3. Prompt-base para agente de implementação

```text
Leia os contratos de tokens, componentes e padrões do Deck UI e a estrutura
real do repositório. Não adote uma stack nova sem justificativa.

Mapeie requisitos, modelos de dados, permissões e estados existentes.
Reutilize primitives e componentes acessíveis; evite hexadecimais e valores
soltos fora do token source, salvo experimento marcado. Preserve semântica
nativa e implemente comportamento de teclado e foco conforme o padrão.
Separe lógica de negócio, estado de operação e apresentação. Não simule
sucesso, progresso ou cancelamento. Não introduza dependências desnecessárias.

Implemente uma fatia vertical, não apenas um screenshot. Adicione fixtures
identificadas e testes de estado, interação, acessibilidade e regressão.
Execute os testes disponíveis; informe o que não foi executado. Registre
arquivos alterados, decisões, novos tokens, limitações e próximos testes.
Não declarar conformidade ou prontidão de produção sem evidência.
```

## 19.4. Prompt-base para agente avaliador

```text
Avalie a interface segundo a tarefa, o Atlas e o Deck UI. Não confunda
preferência pessoal com requisito. Descreva primeiro a leitura observada.
Verifique gates de integridade, função, acessibilidade, agência, robustez e
coerência; marque not_verifiable quando o material não permitir verificação.
Depois avalie hierarquia, tipografia, superfícies, geometria, cor, densidade,
craft e personalidade proporcional. Não penalize Quiet por não usar ilustração.

Cada finding deve localizar o defeito, mostrar evidência, explicar efeito,
indicar severidade e propor a menor correção verificável. Separe correções
obrigatórias de experimentos. Preserve pontos fortes. Compare alternativas
com conteúdo e tarefa constantes. Não invente testes de interação, métricas
ou pareceres humanos. Entregue decisão de estágio e evidências faltantes.
```

## 19.5. Orquestração de trabalho

Um fluxo de múltiplos agentes pode separar pesquisa/brief, arquitetura de interação, design visual, implementação e revisão. Não é necessário usar vários agentes em toda alteração. O handoff deve transportar intenção, decisões consolidadas, tokens, estado real e evidência, não apenas uma imagem. A avaliação pode retornar ao nível correto: falha de tarefa volta à arquitetura, contraste ao token/componente, tipografia ao foundation, problema local ao craft. Evitar ciclo infinito de regeneração de mockups: limitar iteração ao conjunto de problemas registrados e comparar antes/depois. Aprovação humana encerra a proposta quando critérios de estágio são cumpridos.

---

# 20. Governança e integração ao Atlas

## 20.1. Status e autoridade

Este arquivo é proposto como suplemento independente. O Atlas v2.0 permanece guardião de linguagem visual; o DNA editorial preserva voz e estratégia de conteúdo; o documento de estratégia DeckJam define objetivos e capacidades de produto. O suplemento trata da tradução em UI e não altera nenhum desses documentos. A implementação efetiva deve retornar evidências ao Atlas para revisão de fundamentos apenas quando houver motivo transversal.

| Estado | Significado |
|---|---|
| Consolidado no Atlas | Fundamento previamente documentado e preservado |
| Experimental | Hipótese, token, componente ou padrão em estudo |
| Candidate | Evidências suficientes para revisão e eventual promoção |
| Accepted | Aprovado pelo responsável com escopo e versão definidos |
| Deprecated | Uso desencorajado, substituto e migração documentados |
| Rejected | Hipótese descartada com razão; preservar como contraexemplo quando útil |

Uma regra pode ser aprovada para um domínio e permanecer experimental globalmente. Não promover um acabamento expressivo a regra de todos os componentes. Mudança de paleta original, tipografia oficial ou gramática nuclear exige decisão explícita no Atlas, não uma PR de token semântico.

## 20.2. Proposta de trecho para inserir no Atlas

O texto abaixo é uma minuta de integração para a seção 16/22 do Atlas, não uma edição aplicada:

```markdown
### Deck UI — suplemento de execução

O documento `deck-ui-dossie-timeless-ui.md` detalha a implementação
extensível da linguagem Atlas of Choices em interfaces digitais: padrões
funcionais e construtivos, superfícies, tipografia, materialidade, tokens,
componentes, interação, estados, acessibilidade, qualidade e governança.

Soft Functionalism e Constructive UI são hipóteses de tradução da linguagem,
não novos pilares ou marcas. Seus parâmetros permanecem experimentais até
validação explícita. A direção artística Playful Constructivism, a gramática
Operational Geometry, a filosofia Intelligence at Play, a paleta consolidada
e a extensão opcional Gestural Plasticity permanecem sob autoridade do Atlas.

A interface deve priorizar tarefa, legibilidade, verdade dos estados,
acessibilidade e controle humano. O Deck UI pode propor evoluções ao Atlas
por registros de decisão e evidências de uso, sem alterar automaticamente
fundamentos consolidados.
```

## 20.3. Processo de evolução (RFC / ADR)

```yaml
id: DECK-RFC-0001
title: título da proposta
status: experimental
date: YYYY-MM-DD
scope: foundation | component | pattern | domain
parent_principles: []
problem: necessidade observada
evidence: []
proposal: mudança concreta
alternatives: []
tradeoffs: []
accessibility: impacto e evidência
compatibility: impacto em tokens, componentes e produtos
migration: caminho de migração se necessário
validation: testes e critérios de saída
owner: responsável pela decisão
review_condition: condição para reavaliar
decision: pending
```

Exemplo: um novo token `surface.workspace` só se justifica se o papel não for representável por `surface.base` ou `surface.canvas` e se houver uso real. A decisão documenta por que o alias existente não basta, quais estados devem ser testados e qual domínio consome a proposta. Se a alteração quebra contraste ou semântica em outras telas, corrigir antes de promover.

## 20.4. Versionamento e revisão

Usar versionamento compatível com a arquitetura escolhida. Mudanças de API ou remoção de token público podem exigir versão incompatível e migração; novas variantes semânticas compatíveis podem ser aditivas; correções de implementação podem ser patches. Uma mudança visual pode ser material mesmo sem quebrar TypeScript: registrar impacto e revisar baselines. Manter changelog e exemplos antes/depois. Nunca atualizar screenshots de aprovação para ocultar regressão. A documentação deve ser parte da entrega do componente, não tarefa posterior indefinida.

## 20.5. Biblioteca de evidências

Manter separadamente referências externas (autor/obra/fonte/licença quando verificadas), estudos exploratórios, exemplos aprovados, contraexemplos e resultados de testes. Registrar versão de tokens, viewport, tema, densidade, modo de expressão e intenção em cada captura. Não ensinar um agente a imitar todo resultado gerado; selecionar casos que demonstram mecanismos e decisões. Rever conjunto de referências quando a linguagem começar a reproduzir layouts por hábito. A autoria está na gramática, no critério e na recombinação, não em reivindicar que convenções compartilhadas são exclusivas.

---

# 21. Constituição de bolso e fontes

## 21.1. Dez regras candidatas de execução

1. A estrutura deve ser clara mesmo sem cor.
2. A geometria deve ser suave sem perder precisão.
3. A profundidade deve comunicar relações espaciais.
4. A cor deve possuir intenção funcional ou expressiva.
5. A tipografia deve organizar a informação antes da ornamentação.
6. Os componentes devem comunicar seu comportamento e parecer manipuláveis quando realmente o são.
7. A densidade deve respeitar a tarefa, a leitura e a interação.
8. A ludicidade deve enriquecer a experiência, não competir com ela.
9. A ilustração deve pertencer à experiência quando presente, sem se passar por capacidade de produto.
10. A identidade deve sobreviver à retirada de elementos decorativos.

Essas regras são síntese de trabalho para avaliação. Se houver conflito, prevalece a precedência definida no Atlas e na seção 1 deste suplemento.

## 21.2. Checklist operacional de entrega

- [ ] A tarefa, os objetos e as consequências são compreensíveis.
- [ ] O layout corresponde à tarefa, não a um template automático.
- [ ] A navegação preserva contexto e localização.
- [ ] Controles, nomes, foco e estados são claros e testados no escopo.
- [ ] As cores originais do Atlas foram preservadas; derivações são semânticas e rastreáveis.
- [ ] Contrastes reais foram verificados; cor não é única pista.
- [ ] Radius, bordas, sombras e espaços têm função.
- [ ] Tipografia, acentos e dados longos foram testados.
- [ ] A densidade é proporcional ao trabalho e ao dispositivo.
- [ ] O modo expressivo é apropriado; não há ornamentação obrigatória.
- [ ] A interface não fabrica operações, progresso, dados ou permissões.
- [ ] Erros, vazios, carregamento, revisão e recuperação foram considerados.
- [ ] Teclado, toque, reflow e movimento reduzido foram testados quando aplicáveis.
- [ ] Tokens, componentes e exceções são documentados.
- [ ] A avaliação distingue correções, hipóteses, evidências ausentes e decisões humanas.

## 21.3. Fontes e status de evidência

**Documentos internos utilizados diretamente:** `atlas-of-choices.md` (v2.0, especialmente seções 1–6, 8, 11–13, 16, 18–22 e 25); `DNA-da-marca-editorial.md` (familiaridade, autonomia, profundidade disponível, humanidade, clareza, voz); sete imagens de referência fornecidas pelo autor na conversa, numeradas R01–R07. O documento `deckjam-workspace-strategy.md` é mencionado pelo Atlas, mas não foi diretamente inspecionado nesta elaboração. Por isso não foram inferidas funcionalidades, stack ou roadmap de DeckJam a partir dele.

**Referências externas verificadas nesta elaboração (normas e orientação):**

- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/). Referência normativa de acessibilidade web; critérios aplicáveis devem ser verificados integralmente.
- [W3C — Understanding Focus Not Obscured (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum). Foco e conteúdo sobreposto.
- [W3C — Understanding Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum). Alvos, espaçamento e exceções.
- [W3C — Understanding Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements). Alternativas de operação sem arraste.
- [W3C — ARIA Authoring Practices Guide / Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/). Padrões de widgets e interação por teclado; orientação, não auditoria.
- [W3C — Developing a Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/). Navegação e foco em widgets compostos.
- [W3C — Table Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/table/) e [Grid Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/). Distinção entre tabela de dados e widget interativo.
- [Nielsen Norman Group — Ten Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/). Controle, consistência, visibilidade do estado e prevenção/recuperação de erro.
- [Carbon Design System — Empty States](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states). Estados iniciais e orientação para próxima ação.

**Trilha complementar de estudo (referências de repertório, não auditoria nesta rodada):**

- Jenifer Tidwell, Charles Brewer e Aynne Valencia — *Designing Interfaces*, 3ª edição. Catálogo de patterns de organização e interação. [O'Reilly](https://www.oreilly.com/library/view/designing-interfaces-3rd/9781492051954/).
- Ben Shneiderman — manipulação direta, visualização de informação e exploração. [Publicações](https://www.cs.umd.edu/~ben/publications.html).
- Bret Victor — [Explorable Explanations](https://worrydream.com/ExplorableExplanations/). Interação com representações e conhecimento.
- Nicky Case — [projetos interativos](https://ncase.me/). Experimentação e descoberta.
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/). Convenções de interação por plataforma.
- [Design Tokens Community Group](https://www.designtokens.org/). Especificações e interoperabilidade de tokens; conferir versão antes de implementar.
- [IBM Carbon Design System](https://carbondesignsystem.com/). Estrutura de documentação de componentes e padrões operacionais.

As referências clássicas de Munari, Mari, Eames, Girard, Rand, Fröbel, Hartwig, Aicher, Beck e demais autores são herdadas da genealogia documentada no Atlas; não foram reatribuídas a partir dos screenshots. Não se afirma que Soft Functionalism ou Constructive UI sejam escolas históricas reconhecidas, nem que constituam uma invenção exclusiva. São descritores operacionais para o programa de investigação.

## 21.4. Limites e decisões ainda abertas

- O dossiê é uma especificação conceitual e operacional, não design system já implementado. Não houve teste de usabilidade, auditoria integral WCAG, validação de componentes, prototipagem executável ou confirmação de stack nesta etapa.
- As imagens representam gosto declarado; não comprovam eficiência nem permitem confirmar autoria, licença ou detalhes de implementação. Seus mecanismos foram interpretados qualitativamente.
- Valores de tokens derivados, escalas de radius, tipografia, densidade, elevação e motion são hipóteses iniciais. A paleta original permanece intacta; nenhum candidato de fonte está aprovado.
- A arquitetura de packages, os quatro arquétipos, a divisão de famílias, contratos de agentes, rubrica de avaliação e fases de adoção são propostas escolhidas para tornar o trabalho executável. Devem ser adaptadas aos produtos reais e aprovadas antes de normatização.
- Não foi modificado o manual Atlas of Choices. A minuta de integração permite anexar o suplemento sem duplicar ou substituir sua autoridade.

**Regra de ouro:** o Deck UI deve ser uma ferramenta que torna relações e possibilidades compreensíveis, e não uma demonstração permanente de estilo. A precisão é a base; a suavidade é acabamento; a agência é comportamento; a ludicidade é a possibilidade de experimentar e construir.

---

# Anexo A. Matriz de contraste de candidatos

Cálculos de luminância relativa sRGB para pares sólidos selecionados. O resultado numérico é um teste inicial de tokens, não uma auditoria de telas. Os valores mostrados são arredondados para exibição; a coluna de verificação usa o valor não arredondado. Pares que não satisfazem o critério aplicável precisam de ajuste antes do uso.

| Par | FG | BG | Razão | Limiar | Verificação |
|---|---|---|---:|---:|---|
| Texto principal / canvas light | #1C2538 | #F7F6F2 | 14.16:1 | 4.5:1 | Atinge |
| Texto secundário / base light | #626875 | #FFFFFF | 5.59:1 | 4.5:1 | Atinge |
| Texto secundário / canvas light | #626875 | #F7F6F2 | 5.17:1 | 4.5:1 | Atinge |
| Texto secundário / inset light | #626875 | #EFEDE8 | 4.78:1 | 4.5:1 | Atinge |
| Texto principal / base dark | #F7F6F2 | #1C2538 | 14.16:1 | 4.5:1 | Atinge |
| Texto secundário / base dark | #B6BECC | #1C2538 | 8.19:1 | 4.5:1 | Atinge |
| Texto secundário / raised dark | #B6BECC | #293449 | 6.68:1 | 4.5:1 | Atinge |
| Ação primária light | #FFFFFF | #2944C8 | 7.62:1 | 4.5:1 | Atinge |
| Ação hover light | #FFFFFF | #2038AC | 9.45:1 | 4.5:1 | Atinge |
| Ação pressed light | #FFFFFF | #1D2D8F | 11.51:1 | 4.5:1 | Atinge |
| Ação primária dark | #121927 | #A5B4FF | 8.85:1 | 4.5:1 | Atinge |
| Ação hover dark | #121927 | #B8C4FF | 10.37:1 | 4.5:1 | Atinge |
| Ação pressed dark | #121927 | #90A4FF | 7.49:1 | 4.5:1 | Atinge |
| Borda de controle / base light | #828997 | #FFFFFF | 3.52:1 | 3:1 | Atinge |
| Borda de controle / inset light | #828997 | #EFEDE8 | 3.00:1 | 3:1 | Atinge |
| Borda de controle / base dark | #8492AB | #1C2538 | 4.87:1 | 3:1 | Atinge |
| Borda de controle / raised dark | #8492AB | #293449 | 3.97:1 | 3:1 | Atinge |
| Foco / base light | #2944C8 | #FFFFFF | 7.62:1 | 3:1 | Atinge |
| Foco / base dark | #B8C4FF | #1C2538 | 9.03:1 | 3:1 | Atinge |
| Success light | #006B55 | #E3F6EE | 5.78:1 | 4.5:1 | Atinge |
| Warning light | #8A4900 | #FFF1D8 | 6.21:1 | 4.5:1 | Atinge |
| Danger light | #AA2939 | #FDE9EC | 5.85:1 | 4.5:1 | Atinge |
| Info light | #2944C8 | #E8ECFC | 6.47:1 | 4.5:1 | Atinge |
| Success dark | #7AE1BC | #173D35 | 7.59:1 | 4.5:1 | Atinge |
| Warning dark | #FFD39A | #49351F | 8.30:1 | 4.5:1 | Atinge |
| Danger dark | #FFABB6 | #492A37 | 7.04:1 | 4.5:1 | Atinge |
| Info dark | #B8C4FF | #313D65 | 6.23:1 | 4.5:1 | Atinge |
| Ação destrutiva light | #FFFFFF | #A82436 | 7.07:1 | 4.5:1 | Atinge |
| Ação destrutiva dark | #121927 | #FFABB6 | 9.84:1 | 4.5:1 | Atinge |
| Jade com texto Ink | #1C2538 | #00A785 | 5.01:1 | 4.5:1 | Atinge |
| Orange com texto Ink | #1C2538 | #FF6500 | 5.19:1 | 4.5:1 | Atinge |
| Jade com texto branco (contraexemplo) | #FFFFFF | #00A785 | 3.06:1 | 4.5:1 | Não atinge |
| Orange com texto branco (contraexemplo) | #FFFFFF | #FF6500 | 2.95:1 | 4.5:1 | Não atinge |
| Indigo sobre Ink (contraexemplo) | #2944C8 | #1C2538 | 2.01:1 | 3:1 | Não atinge |
| Muted sobre Cloud (contraexemplo) | #A5A39E | #F7F6F2 | 2.33:1 | 4.5:1 | Não atinge |
| Jade / Orange (contraexemplo de distinção) | #00A785 | #FF6500 | 1.04:1 | 3:1 | Não atinge |

A borda sutil, hover sobre base, seleção sobre base, estados disabled e sombras não foram tratados como prova autossuficiente de distinção. O foco sobre uma superfície de ação da mesma cor requer separação por offset/contraste efetivo. Validar os demais pares no Lab, inclusive todas as combinações de estados, superfícies de marca, transparência, alto contraste e tema.
