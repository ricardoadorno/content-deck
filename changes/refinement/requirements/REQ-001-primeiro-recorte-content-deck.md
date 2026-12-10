# Requirements — Primeiro recorte do Content Deck

## Intenção e recorte

O Studio é a página inicial. O usuário quer escrever com mais frequência e experimentar a rotina de explorar ideias com um agente externo, trazer rascunhos para o Studio, escrever e voltar para revisar. A Library guarda referências de texto e imagem. Cada área tem seu próprio fluxo de arquivos. [Foco e frequência de escrita](../problems/PRB-001-content-deck.md#foco-e-frequência-de-escrita) · [Refinamento do primeiro recorte](../problems/PRB-001-content-deck.md#refinamento-do-primeiro-recorte)

## Compromissos compartilhados

- A primeira versão é web, mantém o acervo e as preferências no dispositivo e funciona sem servidor de aplicação. Cada conteúdo tem um identificador único e estável, usado também para reconhecê-lo em importações. As datas de criação e edição fornecidas pelo arquivo são preservadas e ficam em branco quando ausentes na importação. [Armazenamento local e salvamento](../problems/PRB-001-content-deck.md#armazenamento-local-e-salvamento) · [Dados de negócio para importação e exportação](../problems/PRB-001-content-deck.md#dados-de-negócio-para-importação-e-exportação)
- Studio e Library usam o mesmo conjunto de tags. Uma tag renomeada deve ser reconhecida pelo novo nome onde é usada, inclusive nos filtros, sem perder suas associações. O editor é a primeira superfície com ações explícitas de criação, associação e renomeação. [Criação e revisão no Studio](../problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Calendário direto e estado de sincronização](../problems/PRB-001-content-deck.md#calendário-direto-e-estado-de-sincronização)
- A base visual pretendida é a biblioteca oficial DeckJam UI. Confirmar acesso e componentes disponíveis em Engenharia. A aprovação visual do protótipo sustenta os comportamentos abaixo. [N10 DeckJam UI](../problems/PRB-001-content-deck.md#n10-deckjam-ui) · [Necessidades de UX confirmadas no protótipo](../problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo)

## Escrever e revisar no Studio

[CHG-001](../../CHG-001-escrita-e-revisao-studio/change.md#context) · [Criação e revisão no Studio](../problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Calendário direto e estado de sincronização](../problems/PRB-001-content-deck.md#calendário-direto-e-estado-de-sincronização)

### Comportamento do editor

- **ESC-01** Novo rascunho abre diretamente um item vazio, que pode existir sem título, corpo, tags ou prazo. Título, descrição curta e corpo têm edição direta, em blocos espaçados e sem bordas permanentes. O corpo tem um único campo. A descrição pode ser recolhida por um controle pequeno e discreto, utilizável por teclado e toque, sem seta permanente. A navegação ao Studio ocorre pela barra lateral, sem botão de retorno dedicado. Antes de sair pelo sidebar, as alterações pendentes são gravadas; se a gravação falhar, a pessoa e o texto permanecem no editor. [Reconciliação e escopo](REQ-002-mesa-editorial.md#reconciliação-de-compromissos)
- **ESC-02** O editor salva automaticamente. A coluna compacta de metadados mostra estado, contagem de caracteres do corpo e as datas disponíveis, inclusive inclusão, revisão e publicação. Acima da coluna, um badge discreto informa o andamento, sucesso ou erro do salvamento local.
- **ESC-03** O bloco de tags permite associar ou desassociar com um clique no badge, criar e associar com `+` e renomear com duplo clique no próprio badge. Em Concluído, título, descrição e corpo ficam protegidos contra edição, e as tags continuam editáveis.
- **ESC-04** Enviar para Revisão, Concluir e Reabrir para Revisão abrem o calendário diretamente, mantendo o botão visível e o campo de data oculto. A escolha da data aplica a ação. Concluir exige data de publicação e confirmação perceptível da conclusão. Reabrir exige nova data de revisão e remove a data de publicação.

### Aceitação do editor

- Criar dois rascunhos vazios gera dois itens distintos. Uma edição salva reaparece ao recarregar e reabrir o item.
- Os três botões abrem o calendário sem etapa intermediária. Concluir com data protege os campos de escrita e mantém as tags editáveis. Reabrir com outra data retorna a Revisão, limpa a publicação e libera a escrita.
- Criar e associar uma tag a partir do editor, alternar a associação e renomear uma tag existente produzem o resultado correspondente no conteúdo e nos demais locais onde a mesma tag aparece.

### Pendências do editor

O limite da descrição segue para detalhamento do contrato e confirmação se afetar o uso. Engenharia define como o salvamento local alimenta o badge. Markdown permanece como interesse de escrita e requer decisão de produto se houver intenção de incluí-lo como comportamento próprio deste recorte.

## Escolher trabalho no Studio

[CHG-002](../../CHG-002-escolha-no-studio/change.md#context) · [Listas e prioridade no Studio](../problems/PRB-001-content-deck.md#listas-e-prioridade-no-studio) · [Proposta de ordem das listas](../problems/PRB-001-content-deck.md#proposta-de-ordem-das-listas) · [Necessidades de UX confirmadas no protótipo](../problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo)

### Comportamento das listas e da busca

A descrição visível nas linhas do experimento diverge de ESCOLHA-03 e não foi aprovada como revisão; consultar [reconciliação](REQ-002-mesa-editorial.md#reconciliação-de-compromissos) antes de alterar esse comportamento.

- **ESCOLHA-01** Na abertura, Revisão e Concluídos ficam lado a lado no topo, com até cinco itens por página inicialmente. Rascunhos e Busca ocupam uma linha inteira cada. As três tabelas ficam visíveis. Revisão mostra a data de revisão e destaca os vencimentos dos próximos três dias.
- **ESCOLHA-02** Cada item pertence à primeira lista elegível na ordem visual, da esquerda para a direita e de cima para baixo. A paginação é interna a cada lista e acontece depois da atribuição. A lista Geral reúne os itens que restam após a atribuição às listas anteriores.
- **ESCOLHA-03** Toda a linha abre o item em um clique, inclusive suas células de prazo e estado. A descrição é o metadado curto para orientar a escolha e fica disponível por tooltip com ponteiro ou foco de teclado no link. [Retorno sobre a grade do Studio](../problems/PRB-001-content-deck.md#retorno-sobre-a-grade-do-studio)
- **ESCOLHA-04** A Busca é a superfície da lista Geral. O campo de pesquisa e o botão Filtros formam seu cabeçalho. O botão recolhe ou revela os filtros. Os badges permitem selecionar um estado e múltiplas tags, com pesquisa e filtros aplicados aos itens da Geral.
- **ESCOLHA-05** O usuário pode configurar a ordem das listas, a ordenação, os tipos, os filtros e os limites de itens de cada lista. O Studio recupera as preferências locais nas próximas visitas. As opções concretas precisam refletir os tipos efetivamente definidos. [Caso de uso — Studio como página inicial](../problems/PRB-001-content-deck.md#caso-de-uso--studio-como-página-inicial) · [Armazenamento local e salvamento](../problems/PRB-001-content-deck.md#armazenamento-local-e-salvamento)

### Aceitação das listas e da busca

- Com seis itens atribuídos a uma lista de cinco por página, o sexto aparece na segunda página da mesma lista e continua fora da Geral. Se um item serve a duas listas, reordená-las muda sua atribuição conforme a primeira elegível, sem duplicá-lo.
- É possível consultar a descrição pelo teclado ou ponteiro e abrir o item a partir de qualquer célula da linha. Os prazos de revisão na janela de três dias se destacam na tabela.
- Combinar termo, estado e tags restringe os resultados à Geral. As preferências alteradas reaparecem ao voltar ao Studio.

### Pendências das listas e da busca

Produto precisa decidir a elegibilidade padrão de Rascunhos e Concluídos, a ordenação padrão das listas e se múltiplas tags significam qualquer uma ou todas. A proposta do PRB prioriza o prazo mais próximo em Revisão e a edição mais recente em Rascunhos. Se as listas padrão cobrirem todos os estados sem restrições, a Geral começa vazia. Os períodos de sete e 30 dias e a condição de todas as tags vieram da demonstração. Também segue em aberto como delimitar os três dias, incluindo o tratamento de vencidos. A descrição e a data de revisão atendem os sinais explícitos desta UX. A relação entre um vencimento independente recebido no arquivo e a data de revisão segue em [Pendências dos arquivos do Studio](#pendências-dos-arquivos-do-studio). [Protótipo visual do Studio](../problems/PRB-001-content-deck.md#protótipo-visual-do-studio)

## Importar e exportar conteúdos do Studio

[CHG-003](../../CHG-003-arquivos-studio/change.md#context) · [Dados de negócio para importação e exportação](../problems/PRB-001-content-deck.md#dados-de-negócio-para-importação-e-exportação) · [Library e troca de arquivos](../problems/PRB-001-content-deck.md#library-e-troca-de-arquivos)

### Comportamento dos arquivos do Studio

- **ARQ-01** O Studio recebe JSONC produzido pelo usuário ou agente externo. Um diálogo mostra a prévia, permite selecionar itens e resolver conflitos por identificador antes da confirmação. Um identificador novo selecionado adiciona o item ao acervo. O conteúdo recebido pode trazer título, descrição, corpo, estado, tags e datas. Descrição é o metadado curto da escolha neste recorte.
- **ARQ-02** Cada conflito apresenta título e descrição das versões e oferece manter a local ou substituir pela do arquivo. Um link abre o item local em outra aba, com a prévia aberta na aba original. O usuário precisa reabrir para Revisão um item local concluído na página do próprio item antes de substituí-lo. A confirmação deve respeitar sua situação atual.
- **ARQ-03** A exportação lista todo o acervo local do Studio em um diálogo. O usuário seleciona os conteúdos e confirma. O JSON resultante contém exatamente os selecionados, no padrão da aplicação.

### Aceitação dos arquivos do Studio

- Em um arquivo com item novo, item não selecionado e identificador já existente, confirmar inclui o novo selecionado, deixa o não selecionado fora e aplica somente a resolução escolhida ao conflito. Preserva as datas válidas fornecidas e permite ausência de criação e edição.
- A prévia permite consultar o item local em outra aba. A substituição de um concluído fica indisponível enquanto ele estiver nesse estado e pode prosseguir após a reabertura válida.
- Exportar um subconjunto que inclua um item fora da página atual produz um JSON contendo exatamente esse subconjunto.

### Pendências dos arquivos do Studio

Engenharia define o contrato do arquivo e o tratamento de arquivos ou entradas inválidas, identificadores repetidos dentro do arquivo e alterações entre prévia e confirmação. Produto esclarece, se necessário, se o campo de vencimento citado na investigação é distinto da data de revisão e se uma especificação separada precisa ser preservada na troca, já que a descrição tomou seu lugar na listagem. [Dados de negócio para importação e exportação](../problems/PRB-001-content-deck.md#dados-de-negócio-para-importação-e-exportação) · [Listas e prioridade no Studio](../problems/PRB-001-content-deck.md#listas-e-prioridade-no-studio)

## Guardar referências na Library

[CHG-004](../../CHG-004-referencias-library/change.md#context) · [Library e troca de arquivos](../problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Tabelas visíveis e mural da Library](../problems/PRB-001-content-deck.md#tabelas-visíveis-e-mural-da-library)

### Comportamento da Library

- **LIB-01** A Library guarda referências de texto e imagem no acervo local e reúne os dois tipos em um mural masonry de cartões com alturas variadas. Em telas maiores o mural tem três ou quatro colunas.
- **LIB-02** As referências usam o mesmo conjunto de tags que o Studio. A Library tem importação e exportação próprias de referências.

### Aceitação da Library

- Uma referência de texto e outra de imagem podem coexistir no mural, continuar disponíveis após recarregar e aparecer em cartões de alturas diferentes. Uma tag compartilhada é reconhecida pelo mesmo nome nas duas áreas.
- O usuário consegue trazer e levar referências de texto e imagem pelos fluxos da Library. Os casos de aceitação de arquivos dependem da definição do fluxo e dos formatos.

### Pendências da Library

Produto precisa esclarecer como o usuário adiciona uma referência diretamente, quais metadados mínimos quer recuperar e qual experiência quer para seleção e conflitos nos arquivos da Library. O protótipo demonstrou seleção de cartões na exportação. Engenharia detalha a representação e a portabilidade das imagens a partir desse escopo. [Library e troca de arquivos](../problems/PRB-001-content-deck.md#library-e-troca-de-arquivos) · [Tabelas visíveis e mural da Library](../problems/PRB-001-content-deck.md#tabelas-visíveis-e-mural-da-library)

## Necessidades que seguem em exploração

Workspace como área própria, Lab, Settings como área própria, agentes integrados, coleções e curadoria avançada, manipulação de partes, vínculos entre materiais e produções, e backup e recuperação completos seguem no [Problem](../problems/PRB-001-content-deck.md#necessidades). O primeiro recorte aproveita a escolha e a retomada no Studio, a representação de conteúdo e referência, a preservação local e a troca seletiva por arquivos.
