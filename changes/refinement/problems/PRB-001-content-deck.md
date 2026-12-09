# Problem — Necessidades iniciais do Content Deck

## Visão e contexto

O Content Deck é um ambiente pessoal para organizar um repertório de referências e usá-lo para investigar, explorar e criar conteúdo digital. O produto também é um meio de investigar representação e classificação de conteúdos, composição e transformação de informações, arquitetura da escolha e interação humano-computador. O trabalho de humanos e futuros agentes de IA sobre o mesmo repertório é um eixo de investigação.

O scaffold do usuário apresenta cinco áreas. Workspace concentra o ambiente pessoal e a retomada de atividades. Library reúne e organiza o repertório. Lab acolhe investigação, exploração e escolhas. Studio atende criação, composição e transformação. Settings concentra preferências e controle do ambiente. Representação, manipulação, curadoria, preservação, eficiência e continuidade cognitiva atravessam essas áreas.

## Necessidades

### N01 Workspace

Concentrar as atividades em um ambiente pessoal consistente e organizado, com acesso às áreas, personalização, visualização de atividades recentes e retomada do trabalho entre atividades criativas.

### N02 Library

Adicionar referências de diferentes naturezas e formatos, visualizá-las, editá-las, pesquisá-las e filtrá-las. Preservar a origem, reunir referências em coleções e recuperá-las por características, assuntos e finalidades, inclusive por caminhos que dispensem uma hierarquia.

### N03 Representação e manipulação

Trabalhar com materiais completos e suas partes. Visualizar e editar, selecionar ou extrair trechos, registrar características, relacionar informações de fontes diferentes, combinar e reorganizar elementos, reutilizá-los em outros contextos e transformá-los em outras representações.

### N04 Lab

Iniciar investigações a partir de perguntas, ideias ou objetivos ainda abertos. Reunir referências, registrar observações, hipóteses e descobertas, explorar abordagens, desenvolver possibilidades com o repertório e preservar o trabalho para retomada ou uso posterior.

### N05 Escolha e curadoria

Montar conjuntos de referências para um objetivo, visualizar e comparar alternativas, combinar, selecionar ou descartar possibilidades, experimentar critérios e rever escolhas. Investigar como a apresentação das alternativas afeta a facilidade e a qualidade das escolhas.

### N06 Studio

Criar, editar, compor e transformar conteúdos de diferentes naturezas com contribuições originais e materiais do acervo. Combinar e reorganizar elementos, adaptar materiais para diferentes finalidades, organizar produções por projeto ou contexto, exportá-las e preservar seus vínculos com as fontes utilizadas.

