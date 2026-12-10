# Requirements — Mesa editorial

## Intenção e escopo

Para [N11](../problems/PRB-002-identidade-e-experiencia.md#n11-identidade-e-experiência-das-telas), dar identidade criativa e expressiva a Studio, editor e Library, favorecendo a escolha, a concentração na escrita e a descoberta de referências. A direção escolhida é [Mesa editorial](../problems/PRB-002-identidade-e-experiencia.md#feedback--mesa-editorial-e-refinamento-visual); o [experimento](../problems/PRB-002-identidade-e-experiencia.md#experimento--comparação-de-telas-a-e-b) comunica intenção visual, não especifica integralmente a solução. A transformação é [CHG-006](../../CHG-006-mesa-editorial/change.md#context); CHG-001 a CHG-004 são contextos e consumidores relacionados, não uma autorização para reabrir sua entrega.

## Decisões e expectativas

- Preservar a composição editorial e o sidebar; em Studio, Revisão e Concluídos ficam nas posições aprovadas no topo, e os indicadores de revisão e rascunhos em andamento permanecem discretos. Respeitar a configuração de listas existente.
- Usar a paleta oficial DeckJam UI com maior presença de índigo, jade e laranja. Tags e badges, inclusive no editor, devem ser mais intensos, arredondados e ter borda com personalidade. A forma precisa é exploratória; cores não devem inventar significado de dados, e estados mantêm identificação textual e contraste verificável.
- Retirar breadcrumbs, subtítulos das aberturas, pequenos títulos em caixa alta e o rótulo “Seu espaço” do sidebar. Manter os títulos e a navegação compreensíveis.
- No editor, aproximar título e descrição do topo e entre si; a descrição discreta fica logo abaixo do título e o corpo recebe mais espaço. Título e descrição acomodam textos longos sem perda; a posição do corpo pode variar com sua altura. O foco deve ser discreto, arredondado e identificável.
- A descrição permanece recolhível por controle pequeno e discreto, sem seta permanente; deve ser descobrível e acionável por teclado e toque, além do ponteiro, inclusive quando recolhida. Preservar seu conteúdo e edição ao alternar.
- Remover o botão dedicado de retorno ao Studio e oferecer navegação pela barra lateral. Antes de sair do editor, preservar a gravação pendente: aguardar confirmação e, em falha, manter a pessoa e o texto no editor.

## Reconciliação de compromissos

[ESC-01](REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) foi atualizado: a seta permanente da descrição e o retorno dedicado com texto e seta são substituídos pelas escolhas acima. A descrição recolhível e a garantia de gravação permanecem. O [fluxo técnico de escrita](../../../docs/flows/primeiro-recorte.md#escrita-local-e-transições) ainda menciona o link Voltar: Engenharia deve reconciliar essa referência e seus consumidores, preservando suas garantias; o texto técnico anterior não é instrução para manter o botão. O usuário autorizou a execução direta da navegação lateral sem aguardar essa reconciliação, desde que as garantias de gravação sejam preservadas. [Contexto e dependências](../../CHG-006-mesa-editorial/change.md#operational-dependencies)

A descrição visível nas linhas do protótipo diverge de [ESCOLHA-03](REQ-001-primeiro-recorte-content-deck.md#comportamento-das-listas-e-da-busca), que prevê tooltip por ponteiro e foco. A aprovação da direção não aprovou essa alteração específica: manter ESCOLHA-03; se a solução proposta exigir outro comportamento, Handoff e usuário devem decidir antes de aplicá-lo. O protótipo omite paginação e outros controles e usa simulações: essas omissões não revogam compromissos.

Preservar [ESC-02 a 04](REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor), as [diretrizes posteriores de Markdown, descrição e publicação](../../CHG-001-escrita-e-revisao-studio/change.md#diretrizes-de-produto-para-o-editor), [ESCOLHA-01 a 05](REQ-001-primeiro-recorte-content-deck.md#comportamento-das-listas-e-da-busca) e decisões posteriores pertinentes da [Spec](../SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências); preservar arquivos do [Studio](REQ-001-primeiro-recorte-content-deck.md#comportamento-dos-arquivos-do-studio), [Library](REQ-001-primeiro-recorte-content-deck.md#comportamento-da-library), tags compartilhadas e garantias de persistência, estados, conflitos e acesso. As avaliações anteriores dizem respeito às respectivas árvores e critérios, não a este redesenho.

## Aceitação orientada à experiência

- Em Studio, editor e Library a direção e a paleta são reconhecíveis; posições aprovadas, indicadores e navegação estão presentes, sem os elementos removidos. Os badges mantêm texto legível e não dependem só de cor.
- Título e descrição longos permanecem legíveis e editáveis; a descrição abre e fecha por ponteiro, teclado e toque, inclusive depois de recolhida, sem perda de texto e com foco identificável. O corpo permanece utilizável e com espaço para escrever.
- Ao editar e navegar pelo sidebar, somente sair após a confirmação da edição pendente; diante de falha, conservar texto e editor e indicar o erro. Exercitar também as garantias existentes de tags e transições.
- Avaliar foco, contraste, ordem de leitura, estados e uso em tema claro e escuro e em telas estreitas, além das jornadas preservadas. A referência visual e a preferência de um usuário não provam acessibilidade ou satisfação de outros usuários.

## Questões e encaminhamento

O Executor pode resolver tratamentos locais e ajustes operacionais dentro da direção aprovada; o usuário também autorizou alterações no design system se necessárias. Encaminhar a Engenharia decisões estratégicas de compartilhamento ou variantes públicas quando necessárias, considerando compatibilidade, contraste e impacto nos demais consumidores. A autorização não escolhe solução nem obriga compartilhar todos os tratamentos. Engenharia reconcilia os documentos técnicos e avalia o impacto sobre Spec, execução e garantias.

Permanecem para detalhamento ou avaliação: apresentação e recuperação de erro de salvamento; comportamento com conteúdo extenso; modo escuro; navegação e composição em telas estreitas; descobribilidade do controle da descrição e acabamento exato de badges. Não presumir limite novo de descrição. Movimento sutil e funcional, por exemplo ao abrir a descrição, é sugestão exploratória, não obrigação aprovada; se adotado, respeitar movimento reduzido. Pesquisa, coleções e curadoria avançada da Library continuam futuras, fora deste escopo. Questões históricas devem ser confrontadas com decisões posteriores antes de serem reabertas.
