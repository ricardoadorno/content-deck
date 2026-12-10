# Tickets da CHG-001

Change responsável por cada ticket deste arquivo: [CHG-001](change.md#specification). Fonte: [Spec do editor e persistência](../refinement/SPEC-001-primeiro-recorte.md#chg-001-editor-e-persistência).

A validação da jornada completa tem ticket próprio. [VAL-001](validation-ticket.md)

## TKT-001-01 Criar e retomar um rascunho

**Resultado.** Do Studio, abrir um rascunho vazio com identidade própria, editar título, descrição e corpo e recuperar a última gravação pela URL do item após recarregar. Incluir retorno ao Studio, recolhimento da descrição, metadados disponíveis e badge coerente com a escrita mais recente.

**Execução.** Compor no App a rota estável do item com React Router. No Module do Studio, expor criação, leitura e gravação de campos sobre IndexedDB via Dexie, conforme o contrato a confirmar com Engenharia. O editor guarda a edição mais recente enquanto a escrita está em andamento e atualiza o badge mediante o resultado correspondente. Manter o conteúdo em memória quando a gravação falhar. A descrição fica disponível em todo o seu valor gravado. Uma restrição de tamanho que afete a escrita requer confirmação de Produto.

**Verificação.** Criar dois itens vazios, abrir cada URL, editar um deles e verificar que a outra entrada permanece distinta. Simular falha e confirmação atrasada, conferir o badge e verificar o flush ao voltar via link.

### Resultado de execução do TKT-001-01

O Studio cria o rascunho em IndexedDB antes de abrir sua URL. O editor tem título, descrição integral recolhível, corpo em texto e metadados disponíveis. O autosave aguarda 350 ms entre edições consecutivas, serializa gravações por sessão e verifica a revisão dentro da transação. O retorno ao Studio aguarda a gravação, e uma falha mantém a edição na tela. O badge acompanha a edição mais recente e sinaliza conflito quando outra aba confirma uma revisão concorrente.

Sobre a base `9328f2f` com as alterações em trabalho, `pnpm check` passou com seis testes Vitest. A suíte verifica confirmação atrasada, repetição de abortamento e proteção transacional por revisão e estado. `pnpm test:e2e --repeat-each=3` passou 15 de 15 em Chromium com as bibliotecas locais do navegador e Fontconfig. Os cenários cobriram dois rascunhos distintos, descrição integral, recarga, retorno com flush, falha com retomada, conflito entre abas, largura de 320 px e axe, além do scaffold.

## TKT-001-02 Formatar Markdown no campo

**Resultado.** Digitar símbolos na mesma superfície de escrita e obter formatação automática, com fonte original recuperável para edição e intercâmbio.

**Dependência.** [TKT-001-01](#tkt-001-01-criar-e-retomar-um-rascunho) fornece o editor e o ciclo de gravação. Engenharia confirma o mecanismo conforme o [desenho de edição](../../docs/design/content-processing.md#texto-editável).

**Execução.** Partir da composição prevista com CodeMirror e manter a fonte Markdown como texto passado ao autosave. Aplicar estilo e ocultação dos marcadores na apresentação do mesmo campo. A navegação de cursor deve permitir revelar e editar os marcadores sem reserializar a fonte.

**Verificação.** Digitar `## Ideia`, confirmar o estilo com marcador oculto, voltar à linha, editar o marcador e desfazer. Recarregar e conferir a formatação e os símbolos gravados. Verificar cursor e seleção com teclado. O mesmo campo atende digitação e edição, sem comandos numa barra de formatação.

### Resultado de execução do TKT-001-02

O campo do corpo usa CodeMirror 6 e entrega a fonte Markdown ao mesmo autosave do rascunho. A apresentação por sintaxe estiliza títulos e formatação em linha. Os marcadores ocultos voltam a aparecer nas linhas alcançadas pelo cursor ou por seleção. A edição dos símbolos e o histórico permanecem no próprio campo. Conteúdos concluídos mantêm a apresentação e expõem o estado somente leitura.

`pnpm check` passou com seis testes Vitest. `pnpm test:e2e --repeat-each=3` passou 21 de 21 no Chromium com as bibliotecas locais e Fontconfig. A prova cobriu digitação e formatação de `## Ideia`, cursor e seleção pelo teclado, edição do marcador, desfazer após confirmação do autosave, recarga da fonte e um registro concluído preparado para o cenário somente leitura.

O editor é carregado quando o campo do corpo é aberto. O build passou e o Vite avisou que o pacote do editor tem cerca de 625 kB minificados. Em uma edição do corpo, CodeMirror usa quebras de linha LF. A abertura e a navegação por si só não gravam a fonte.

## TKT-001-03 Revisar concluir e reabrir

**Resultado.** As três ações abrem o calendário a partir do próprio botão. Confirmar data aplica a transição, confirma a conclusão quando pertinente e atualiza os metadados e a edição disponível.

**Dependência.** [TKT-001-01](#tkt-001-01-criar-e-retomar-um-rascunho) fornece o editor e a escrita. Engenharia confirma o contrato de estados e datas do acervo.

**Execução.** Compor os botões com calendário acessível a partir dos componentes públicos da UI. Aplicar as transições pelo Module do Studio. Gravar estado e datas numa mesma transação e derivar a disponibilidade dos campos da situação confirmada.

**Verificação.** Enviar para Revisão, concluir imediatamente com data passada e com data futura em casos distintos, conferir bloqueio de título, descrição e corpo, reabrir com nova revisão e conferir remoção da publicação. Cancelar o calendário conserva estado e datas. Uma escrita pendente ou atrasada respeita o estado persistido, e uma falha na gravação mantém o texto acessível no editor.

### Resultado de execução do TKT-001-03

As ações abrem o Calendar do DeckJam UI no próprio botão, com rótulos em português. A seleção aplica a transição depois de gravar a edição pendente. O acervo verifica revisão e estado e grava as datas civis com a transição na mesma transação. A confirmação atualiza metadados e protege ou libera os campos de escrita. O seletor de data é carregado ao abrir o editor.

O teste do acervo confirmou ano bissexto, rejeição de data inválida, estado incompatível, revisão desatualizada e bloqueio da gravação atrasada. O cenário Playwright confirmou cancelamento e foco no gatilho, falha de gravação com edição preservada, conclusão com data passada e futura, recarga e reabertura com a publicação removida.

## TKT-001-04 Organizar tags compartilhadas

**Resultado.** Criar e associar uma tag no editor, alternar a associação e renomear a tag no lugar. A identidade e os vínculos são preservados para todos os consumidores.

**Dependência.** [TKT-001-01](#tkt-001-01-criar-e-retomar-um-rascunho) fornece editor e acervo. A superfície comum de tags depende do desenho de identidade e resolução de nomes a confirmar com Engenharia. O cenário integrado em um Concluído usa [TKT-001-03](#tkt-001-03-revisar-concluir-e-reabrir).

**Execução.** Compor os badges e a edição local no Studio. Consultar o catálogo pela superfície comum, armazenar associações por identidade e usar uma única operação para criar e associar. A renomeação atualiza o catálogo, do qual os consumidores derivam os nomes.

**Verificação.** Associar a mesma tag a dois conteúdos, renomear em um deles e verificar novo nome com mesmo ID no outro e nas leituras do catálogo. Conferir que desassociar de um item preserva as demais associações. Conferir edição de tags em Concluído, com os campos de escrita protegidos.

### Resultado de execução do TKT-001-04

O catálogo usa índice único por nome normalizado e expõe leitura reativa, resolução por ID e nome e renomeação pelo mesmo ID. A migração v2 adiciona a tabela de tags e preserva rascunhos criados na v1. Criar e associar confirma catálogo e conteúdo juntos. O editor grava a escrita pendente primeiro e adota a revisão confirmada ao aplicar a associação.

O badge permite alternar a associação por clique, Enter ou Espaço, e renomear por duplo clique ou F2. O clique simples do ponteiro aguarda 500 ms para distinguir o duplo clique. A suíte verificou normalização Unicode, colisão, mudança de caixa, rejeição de revisão vencida, repetição inócua e rollback conjunto após falha. No Chromium, o cenário abriu um rascunho v1, associou a mesma tag a dois conteúdos, observou o novo nome em outra aba e alterou a associação de um conteúdo concluído.

Sobre a base `9328f2f` com as alterações em trabalho, `pnpm check` passou com oito testes Vitest. `pnpm test:e2e --repeat-each=3` passou 27 de 27 no Chromium com as bibliotecas locais e Fontconfig, incluindo os cenários de TKT-001-03 e TKT-001-04.
