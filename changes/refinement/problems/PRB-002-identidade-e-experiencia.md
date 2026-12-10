# Problem — Identidade e experiência das telas

## N11 Identidade e experiência das telas

O usuário relata que as telas parecem feias, genéricas e com pouca identidade. Quer refiná-las para oferecer uma experiência de uso melhor e mais singular, respeitando a UI e seus componentes. O escopo indicado é Studio, incluindo o editor, e Library. A percepção é um relato do usuário; seus fatores específicos ainda não foram identificados.

## Contexto e evidências

- A [necessidade DeckJam UI](PRB-001-content-deck.md#n10-deckjam-ui) já estabelece a biblioteca oficial como base, incluindo consistência, acessibilidade e distinção entre padrões compartilháveis e experiências próprias do produto. A [stack](../../../docs/design/stack.md#fundação) identifica `@deckjam/ui` no workspace local.
- O primeiro recorte já tem [necessidades de UX confirmadas no protótipo](PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo), abrangendo escolha no Studio, escrita, Library e troca de arquivos. Essas decisões são contexto vigente; a insatisfação atual não identifica ainda quais devem ser revistas.
- A leitura do código mostra Studio, editor e Library como superfícies existentes; Studio e Library usam componentes da biblioteca e navegação textual entre áreas. O [estilo global](../../../apps/web/src/app/styles.css) importa os estilos da UI. Isso identifica pontos para investigação, sem demonstrar por si só a qualidade da experiência visual.

## Hipóteses e limites

- A composição, hierarquia visual e identidade entre as telas podem contribuir para a percepção de genericidade. São hipóteses apoiadas na leitura preliminar das imagens de teste abaixo, ainda sem exemplos específicos indicados pelo usuário.
- Usar os mesmos componentes pode permitir composições próprias ao produto; a extensão eventual da biblioteca ou mudança de componentes permanece em aberto. Nenhuma solução visual ou alteração de comportamento foi aprovada nesta investigação.
- Não há evidência nesta rodada de problemas específicos de acessibilidade, de usabilidade ou de satisfação de outros usuários.

## Questões em aberto

1. Quais aspectos parecem genéricos: organização, tipografia, cor, espaçamento, navegação, conteúdo ou outros? Há referências que expressem a identidade desejada?
2. Que tarefas e estados exigem maior destaque em cada superfície, e onde a apresentação atual dificulta compreendê-los ou concluí-los?
3. Como expressar criatividade sem prejudicar a concentração na escrita, a leitura das listas e a descoberta de referências?

## Recorte e direção indicados pelo usuário

O usuário escolheu uma personalidade **criativa e expressiva** para Studio, editor e Library e autorizou reconsiderar a composição das listas, do editor e do mural, preservando as tarefas e os comportamentos essenciais. Isso abre espaço para explorar alternativas, sem aprovar antecipadamente uma solução ou revogar requisitos específicos. Eventuais conflitos concretos com compromissos anteriores devem ser tratados por Handoff.

## Leitura preliminar das telas

A leitura usou os critérios de especificidade de produto, hierarquia e carga cognitiva do [Impeccable critique](../../../.agents/vendor/design-engineering/impeccable/skill/reference/critique.md). As imagens são referências de testes já existentes, com dados sintéticos e recortes de componentes, não uma avaliação integral da aplicação atual:

- **Studio:** a [captura das listas](../../../apps/web/tests/studio-selection.spec.ts-snapshots/studio-listas-iniciais-chromium-linux.png) mostra quatro regiões em superfícies muito semelhantes, tabelas e títulos discretos. A urgência aparece nos badges, mas a composição oferece pouca diferenciação visual entre escolher algo para revisão e consultar trabalhos concluídos. A possível consequência é uma tela que comunica estrutura de dados mais do que a intenção de retomar um trabalho; é uma interpretação, não uma dificuldade de uso comprovada.
- **Editor:** a [captura de conteúdo concluído](../../../apps/web/tests/studio-writing.spec.ts-snapshots/editor-concluido-chromium-linux.png) mostra a área de escrita ao lado de um cartão de metadados e ações. A superfície preserva espaço para o conteúdo, mas o título é visualmente discreto e o cartão lateral se destaca mais como componente separado. Cabe investigar se a hierarquia apoia a escrita e a percepção de estado nos diferentes momentos da edição; a imagem retrata apenas conteúdo concluído.
- **Library:** a [captura do mural](../../../apps/web/tests/library-flow.spec.ts-snapshots/library-mural-desktop-chromium-linux.png) mostra cartões semelhantes para referências de texto e imagem, em alturas variadas. Isso expõe o conteúdo, mas deixa em aberto como o mural pode ter personalidade e facilitar descoberta quando o repertório crescer; a imagem apresenta apenas três referências.

As imagens estão no checkout e são usadas pelos testes visuais correspondentes. A aplicação foi iniciada localmente, mas a primeira tentativa de abrir Chromium falhou por falta de `libglib`; com bibliotecas temporárias disponíveis, a captura saiu sem texto confiável e o navegador encerrou ao entrar no editor. Portanto, não houve inspeção visual ao vivo confiável, comparação responsiva ou comprovação de defeitos de acessibilidade nesta rodada. Os exemplos não demonstram satisfação real nem equivalem a uma auditoria completa.

## Encaminhamento

Exploração pode testar alternativas criativas e expressivas para Studio, editor e Library com a DeckJam UI, preservando as tarefas e os comportamentos essenciais e evidenciando decisões anteriores que cada alternativa afete. Complementar a observação em navegador e estados representativos antes de concluir sobre a experiência. Alterações materiais nos compromissos de produto devem voltar à responsabilidade de Handoff. Não há solução ou escopo de implementação aprovado.


## Exploração — histórias e tensões da experiência

As histórias abaixo sintetizam intenções e necessidades já registradas; são lentes para exploração, não novos requisitos aprovados. Fontes: [visão e necessidades N02, N05–N10](PRB-001-content-deck.md#necessidades), [UX confirmada](PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo) e [primeiro recorte](../requirements/REQ-001-primeiro-recorte-content-deck.md#intenção-e-recorte).

| Momento | História de uso | Tensão de design a explorar | Mudança relacionada |
| --- | --- | --- | --- |
| Retomar | Ao abrir o Studio, quero reconhecer o próximo trabalho e o que merece revisão, para voltar a criar sem reconstruir meu contexto. | Diferenciar urgência, continuidade e histórico sem esconder listas ou transformar a página em um painel genérico. | [CHG-002](../../CHG-002-escolha-no-studio/change.md#context) |
| Escrever | Ao abrir ou criar um rascunho, quero entrar na escrita imediatamente e perceber que meu texto foi guardado, sem perder concentração. | Dar protagonismo ao texto e tornar pendência, erro e salvamento compreensíveis sem competir com a escrita. | [CHG-001](../../CHG-001-escrita-e-revisao-studio/change.md#context) |
| Evoluir | Ao revisar, concluir ou reabrir um conteúdo, quero entender seu estado e agir com a data apropriada, mantendo acesso às tags. | Tornar a mudança de estado clara sem confundir uma data futura com uma conclusão futura. | [CHG-001](../../CHG-001-escrita-e-revisao-studio/change.md#context) |
| Descobrir | Ao percorrer a Library, quero reconhecer textos e imagens como um repertório pessoal, de modo que o próprio material me ajude a reencontrar uma referência. | Dar espaço às diferenças entre conteúdos sem sacrificar leitura, ordem de foco e uso em telas estreitas. Pesquisa, coleções e curadoria avançada são necessidades futuras, não funcionalidades aprovadas neste recorte. | [CHG-004](../../CHG-004-referencias-library/change.md#context) |
| Trazer e levar | Ao importar conteúdo ou referências, quero conferir o que vai entrar e resolver conflitos; ao exportar, escolher exatamente o que vai sair. | Apresentar operações ocasionais e consequências com clareza, sem dominarem o espaço criativo. | [CHG-003](../../CHG-003-arquivos-studio/change.md#context) · [CHG-004](../../CHG-004-referencias-library/change.md#context) |

## Exploração — direções alternativas

As direções são hipóteses de composição para as mesmas jornadas. Usam DeckJam UI como base e não alteram, por si, lógica de negócio ou requisitos. Não foram prototipadas nem validadas com usuários.

### A — Mesa editorial

Studio como uma mesa de trabalho editorial: títulos de seção mais expressivos, ritmo e espaçamento distintos para revisão, rascunhos e concluídos, com prazo e título como pontos de leitura. No editor, título e corpo formam a peça principal; metadados compactos acompanham sem disputar atenção. Na Library, texto e imagem recebem tratamentos proporcionais ao seu conteúdo, mantendo o mural. Identidade vem da hierarquia, tipografia e composição, apoiadas nos tokens oficiais.

- **Potencial:** diferencia as tarefas mantendo controles familiares e uma passagem natural entre escolha, escrita e repertório.
- **Custo e risco:** uma composição discreta demais pode continuar genérica; se a ênfase em uma seção crescer, outras podem perder legibilidade. Avaliar acervo vazio e extenso, e temas claro e escuro.

### B — Caderno de criação

Studio como caderno de trabalhos em andamento: cabeçalhos e agrupamentos evocam páginas e anotações, com uma linguagem visual compartilhada pelo editor e pelo mural. Conteúdo e estados usam enquadramentos, divisórias e pequenas marcas gráficas para comunicar contexto; o editor permanece uma folha de escrita direta. Na Library, os próprios trechos e imagens são o elemento visual predominante.

- **Potencial:** pode criar uma assinatura mais memorável e ligar criação e repertório ao uso pessoal do produto.
- **Custo e risco:** metáforas de papel, ornamentos ou texturas podem cansar na escrita e confundir estados; testar se a linguagem continua funcional em listas densas e sem depender só de cor.

### C — Estúdio por momentos

Organizar a expressão visual em torno dos momentos retomar, escrever e reunir referências: Studio enfatiza o sinal de revisão e a retomada; editor reduz a presença da interface ao conteúdo e ao estado de salvamento; Library dá ao material uma composição mais visual. A identidade é consistente, mas a densidade e o destaque mudam conforme a tarefa.

- **Potencial:** responde à intenção de cada superfície e reserva expressividade para os momentos de escolha e descoberta.
- **Custo e risco:** diferenças excessivas podem fragmentar o produto; se a ênfase sugerir uma nova ordem, ocultar listas ou mudar sua atribuição, conflita com compromissos atuais e exige Handoff.

### Comparação e recomendação para experimento

| Critério | A — Mesa editorial | B — Caderno de criação | C — Estúdio por momentos |
| --- | --- | --- | --- |
| Identidade esperada | Editorial, contida | Tátil e mais expressiva | Centrada nas tarefas |
| Facilidade de preservar padrões atuais | Alta, a confirmar no desenho | Média: a metáfora precisa caber nos componentes | Média: hierarquia por momento pode tensionar a organização atual |
| Risco principal | Expressividade insuficiente | Decoração prejudicar concentração | Fragmentação ou mudança implícita de prioridades |

**Recomendação exploratória:** começar comparando A e B nos três momentos com conteúdo idêntico; usar C como princípio de variação de densidade entre superfícies, sem presumir que é um compromisso. Um experimento deve mostrar pelo menos Studio com itens e vazio, editor em escrita e concluído com estados de salvamento, e Library com textos e imagens em desktop e 320 px. Incluir um caso com muitos itens e títulos longos. Observar legibilidade, clareza de ações e estados, navegação por teclado e continuidade entre telas; o julgamento do autor não comprova preferência ou satisfação de outras pessoas.

## Exploração — compromissos e perguntas para decisão

- **Studio:** a composição visual pode ser explorada, mas [ESCOLHA-01 a 05](../requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-das-listas-e-da-busca) registra ordem, disposição, tabelas visíveis, atribuição sem duplicatas, paginação e busca restrita à Geral. Uma proposta que altere qualquer um desses pontos deve explicitar o conflito para Handoff; a autorização para recompor não revogou automaticamente esses requisitos. A ambiguidade de padrões de ordenação, elegibilidade, múltiplas tags e vencidos está nas [pendências](../requirements/REQ-001-primeiro-recorte-content-deck.md#pendências-das-listas-e-da-busca).
- **Editor:** preservar edição direta, descrição recolhível, metadados, salvamento e erro, calendário direto, proteção de concluídos e tags editáveis conforme [ESC-01 a 04](../requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor), além das [diretrizes posteriores](../../CHG-001-escrita-e-revisao-studio/change.md#diretrizes-de-produto-para-o-editor) sobre Markdown e data de publicação. Alterações materiais retornam a Handoff.
- **Library:** manter texto e imagem, tags compartilhadas, mural masonry e três ou quatro colunas em telas maiores conforme [LIB-01 e LIB-02](../requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-da-library); mudanças na estrutura ou na navegação do mural devem considerar [ordem de leitura e foco](../../../docs/flows/primeiro-recorte.md#entrada-e-mural-da-library).
- **Arquivos:** manter seleção explícita, prévia, resolução de conflitos e proteção de concluídos nos [arquivos do Studio](../requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-dos-arquivos-do-studio); a Library conserva seu fluxo próprio.
- **Escolhas para o usuário:** prefere uma linguagem mais editorial e tipográfica ou uma identidade mais tátil de caderno? Que superfície deve receber a primeira comparação visual? As respostas orientam um experimento, não aprovam automaticamente implementação.

## Exploração — evidência e encaminhamento

A análise se apoia no relato do usuário, nos registros e nas capturas de teste descritas em [Leitura preliminar das telas](#leitura-preliminar-das-telas), complementados pela leitura de componentes atuais e dos requisitos. Não houve nova avaliação visual ao vivo, protótipo ou teste com usuários nesta exploração. As capturas não são evidência suficiente para atribuir causas definitivas à insatisfação.

CHG-001, CHG-002 e CHG-003 têm avaliações Accepted nas árvores de revalidação indicadas nos respectivos registros; CHG-004 tem Accepted para LIB-01 e LIB-02. A publicação dessas avaliações permanece pendente. CHG-005 permanece Blocked pela falta de execução hospedada de CI vinculada à revisão avaliada. Esses estados não aprovam o redesenho e devem ser conferidos na fonte antes de qualquer operação dependente. As pendências históricas dos Requirements precisam ser confrontadas com decisões posteriores antes de serem tratadas como decisões ainda abertas.

Próxima responsabilidade recomendada: continuar Exploração com comparação visual e estados representativos; depois, Handoff para consolidar a direção escolhida e encaminhar qualquer revisão de compromisso. Engenharia avalia a composição e eventuais lacunas da DeckJam UI quando houver direção suficiente. A adaptação ADE de brainstorming foi consultada; o original upstream indicado em seu SOURCE.md não está incluído nem foi verificado. Foram consultados princípios compatíveis de Impeccable shape e operate diretamente nos arquivos locais, sem executar o launcher ou assumir seu fluxo de confirmação como substituto da autoridade ADE.

## Experimento — comparação de telas A e B

[**Abrir o protótipo comparativo**](../experiments/prb-002-direcoes.html). Experimento independente com dados fictícios, sem gravar no acervo. A barra superior alterna Mesa editorial e Caderno de criação, além de mostrar estados vazios; a navegação permite percorrer Studio, editor e Library. A mesma amostra é usada nas duas direções. O editor permite experimentar a aparência de escrita e do estado concluído; as edições ficam apenas na memória da página durante a navegação e são descartadas ao recarregar.

**Pergunta de pesquisa:** qual linguagem ajuda a reconhecer o próximo trabalho, escrever com concentração e perceber a Library como repertório próprio, mantendo unidade entre telas? Comparar hierarquia, personalidade, clareza de ações e estados, legibilidade e continuidade; pedir razões e exemplos concretos, sem tratar a preferência como evidência de desempenho.

**Limites:** o HTML é uma simulação visual com estilos inspirados em cores da DeckJam UI, não usa seus componentes React nem comprova conformidade com seu sistema; Engenharia e Executor devem avaliar viabilidade e componentes oficiais antes de qualquer materialização. Importação, exportação, tags, filtros, salvamento e datas são ilustrativos; concluir e reabrir trocam apenas o estado exibido. As descrições estão visíveis nas linhas, diferindo do tooltip registrado em ESCOLHA-03, como possibilidade a discutir, não revisão aprovada. Não representa paginação, edição de Markdown, falhas reais ou todos os estados; não serve para testar esses comportamentos. As imagens abstratas são fictícias.

**Verificação:** o JavaScript embutido passou em verificação de sintaxe com Node. A tentativa de abrir o Chromium encontrou ausência de `libcups.so.2`; nova tentativa com bibliotecas temporárias não concluiu. Portanto não há evidência de renderização, navegação real, responsividade ou acessibilidade verificadas nesta rodada. O original upstream indicado pela adaptação ADE prototype não está incluído nem foi verificado. A próxima etapa é abrir o arquivo em navegador funcional e conduzir a comparação, incluindo celular, conteúdo extenso, erro de salvamento e outros estados em uma iteração posterior. Os resultados de preferência e quaisquer mudanças de compromisso devem voltar a Handoff; o protótipo não é implementação aprovada.

### Correção de renderização

O navegador relatou `Identifier 'top' has already been declared`: a declaração global do protótipo colidia com `window.top`, impedindo a execução e deixando a página vazia. A função foi renomeada. O Chromium headless carregou o arquivo via servidor local, executou o JavaScript e produziu uma captura do Studio com conteúdo; essa verificação não cobre as interações nem todos os estados. Uma tentativa de jornada automatizada não concluiu neste ambiente. O servidor temporário permite abrir `http://localhost:8765/prb-002-direcoes.html` enquanto estiver ativo.

## Feedback — mesa editorial e refinamento visual

O usuário experimentou o protótipo e escolheu **Mesa editorial** como direção a desenvolver. Relatou que ela melhora a interface e comunica bem a intenção; considerou o sidebar adequado e apreciou os indicadores discretos de conteúdos para revisão e rascunhos em andamento. Esse retorno é evidência da preferência expressa pelo usuário nesta exploração, não de resultados de uma pesquisa com outros usuários nem de aprovação automática de implementação.

### Identidade, cor e badges

- A interface deve respeitar a paleta do design system e usar as variações principais das suas três cores de marca. A [fonte da Deck UI](../../../packages/@deckjam/ui/DESIGN.md#cores-e-superfícies) identifica Electric Indigo, Digital Jade e Electric Orange no nível 500: respectivamente `#2944c8`, `#00a785` e `#ff6500`. O pedido é por maior presença de cor, especialmente nos badges, sem perder a identidade do sistema.
- O usuário quer tags e badges mais intensos e uma borda com personalidade, inclusive nas tags do editor, onde sentiu falta desse tratamento. O protótipo testa cápsulas com contorno e três cores; a forma final exata da borda é uma interpretação exploratória, pois não havia imagem ou componente específico identificado no feedback. A [implementação atual de Badge](../../../packages/@deckjam/ui/src/components/ui/badge.tsx) já usa formato arredondado e variantes; verificar a melhor composição com a biblioteca antes de qualquer mudança compartilhada. Uma alteração na própria UI é uma oportunidade a avaliar com Engenharia, não uma modificação autorizada implicitamente nesta exploração.
- No experimento, o texto pequeno sobre jade e laranja usa Ink escuro, conforme a orientação do sistema. Cores de marca em etiquetas de assunto são ilustrativas: não representam uma classificação de dados estabelecida. Estados precisam conservar indicação textual e contraste verificável.

### Hierarquia e escrita

- Remover subtítulos das aberturas e manter somente o título; retirar também breadcrumbs e os pequenos títulos em caixa alta acima dos títulos. Preservar o sidebar, com que o usuário está satisfeito.
- Dar mais espaço e destaque ao conteúdo: aproximar título e descrição do topo e aumentar a área de escrita. A descrição deve ficar imediatamente abaixo do título, discreta e sem uma seta permanente.
- A descrição continua recolhível por um pequeno botão discreto. A preferência relatada é que apareça ao passar o ponteiro; o experimento também o revela no foco de teclado, em toque e enquanto a descrição está oculta, para manter a ação descobrível e utilizável nesses contextos. Essa adaptação deve ser examinada com o usuário.
- Título, descrição e corpo não devem ganhar uma borda forte ao serem selecionados. O protótipo explora contorno sutil arredondado no foco, mantendo um indicador visível para teclado; a adequação de contraste e a experiência real ainda requerem avaliação.

### O que mudou no experimento e o que observar

A [Mesa editorial atualizada](../experiments/prb-002-direcoes.html) aplica esses ajustes em Studio, editor e Library, preserva o comparador e mantém os indicadores de revisão e rascunhos. O protótipo também conserva as edições temporárias ao recolher a descrição e navegar entre telas, sem persistência após recarga. As cores e bordas são uma simulação em CSS, não a implementação dos componentes oficiais. A descrição recolhível sem seta permanente diverge do detalhe literal de [ESC-01](../requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor); a escolha e suas consequências devem retornar a Handoff para reconciliação, sem sobrescrever o requisito aqui. O uso de badges mais coloridos na UI compartilhada deve retornar a Engenharia.

Para a próxima conversa, observar se a intensidade e a borda dos badges correspondem à referência pretendida, se a descrição continua fácil de descobrir ao ficar recolhida e se os três tons distinguem conteúdos sem sugerir significados que não existem. Avaliar também o editor com texto longo, erro de salvamento, modo escuro e teclado em tela estreita. Não houve pesquisa com outras pessoas nem verificação integral de acessibilidade nesta rodada.

**Verificação desta iteração:** Chromium headless renderizou o Studio atualizado; uma sondagem no navegador verificou abertura do editor, descrição abaixo do título, ocultação, retorno de foco ao controle, reabertura, navegação para Library e alternância de direções. Essas verificações não comprovam adequação visual em todas as telas, contraste final ou comportamento de produção.

### Feedback — proximidade entre título, descrição e conteúdo

O usuário confirmou que a Mesa editorial refinada está alinhada ao que espera e considerou a interface bonita e interessante. Pediu menos espaço abaixo do título e da descrição, aproximando os dois campos do topo e fazendo o texto começar mais perto do nível de “Sobre este conteúdo”, na coluna lateral. No protótipo, os campos de título e descrição começam com uma linha e crescem com o texto; os intervalos foram reduzidos, preservando a possibilidade de títulos e descrições longos. A posição exata do conteúdo continua dependente da altura real desses campos.

O usuário também esclareceu que o Executor pode alterar o design system se necessário para materializar o resultado. Isso autoriza considerar ajustes na biblioteca no trabalho de implementação correspondente, mas não decide antecipadamente que toda composição do produto deve virar componente compartilhado. Encaminhar a Engenharia a avaliação da borda e cores de badges, variantes públicas e impacto em outros produtos; Handoff deve reconciliar o detalhe de descrição recolhível com ESC-01. Executor poderá aplicar as mudanças no escopo que vier a ser definido, com as validações proporcionais da UI e do produto.

**Verificação:** em Chromium headless a amostra do editor renderizou com 2 px entre os limites dos campos de título e descrição e 8 px entre descrição e corpo, na janela de 1280 px. A descrição de uma linha ocupou 25 px; a altura se ajusta ao conteúdo. Estes valores são evidência do experimento, não tokens ou requisitos definitivos de produção.

### Feedback — navegação e conclusão da exploração

O usuário se declarou satisfeito e pediu para subir mais o título do editor, retirar o botão de retorno ao Studio e o rótulo “Seu espaço” do sidebar, mantendo Revisão e Concluídos nas posições atuais. O experimento foi atualizado: a navegação para o Studio permanece disponível no sidebar. Em Chromium headless foi verificado que o editor abre sem o botão de retorno ou o rótulo, que o controle Studio da barra lateral funciona e que as seções Revisão e Concluídos continuam presentes.

A remoção do retorno explícito com texto e seta diverge de [ESC-01](../requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor); Handoff deve reconciliar o requisito com a escolha do usuário e Engenharia deve preservar a gravação pendente ao navegar pelo sidebar, conforme o [fluxo de escrita](../../../docs/flows/primeiro-recorte.md#escrita-local-e-transições). A confirmação do usuário conclui esta exploração visual, sem equivaler a implementação ou validação de produção.

## Investigação — divergências da Mesa editorial implementada

O usuário questionou a fidelidade da primeira implementação, especialmente tags, painel lateral, nomes e intensidade das cores. Em 10 de dezembro de 2026, comparei as telas renderizadas a 1280 × 900 com o experimento, usando uma base local de exemplo criada para a inspeção. As capturas são evidência localizada, não pesquisa com usuários ou validação independente. A Library observada tinha duas referências textuais; o protótipo usa conteúdo e imagens fictícios.

1. **Cor e bordas:** o experimento explora índigo, jade e laranja saturados com contorno escuro e filete interno. Na implementação, tags associadas do editor e da Library usam a mesma variante índigo; contadores, linhas e cabeçalhos também perderam os acentos de cor. A regra local usa `currentColor` na borda; em uma tag associada inspecionada, isso resultou em borda branca, não no contorno escuro do estudo. [Editor atual](../evidence/PRB-002-auditoria/02-editor.png) · [editor do estudo](../evidence/PRB-002-auditoria/05-prototipo-editor.png) · [Library atual](../evidence/PRB-002-auditoria/03-library.png) · [Library do estudo](../evidence/PRB-002-auditoria/06-prototipo-library.png)
2. **Editor:** o estudo reúne estado, datas, tags e próximo passo em uma coluna lateral leve com linha superior. A implementação mantém um cartão branco com título “Metadados”, botão de transição e tags separadas abaixo de uma área de escrita alta. A divisão reduz a leitura de conjunto e afasta as tags da coluna. As datas e as transições reais precisam continuar disponíveis. [Comparação do editor](../evidence/PRB-002-auditoria/02-editor.png)
3. **Título e descrição:** apesar de legíveis e editáveis, o botão “Descrição” ocupa uma linha inteira entre os campos; o estudo coloca o controle pequeno junto à descrição. O objetivo de aproximar os campos e permitir descobrir o controle por ponteiro, teclado e toque não está visualmente bem traduzido. As alças de redimensionamento também aparecem nos campos. [Editor atual](../evidence/PRB-002-auditoria/02-editor.png) · [estudo](../evidence/PRB-002-auditoria/05-prototipo-editor.png)
4. **Studio:** a estrutura geral e a ordem inicial foram mantidas, mas títulos de seção, linhas, indicadores e badges não reproduzem o ritmo e a distribuição de cores da referência. As datas e estados aparecem em colunas de tabela, muitas vezes como texto simples; cabeçalhos e linha superior escura dão uma aparência mais técnica. O estudo mostra títulos e subtítulos de linha distintos, mas a descrição visível não foi aprovada e o tooltip permanece obrigatório. [Studio atual](../evidence/PRB-002-auditoria/01-studio.png) · [estudo](../evidence/PRB-002-auditoria/04-prototipo-studio.png)
5. **Library e nomes:** a página atual usa “Library”, sem o cabeçalho editorial “Seu repertório.” e o resumo de referências do estudo; seus cartões repetem a mesma tag índigo. As capturas de exemplo não comparam o mural de imagens. “Studio”, “Library” e “Metadados” são rótulos atuais; os nomes do protótipo são referência para discussão, não aprovação automática para renomear. [Library atual](../evidence/PRB-002-auditoria/03-library.png) · [estudo](../evidence/PRB-002-auditoria/06-prototipo-library.png)

A primeira execução verificou sobretudo comportamento e capturas isoladas; ela não comparou sistematicamente as três telas lado a lado antes de registrar o resultado. A revisão visual acima mostra que passar testes e atualizar imagens não estabeleceu fidelidade à direção. Próximo passo recomendado: retornar a CHG-006 ao Executor para aproximar composição, hierarquia e tratamento de cor dentro dos compromissos existentes; encaminhar a Handoff qualquer mudança material de nome ou significado, e a Engenharia uma eventual decisão compartilhada da DeckJam UI. Reavaliar contraste, estados, temas e interações após mudanças. A divergência previamente registrada sobre o fluxo técnico segue para Engenharia.
