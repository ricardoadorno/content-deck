# Tickets da CHG-002

Change responsável por cada ticket deste arquivo: [CHG-002](change.md#specification). Fonte: [Spec das listas e busca](../refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências).

A validação da jornada completa tem ticket próprio. [VAL-002](validation-ticket.md)

## TKT-002-01 Escolher trabalho nas listas

**Resultado.** Abrir o Studio com Revisão e Concluídos no topo e Rascunhos em largura inteira. Cada conteúdo tem uma lista resultante das regras de elegibilidade e prioridade aprovadas. O usuário consulta datas e descrição e abre a página do conteúdo pela linha.

**Dependência.** A integração usa leitura e URL estável de [TKT-001-01](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-01-criar-e-retomar-um-rascunho). A derivação e a UI podem ser verificadas antes com dados preparados no contrato de leitura.

**Execução.** Atribuir os itens às listas na capacidade de escolha, usando uma derivação a partir do acervo e das preferências. Ordenar e paginar cada grupo depois da atribuição. Compor as tabelas, paginação e tooltip com DeckJam UI e abrir a rota pública de item fornecida pelo App.

**Verificação.** Exercitar acervo com datas limítrofes, data ausente, conclusão futura e revisão vencida. Com seis itens elegíveis numa lista de cinco por página, o sexto permanece nessa lista. Conferir o destaque de revisão, o tooltip por ponteiro e foco e a abertura do item pela linha.

### Resultado de execução do TKT-002-01

O Module `studio-choice` lê o acervo do Studio e o catálogo de tags. A grade inicial mantém Revisão e Concluídos lado a lado no desktop, com Rascunhos e Busca em largura integral. A atribuição vem antes da ordenação e da paginação. Cada linha usa a rota pública, apresenta a data aplicável e oferece ao link a descrição como tooltip por ponteiro e teclado. O dia local é recalculado na virada de data e quando o navegador muda a visibilidade da página.

A jornada cobriu as bordas das janelas de sete e 30 dias, a conclusão futura, a revisão vencida, o sexto item na segunda página e os dois caminhos de navegação. O teste de virada de dia avançou o relógio do navegador sem recarregar a página. [Resultado do VAL-002](change.md#resultado-de-execução-do-val-002)

## TKT-002-02 Buscar e personalizar o Studio

**Resultado.** Na Geral, pesquisar e combinar estado de seleção única com múltiplas tags. Configurar ordem, ordenação, tipos, filtros e quantidade por página por lista e recuperar as preferências após recarregar.

**Dependência.** [TKT-002-01](#tkt-002-01-escolher-trabalho-nas-listas) fornece a derivação e as listas. [TKT-001-04](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-04-organizar-tags-compartilhadas) fornece as tags para integração dos filtros.

**Execução.** Aplicar busca e filtros ao saldo da Geral depois da atribuição. A busca combina palavras normalizadas e o filtro usa IDs de tags. Gravar as preferências pela capacidade de escolha no armazenamento local e recalcular atribuição e páginas quando a configuração mudar.

**Verificação.** A Busca Geral considera o saldo da atribuição. Combinar termo com e sem acento, estado e duas tags e conferir a exigência das duas tags. Trocar a ordem de listas sobrepostas e verificar que cada item continua em uma só lista, com a paginação recalculada. Recarregar e recuperar as preferências, incluindo filtro por tag renomeada.

### Resultado de execução do TKT-002-02

A Busca combina palavras sem distinção de caixa ou acentos, estado único e todas as tags selecionadas. O diálogo configura prioridade, estados elegíveis, tags exigidas, recência, ordenação e quantidade por página. A Busca permite configurar sua ordenação e quantidade no diálogo. O App abre o banco na versão 3 com a tabela de preferências. A configuração é um documento de versão 1, usa as opções 3, 5, 10 e 20 por página e recupera os padrões aprovados se o documento estiver ausente ou inválido. A página corrente continua transitória.

A jornada conferiu o saldo filtrado, a troca de prioridade em listas sobrepostas, a restauração de configuração e busca após recarga e a continuidade da seleção de uma tag renomeada em outra aba. [Resultado do VAL-002](change.md#resultado-de-execução-do-val-002)