O Studio é a página inicial da aplicação e a prioridade do primeiro recorte. Ele reúne listas de trabalho e dá acesso direto à criação, ao refinamento e à importação de conteúdos. Veja o [caso de uso do Studio](#caso-de-uso--studio-como-página-inicial).

### N07 Preservação e continuidade

Manter conteúdos e trabalhos sob controle do usuário. Recuperar atividades e materiais anteriores, preservar relações entre materiais, investigações e produções, importar e exportar informações, fazer backup e recuperar o acervo, evitando perdas involuntárias.

### N08 Eficiência de interação

Investigar o esforço físico, visual e cognitivo de operações frequentes. Examinar etapas, cliques, deslocamentos, aberturas e fechamentos de interfaces, edição direta, ações próximas ao conteúdo, operações em lote, atalhos e repetição. Avaliar cliques junto com tempo, erros, facilidade de descoberta e compreensão das ações.

### N09 Continuidade cognitiva e contextual

Investigar como preservar o contexto intelectual e criativo durante consulta, investigação, seleção, manipulação e criação. Examinar o trabalho com múltiplos conteúdos, navegação, visualização e organização espacial, seleção persistente, ações contextuais, densidade informacional e retomada do contexto durante a exploração de alternativas.

### N10 DeckJam UI

Usar a biblioteca oficial do ecossistema como base das interfaces e amadurecê-la com o uso real do produto. Reutilizar componentes oficiais, respeitar os fundamentos de design e preservar acessibilidade, consistência e previsibilidade. Identificar lacunas e padrões que sirvam a outros produtos, distinguindo-os de experiências específicas do Content Deck.

## Evidência inicial

- O scaffold fornecido pelo usuário em 9 de dezembro de 2026 é a fonte das necessidades e da divisão conceitual do produto.
- O checkout traz o pacote ADE, seus exemplos ilustrativos e pontos de partida para documentação e refinamento. A consulta ao repositório atual não encontrou código do Content Deck ou fluxos implementados. [README do repositório](../../../README.md) · [Documentação de engenharia](../../../docs/README.md)
- O usuário indicou o repositório oficial do DeckJam UI e a dependência `"@deckjam/ui": "git+https://github.com/ricardoadorno/ui.git#main"`. A consulta remota solicitou autenticação. O manifesto e os componentes disponíveis ainda precisam ser conferidos. [DeckJam UI](https://github.com/ricardoadorno/ui)

## Escopo da investigação

As dez necessidades do scaffold compõem o BATCH-001. A prioridade definida pelo usuário é abrir diretamente no Studio, escolher um conteúdo e chegar ao ponto de trabalho em um clique. A investigação também cobre a entrada de novos rascunhos pelo Studio. [Registro de batches](../../registry/batches.yaml)

## Caso de uso — Studio como página inicial

O [refinamento do primeiro recorte](#refinamento-do-primeiro-recorte) atualiza este cenário com as preferências explicitadas durante a exploração.

O usuário relata que pode perder mais tempo decidindo em qual rascunho mexer do que avançando no texto. Uma tela em branco e ações preparatórias como criar tags aumentam o esforço. Ao abrir a aplicação no Studio, ele quer identificar o que precisa criar, continuar ou refinar e abrir o conteúdo escolhido em um clique. A importação de novos conteúdos também deve estar disponível nessa tela.

A investigação inicial considerou três situações de trabalho para as listas.

- Cinco rascunhos recentes com prazo próximo. A ordem inicial entre eles fica a critério do design.
- Os conteúdos no estado de revisão.
- Os conteúdos com prazo a vencer nos próximos três dias.

O Studio vem com listas padrão. O usuário pode reordenar as listas e personalizar a ordenação, os tipos de conteúdo, os filtros e a quantidade de itens de cada lista. A aplicação guarda essas preferências para as próximas visitas. Tabelas são uma possibilidade de apresentação. A descrição e a especificação devem poder ser consultadas no Studio antes de abrir o item, com uma prévia sob demanda, como um tooltip, para manter as listas compactas. Para este recorte, o interesse imediato em referências é armazená-las, por exemplo texto e imagem.

### Página do conteúdo

Um clique em qualquer item abre sua página de detalhes, onde o usuário pode escrever e editar. A divisão desejada é de aproximadamente dois terços à esquerda, com título, descrição e corpo, e um terço à direita, com as demais informações do conteúdo, como metadados, configurações e frases. O conteúdo deve estar acessível em detalhe nessa página.

### Dados de negócio para importação e exportação

O ChatGPT ou outro agente externo prepara rascunhos para importação em JSONC e pode adiantar a classificação com tags e incluir prazos. A importação aproveita os dados recebidos, inclusive as datas fornecidas. Cada conteúdo tem um identificador único. Se o identificador ainda não existir, a importação adiciona o item selecionado ao acervo. Para identificadores existentes, a regra inicial de substituição foi refinada para [resolução de conflito na prévia](#library-e-troca-de-arquivos). As datas de criação e edição ficam em branco quando estiverem ausentes na importação e podem ser usadas nas listas. As datas de revisão e publicação seguem as [regras de estado](#criação-e-revisão-no-studio).

A exportação abre um modal com os conteúdos disponíveis em todo o acervo local. O usuário escolhe exatamente quais itens quer exportar e confirma no botão de exportação. O arquivo JSON contém apenas os itens selecionados, no padrão da aplicação.

| Informação | Sentido no cenário |
| --- | --- |
| Identificador único | Permite reconhecer o mesmo conteúdo em novas importações. |
| Título (`title`) | Identificação do conteúdo. |
| Descrição | Ideia geral do conteúdo, disponível antes de entrar no corpo. |
| Especificação | Orientação sobre o conteúdo a escrever, consultável no Studio antes da abertura do item. |
| Corpo (`body`) | O próprio conteúdo em elaboração. |
| Tags | Classificação que pode vir preenchida pelo agente externo. |
| Estado | Recebido na importação. Os estados iniciais são rascunho, revisão e concluído. |
| Data de vencimento | Prazo do conteúdo, usado para identificar vencimentos próximos. |
| Data de criação | Momento em que o conteúdo foi criado. |
| Data de edição | Momento da edição mais recente do conteúdo. |

O JSON Schema formal é um trabalho posterior de design, a partir dessas informações de negócio.

### Armazenamento local e salvamento

A primeira versão é uma aplicação web simples que roda com armazenamento no dispositivo, sem servidor de aplicação. O trabalho é salvo automaticamente durante a edição. O acervo e as preferências do Studio, incluindo a ordem das listas, os filtros e os limites de itens, ficam persistidos localmente.

### Necessidades de investigação do caso

- **Escolher e retomar.** Entender quais informações nas listas permitem escolher o próximo trabalho e o que precisa estar disponível ao abri-lo. N01, N05, N06, N08, N09.
- **Importar um ponto de partida.** Entender como os dados recebidos do agente externo são usados e como a importação e a exportação se encaixam no trabalho com conteúdos novos e existentes. N02, N03, N06, N07, N08.
- **Avaliar o percurso.** Observar quanto trabalho o usuário precisa fazer para localizar um conteúdo no Studio e chegar à ação pretendida. Avaliar os padrões da DeckJam UI quando a biblioteca estiver acessível. N08, N09, N10.

## Exploração da escolha no Studio

O relato de que escolher um rascunho pode tomar mais tempo do que escrever aponta para dois momentos a avaliar: decidir no Studio em qual item trabalhar e, com o item escolhido, começar a escrever. A descrição e a especificação consultáveis no Studio podem ajudar na decisão. A abertura em um clique encurta o caminho até o editor, onde o contexto disponível ainda pode influenciar a retomada.

Três hipóteses para comparar com um episódio real:

- **Prioridade entre tarefas.** O usuário hesita entre trabalhos urgentes, em revisão ou mexidos recentemente. As listas ajudam a encontrar esses candidatos. Quando os sinais apontam para itens diferentes, ainda é preciso decidir qual deles pesa mais naquela sessão.
- **Reconhecimento da intenção.** O usuário vê o título, mas precisa lembrar o que queria escrever ou o que esperava do conteúdo. A descrição e a especificação podem recuperar essa intenção enquanto os candidatos ainda estão à vista.
- **Retomada do ponto de trabalho.** O usuário reconhece o rascunho e seu objetivo, mas precisa descobrir de onde continuar. Nesse caso, importa identificar qual contexto da sessão anterior torna possível começar a escrever de novo.

### Foco e frequência de escrita

O usuário identifica o foco em um rascunho por vez como o principal atrito. Em momentos diferentes, encontrou rascunhos em excesso, nenhum rascunho ou rascunhos vagos demais para dar um ponto de partida. No Notion, a falta de prioridades prontas e o esforço de configuração e navegação dificultavam pausar e voltar ao trabalho. Para escolher uma ação no Studio, ele quer identificar rapidamente o que precisa fazer no conteúdo e quando. Um item com prazo para amanhã, por exemplo, deve permitir que ele reconheça a urgência e abra o item em um clique para revisá-lo. Na retomada, ele ainda não identificou contexto adicional da sessão anterior que precise ser recuperado.

O resultado desejado na primeira semana é escrever com mais frequência. A rotina que o usuário quer experimentar é explorar ideias diariamente com um agente fora do Content Deck, trazer as ideias para o Studio, preencher o rascunho e guardá-lo para revisar depois. A revisão faz parte da rotina desejada e dá importância aos estados e aos prazos. Quando não houver trabalho pendente, uma lista de concluídos pode tornar visível o progresso acumulado.

## Refinamento do primeiro recorte

O usuário quer começar com o Studio para escrita, uma Library básica para armazenar referências de texto e imagem, e importação e exportação de arquivos. As tags são compartilhadas entre áreas. A direção do Lab segue em aberto.

### Listas e prioridade no Studio

- O Studio abre com listas padrão e permite personalizá-las. O usuário indicou Revisão, Rascunhos, Concluídos e Geral para a abertura. Ele sugeriu começar com cinco itens nas listas do topo, permitir listas mais extensas abaixo, oferecer paginação e deixar a quantidade de itens configurável.
- Cada conteúdo aparece uma única vez no conjunto de listas. Quando for elegível em mais de uma, prevalece a primeira lista na ordem visual, lendo cada linha da esquerda para a direita e as linhas de cima para baixo. A posição das listas ajuda o usuário a expressar sua prioridade de trabalho.
- A paginação mantém cada item na sua lista prioritária. Numa lista com cinco itens por página, o sexto fica na segunda página dessa lista. A lista Geral exibe os itens que não foram atribuídos a listas anteriores, inclusive quando elas têm outras páginas.
- A descrição do rascunho e os prazos são os sinais mais importantes para escolher um item antes de abri-lo. A descrição resume a ideia que o agente externo ou o usuário quer desenvolver. No primeiro recorte, é o metadado curto usado para orientar a escolha, função atribuída à especificação na investigação inicial.
- A lista Revisão mostra a data de revisão de cada item de forma explícita e destaca os vencimentos nos próximos três dias.
- O clique em qualquer ponto da linha abre o conteúdo. Na listagem, a descrição aparece em um tooltip ao passar o ponteiro sobre a linha ou focar o link pelo teclado.
- As tabelas de Revisão, Concluídos e Rascunhos ficam visíveis ao abrir o Studio. O usuário confirmou que prefere vê-las diretamente, com a quantidade de itens por página definida nas listas.
- A área de busca ocupa uma linha inteira. Seu cabeçalho contém o campo de pesquisa e o botão Filtros, que mostra ou recolhe as opções. Os badges de estado funcionam como seleção única e os de tags como seleção múltipla. A pesquisa e os filtros operam sobre os itens que cabem na lista Geral pela regra de prioridade.

#### Proposta de ordem das listas

| Posição | Lista | O que ajuda a encontrar |
| --- | --- | --- |
| Superior esquerda | Revisão | Textos que pedem atenção, começando pelo prazo de revisão mais próximo. |
| Superior direita | Concluídos | Trabalhos finalizados, para reconhecer o progresso. |
| Segunda linha, largura inteira | Rascunhos | Textos para começar ou retomar, com os editados mais recentemente primeiro. |
| Terceira linha, largura inteira | Busca | Os demais conteúdos elegíveis pela regra de prioridade. |

O usuário confirmou a tabela de Rascunhos na largura inteira. As duas listas no topo começam com até cinco itens por página.

### Criação e revisão no Studio

- O usuário pode criar um conteúdo vazio, sem título, corpo, tags ou prazo. Pode criar vários itens assim, cada um reconhecido pelo seu próprio identificador.
- O Studio tem um único campo para o corpo do conteúdo. A descrição é um metadado separado, curto, legível e editável. Pode vir preenchida pelo agente externo para explicar a ideia além do título. O limite de caracteres da descrição deve constar no contrato e ainda está por definir.
- Título, descrição e corpo são editáveis diretamente, com espaçamento entre os blocos e sem bordas permanentes de formulário. Uma seta discreta no bloco de descrição permite recolhê-lo ou expandi-lo. O link para voltar ao Studio inclui uma seta de retorno.
- A coluna de metadados é mais estreita, com tipografia compacta. Um badge discreto acima do título indica o estado de sincronização do conteúdo, como sincronizado, em andamento ou com erro. A coluna mostra estado, contagem de caracteres do corpo e datas disponíveis, incluindo a de inclusão, revisão e publicação. O identificador continua sendo usado para reconhecer o item na importação.
- O bloco de tags mostra badges que permitem associar e desassociar tags do conteúdo. O botão `+`, no lado oposto ao título do bloco, abre um badge editável para criar e associar uma tag. Um duplo clique no badge existente permite editar seu nome no próprio lugar.
- Markdown segue como interesse para a escrita. Referências de imagem ficam na Library nesse recorte.
- O usuário muda o estado manualmente por ações diretas, com poucos cliques e sem um seletor. Ao concluir, quer uma confirmação perceptível da ação.
- Enviar para Revisão, Concluir e Reabrir para Revisão são botões que abrem diretamente o calendário, mantendo o botão visível e o campo de data oculto. Escolher a data aplica a ação correspondente.
- Concluir exige a data de publicação. Enquanto estiver concluído, o item tem uma data de publicação e o título, a descrição e o corpo ficam protegidos contra edição. As tags continuam editáveis.
- Reabrir exige uma nova data de revisão. Escolher essa data coloca o conteúdo em Revisão e remove a data de publicação.

### Library e troca de arquivos

- A função imediata da Library é guardar referências de texto e imagem. As tags usadas para referências e conteúdos pertencem ao mesmo conjunto, compartilhável com o Lab quando seu fluxo estiver definido.
- Na prévia da importação do Studio, apresentada em diálogo, o usuário seleciona os itens que quer importar e resolve conflitos de identificador antes de confirmar. O nome e a descrição bastam para identificar as versões na tela de conflito. Por item em conflito, o usuário pode manter a versão local ou substituí-la pela versão do arquivo.
- A resolução de conflito oferece um link para abrir o conteúdo local em outra aba, permitindo consultá-lo com a prévia aberta na aba original. Quando o conteúdo local está concluído, o usuário o reabre para Revisão na página do item antes de substituí-lo pela importação.
- A exportação do Studio também usa seleção explícita. O usuário confirmou a Library básica para referências de texto e imagem, com importação e exportação próprias.
- A Library apresenta as referências em um mural masonry, com cartões de várias alturas para visualizar textos e imagens juntos. Em telas maiores, o usuário indicou três ou quatro colunas.

## Necessidades de UX confirmadas no protótipo

O usuário encerrou o teste satisfeito com o primeiro recorte. O retorno reforça o objetivo de escolher um trabalho, retomar a escrita e mudar de estado com pouca navegação. A referência visual executável é [changes/refinement/experiments/prb-001-studio-prototipo.html](../experiments/prb-001-studio-prototipo.html).

- **Identificar o próximo trabalho assim que o Studio abre.** Revisão e Concluídos ficam lado a lado no topo. Rascunhos e Busca ocupam uma linha inteira cada. As três tabelas ficam visíveis, com paginação dentro de cada lista. Revisão mostra as datas e destaca os vencimentos dos próximos três dias. [Listas e prioridade no Studio](#listas-e-prioridade-no-studio)
- **Conferir a ideia e abrir o item em um clique.** A descrição aparece em um tooltip na linha, ao passar o ponteiro ou focar seu link. Toda a linha abre o conteúdo, inclusive as células de prazo ou estado. [Retorno sobre a grade do Studio](#retorno-sobre-a-grade-do-studio)
- **Pesquisar e combinar filtros sem ocupar a tela o tempo todo.** A busca usa o campo de pesquisa e o botão Filtros como cabeçalho. O botão mostra ou recolhe as opções. Os badges de estado têm seleção única e os de tags têm seleção múltipla. A pesquisa se aplica aos itens que sobraram após a atribuição às listas anteriores. Paginar uma lista preserva essa atribuição. [Listas e prioridade no Studio](#listas-e-prioridade-no-studio)
- **Começar e retomar a escrita diretamente.** Novo rascunho abre um conteúdo vazio. Título, descrição e corpo são editados na própria superfície de escrita, com espaçamento e sem bordas permanentes. A descrição pode ser recolhida por uma seta discreta. O retorno ao Studio fica explícito com texto e seta. [Criação e revisão no Studio](#criação-e-revisão-no-studio)
- **Consultar metadados e editar tags sem sair do conteúdo.** Uma coluna compacta reúne estado, datas disponíveis e contagem de caracteres do corpo. O identificador fica reservado à identificação do item. Acima da coluna, um badge discreto mostra a sincronização, inclusive andamento e erro. Um clique no badge de tag alterna a associação, dois cliques editam o nome e o `+` abre a criação de uma tag no próprio bloco. As tags continuam editáveis em conteúdos concluídos. [Criação e revisão no Studio](#criação-e-revisão-no-studio)
- **Escolher a data na própria ação.** Enviar para Revisão, Concluir e Reabrir para Revisão são botões que abrem diretamente o calendário, com o campo de data oculto. A data escolhida aplica a transição. Concluir pede a data de publicação e protege os campos de escrita. Reabrir pede uma nova data de revisão e remove a data de publicação. [Calendário direto e estado de sincronização](#calendário-direto-e-estado-de-sincronização)
- **Visualizar referências e conferir arquivos antes de confirmar.** A Library mostra referências de texto e imagem em um mural masonry, com cartões de alturas variadas e três ou quatro colunas em telas maiores. A prévia de importação abre em um diálogo para selecionar itens e resolver conflitos, mostrando nome e descrição. O link do item local abre outra aba para consulta. Um concluído é reaberto antes da substituição. A exportação também permite escolher os itens, e a Library tem seu próprio fluxo de troca de arquivos. [Library e troca de arquivos](#library-e-troca-de-arquivos)

O HTML usa dados fictícios, troca de arquivos simulada e estados de sincronização de exemplo. A janela de recência usada para popular as listas e a combinação por todas as tags marcadas são escolhas do experimento. O primeiro recorte prevê armazenamento no dispositivo. A forma de atualizar os estados do badge segue para detalhamento de engenharia. [Protótipo visual do Studio](#protótipo-visual-do-studio) · [Armazenamento local e salvamento](#armazenamento-local-e-salvamento)

## Protótipo visual do Studio

Experimento descartável em HTML para avaliar se o usuário consegue reconhecer o próximo trabalho e ir da lista à edição com pouco esforço. A primeira rodada comparou a grade 2 × 2, Revisão em largura total e Revisão com coluna lateral. A versão atual incorpora o retorno do usuário sobre a grade. O editor põe título, descrição e corpo à esquerda e metadados à direita. O arquivo inclui a Library e as prévias de importação e exportação. [Abrir protótipo HTML](../experiments/prb-001-studio-prototipo.html)

O exemplo expõe uma consequência da regra de prioridade. Se Revisão, Rascunhos e Concluídos cobrem todos os estados sem filtros, Geral fica vazia. Neste HTML, Rascunhos recebe os itens editados nos últimos sete dias e Concluídos recebe os publicados nos últimos 30 dias. Geral recebe os demais. Esses períodos permanecem fixos como dados da demonstração.

Foram conferidos no Chrome a distribuição das listas em desktop e tela estreita, a retenção do sexto item na segunda página, o acesso à descrição e ao editor, as transições com datas e a prévia com o link para o item local. Os dados são fictícios e as alterações ficam na memória de cada aba. A troca de arquivos usa uma simulação.

### Retorno sobre a grade do Studio

O usuário pediu Revisão e Concluídos na mesma linha, busca de largura inteira com filtros e descrição acessível só por tooltip na listagem. Cada linha é um único link, inclusive na célula do prazo ou do estado. Na busca, o protótipo usa texto e filtros de estado e tag como exemplo.

Foram conferidos no Chrome em desktop e tela estreita o tooltip pelo teclado, o clique na célula de prazo, a busca com e sem acentos e a combinação de filtros sem duplicar itens das listas de estado.

### Tabelas visíveis e mural da Library

Depois de experimentar a versão com listas recolhidas, o usuário preferiu as três tabelas sempre visíveis. Aprovou Rascunhos em largura inteira e o botão Novo rascunho. A Library passa a mostrar cartões de texto e imagem em masonry. O protótipo ajusta de quatro a uma coluna conforme a largura da tela, com alturas determinadas pelo conteúdo dos cartões.

Foram conferidos no Chrome as três tabelas visíveis, a criação de um rascunho vazio, a Library em quatro larguras e a seleção dos cartões do mural na prévia de exportação. As imagens de exemplo estão embutidas no HTML. [Clay Banks](https://unsplash.com/photos/open-notebook-with-pen-and-pencils-on-desk-n9AaeihA9HI) · [nedimshoots](https://unsplash.com/photos/a-person-writing-on-a-notebook-with-a-pen-6CQy1skIbRs) · [Leo Okuyama](https://unsplash.com/photos/books-on-shelves-in-a-modern-library-reading-area-kmVR1xWdSxs) · [Amanda Lawrence](https://unsplash.com/photos/an-open-notebook-sitting-on-top-of-a-desk-next-to-a-keyboard-gc3MKGke_9g)

### Badges e edição sem bordas

O usuário aprovou a abertura e o recolhimento dos filtros no botão, a importação em diálogo e o fluxo de novo rascunho. Pediu badges para estado e tags, uma área de escrita sem bordas permanentes, descrição recolhível, metadados compactos e acesso direto à data de Revisão. A versão atual do HTML retira o painel de opções da demonstração e permite editar as tags mesmo depois de concluir o conteúdo.

No protótipo, uma busca com várias tags selecionadas exige que o resultado tenha todas elas. O critério de combinação é uma escolha do exemplo. Foram conferidos no Chrome a seleção única de estado, as múltiplas tags, a criação e a remoção de tags em um concluído, a contagem em metadados e os fluxos de revisão, conclusão e reabertura.

### Calendário direto e estado de sincronização

O usuário estendeu o padrão do calendário direto para Concluir. O protótipo usa o calendário nativo nas três transições, com o botão sempre visível. O duplo clique abre a edição do nome da tag no próprio badge. Como demonstração de tag compartilhada, o HTML faz a renomeação refletir nos conteúdos, nos filtros e nas referências da Library. O badge de sincronização simula os estados sincronizado, sincronizando e erro com dados da demonstração.

Foi conferida no Chrome a abertura do calendário nativo para as três ações com o campo de data invisível. A edição de tags, as transições e o badge de sincronização foram exercitados em larguras de desktop e celular.

## Encaminhamento

O BATCH-001 registrou a investigação inicial. A exploração refinou o problema do BATCH-002 ao BATCH-006, tornou a organização visual testável no BATCH-007 e incorporou o retorno do usuário do BATCH-008 ao BATCH-011. O BATCH-012 reuniu as [necessidades de UX confirmadas no protótipo](#necessidades-de-ux-confirmadas-no-protótipo) para o Handoff do [primeiro recorte](#refinamento-do-primeiro-recorte) de Studio, Library e troca de arquivos. O limite de caracteres da descrição segue para detalhamento. O agente externo participa pela importação de arquivos. A colaboração com agentes dentro do Content Deck permanece como direção futura. [Registro de batches](../../registry/batches.yaml)

## Handoff do primeiro recorte

Os [requisitos do primeiro recorte](../requirements/REQ-001-primeiro-recorte-content-deck.md#intenção-e-recorte) consolidam as decisões de produto recuperadas neste problema. Cada Change tem um resultado que pode ser avaliado por si e traz as dependências necessárias para uso com o acervo real.

| Agrupamento de Handoff | Changes | Encaminhamento |
| --- | --- | --- |
| Rotina no Studio, BATCH-013 | [CHG-001 Escrita e revisão](../../CHG-001-escrita-e-revisao-studio/change.md#context) e [CHG-002 Escolha do próximo trabalho](../../CHG-002-escolha-no-studio/change.md#context) | Engenharia pode partir do acervo local, editor e transições. A escolha consome esses comportamentos. As regras padrão da busca e das listas ainda têm decisões de produto. |
| Arquivos do Studio, BATCH-014 | [CHG-003 Importação e exportação do Studio](../../CHG-003-arquivos-studio/change.md#context) | Engenharia recebe a troca seletiva e a resolução de conflitos. A substituição de concluídos depende da reabertura na página do item. |
| Repertório na Library, BATCH-015 | [CHG-004 Acervo básico de referências](../../CHG-004-referencias-library/change.md#context) | Engenharia pode estudar acervo e mural usando as tags compartilhadas. O fluxo de entrada e troca de referências ainda precisa de detalhamento de produto. |

Os períodos e a combinação de tags ensaiados no HTML são [hipóteses de demonstração](#necessidades-de-ux-confirmadas-no-protótipo). As [necessidades que seguem em exploração](../requirements/REQ-001-primeiro-recorte-content-deck.md#necessidades-que-seguem-em-exploração) ficam disponíveis para outros recortes. [Registro de batches](../../registry/batches.yaml)
