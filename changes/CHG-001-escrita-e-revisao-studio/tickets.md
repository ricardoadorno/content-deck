# Tickets da CHG-001

Change responsável por cada ticket deste arquivo: [CHG-001](change.md#specification). Fonte: [Spec do editor e persistência](../refinement/SPEC-001-primeiro-recorte.md#chg-001-editor-e-persistência).

A validação da jornada completa tem ticket próprio. [VAL-001](validation-ticket.md)

## TKT-001-01 Criar e retomar um rascunho

**Resultado.** Do Studio, abrir um rascunho vazio com identidade própria, editar título, descrição e corpo e recuperar a última gravação pela URL do item após recarregar. Incluir retorno ao Studio, recolhimento da descrição, metadados disponíveis e badge coerente com a escrita mais recente.

**Execução.** Compor no App a rota estável do item com React Router. No Module do Studio, expor criação, leitura e gravação de campos sobre IndexedDB via Dexie, conforme o contrato a confirmar com Engenharia. O editor guarda a edição mais recente enquanto a escrita está em andamento e atualiza o badge mediante o resultado correspondente. Manter o conteúdo em memória quando a gravação falhar. A descrição fica disponível em todo o seu valor gravado. Uma restrição de tamanho que afete a escrita requer confirmação de Produto.

**Verificação.** Criar dois itens vazios, abrir cada URL, editar um deles e verificar que a outra entrada permanece distinta. Simular falha e confirmação atrasada, conferir o badge e verificar o flush ao voltar via link.

## TKT-001-02 Formatar Markdown no campo

**Resultado.** Digitar símbolos na mesma superfície de escrita e obter formatação automática, com fonte original recuperável para edição e intercâmbio.

**Dependência.** [TKT-001-01](#tkt-001-01-criar-e-retomar-um-rascunho) fornece o editor e o ciclo de gravação. Engenharia confirma o mecanismo conforme o [desenho de edição](../../docs/design/content-processing.md#texto-editável).

**Execução.** Partir da composição prevista com CodeMirror e manter a fonte Markdown como texto passado ao autosave. Aplicar estilo e ocultação dos marcadores na apresentação do mesmo campo. A navegação de cursor deve permitir revelar e editar os marcadores sem reserializar a fonte.

**Verificação.** Digitar `## Ideia`, confirmar o estilo com marcador oculto, voltar à linha, editar o marcador e desfazer. Recarregar e conferir a formatação e os símbolos gravados. Verificar cursor e seleção com teclado. O mesmo campo atende digitação e edição, sem comandos numa barra de formatação.

## TKT-001-03 Revisar concluir e reabrir

**Resultado.** As três ações abrem o calendário a partir do próprio botão. Confirmar data aplica a transição, confirma a conclusão quando pertinente e atualiza os metadados e a edição disponível.

**Dependência.** [TKT-001-01](#tkt-001-01-criar-e-retomar-um-rascunho) fornece o editor e a escrita. Engenharia confirma o contrato de estados e datas do acervo.

**Execução.** Compor os botões com calendário acessível a partir dos componentes públicos da UI. Aplicar as transições pelo Module do Studio. Gravar estado e datas numa mesma transação e derivar a disponibilidade dos campos da situação confirmada.

**Verificação.** Enviar para Revisão, concluir imediatamente com data passada e com data futura em casos distintos, conferir bloqueio de título, descrição e corpo, reabrir com nova revisão e conferir remoção da publicação. Cancelar o calendário conserva estado e datas. Uma escrita pendente ou atrasada respeita o estado persistido, e uma falha na gravação mantém o texto acessível no editor.

## TKT-001-04 Organizar tags compartilhadas

**Resultado.** Criar e associar uma tag no editor, alternar a associação e renomear a tag no lugar. A identidade e os vínculos são preservados para todos os consumidores.

**Dependência.** [TKT-001-01](#tkt-001-01-criar-e-retomar-um-rascunho) fornece editor e acervo. A superfície comum de tags depende do desenho de identidade e resolução de nomes a confirmar com Engenharia. O cenário integrado em um Concluído usa [TKT-001-03](#tkt-001-03-revisar-concluir-e-reabrir).

**Execução.** Compor os badges e a edição local no Studio. Consultar o catálogo pela superfície comum, armazenar associações por identidade e usar uma única operação para criar e associar. A renomeação atualiza o catálogo, do qual os consumidores derivam os nomes.

**Verificação.** Associar a mesma tag a dois conteúdos, renomear em um deles e verificar novo nome com mesmo ID no outro e nas leituras do catálogo. Conferir que desassociar de um item preserva as demais associações. Conferir edição de tags em Concluído, com os campos de escrita protegidos.
