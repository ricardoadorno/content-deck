# Tickets da CHG-002

Change responsável por cada ticket deste arquivo: [CHG-002](change.md#specification). Fonte: [Spec das listas e busca](../refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências).

A validação da jornada completa tem ticket próprio. [VAL-002](validation-ticket.md)

## TKT-002-01 Escolher trabalho nas listas

**Resultado.** Abrir o Studio com Revisão e Concluídos no topo e Rascunhos em largura inteira. Cada conteúdo tem uma lista resultante das regras de elegibilidade e prioridade aprovadas. O usuário consulta datas e descrição e abre a página do conteúdo pela linha.

**Dependência.** A integração usa leitura e URL estável de [TKT-001-01](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-01-criar-e-retomar-um-rascunho). A derivação e a UI podem ser verificadas antes com dados preparados no contrato de leitura.

**Execução.** Atribuir os itens às listas na capacidade de escolha, usando uma derivação a partir do acervo e das preferências. Ordenar e paginar cada grupo depois da atribuição. Compor as tabelas, paginação e tooltip com DeckJam UI e abrir a rota pública de item fornecida pelo App.

**Verificação.** Exercitar acervo com datas limítrofes, data ausente, conclusão futura e revisão vencida. Com seis itens elegíveis numa lista de cinco por página, o sexto permanece nessa lista. Conferir o destaque de revisão, o tooltip por ponteiro e foco e a abertura do item pela linha.

## TKT-002-02 Buscar e personalizar o Studio

**Resultado.** Na Geral, pesquisar e combinar estado de seleção única com múltiplas tags. Configurar ordem, ordenação, tipos, filtros e quantidade por página por lista e recuperar as preferências após recarregar.

**Dependência.** [TKT-002-01](#tkt-002-01-escolher-trabalho-nas-listas) fornece a derivação e as listas. [TKT-001-04](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-04-organizar-tags-compartilhadas) fornece as tags para integração dos filtros.

**Execução.** Aplicar busca e filtros ao saldo da Geral depois da atribuição. A busca combina palavras normalizadas e o filtro usa IDs de tags. Gravar as preferências pela capacidade de escolha no armazenamento local e recalcular atribuição e páginas quando a configuração mudar.

**Verificação.** A Busca Geral considera o saldo da atribuição. Combinar termo com e sem acento, estado e duas tags e conferir a exigência das duas tags. Trocar a ordem de listas sobrepostas e verificar que cada item continua em uma só lista, com a paginação recalculada. Recarregar e recuperar as preferências, incluindo filtro por tag renomeada.
