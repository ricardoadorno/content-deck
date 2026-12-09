# VAL-002 Validar a escolha de trabalho no Studio

**Change responsável.** [CHG-002](change.md#identidade). Este ticket entrega apenas automação e artefatos de reprodução para as necessidades N01, N05, N06, N08 e N09 da escolha no Studio. [Aceitação das listas](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-das-listas-e-da-busca) · [Padrões aprovados](../refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências) · [Evidências esperadas](../refinement/SPEC-001-primeiro-recorte.md#execução-e-evidências)

**Dependências.** Os dois [tickets da escolha no Studio](tickets.md) e a integração com as operações locais e a rota da CHG-001. Preparar acervo sintético versionado sob data fixa com itens nas bordas das janelas, sem data, em revisão vencida e com tags sobrepostas. Preparar pela superfície real de dados do Studio para que a listagem leia o IndexedDB.

## Jornada automatizada

1. Abrir o Studio com seis itens elegíveis para uma lista de cinco por página. Conferir a ordem visual, navegar para a segunda página e confirmar que o sexto item permanece na lista prioritária. Verificar revisões vencidas e próximas e o saldo previsto da Geral.
2. Abrir os filtros da Geral. Pesquisar com e sem acento e combinar termo, estado e duas tags. Conferir que um item com apenas uma das tags fica fora e que um item atribuído a outra lista também fica fora.
3. Configurar duas listas com elegibilidade sobreposta, alterar sua ordem e confirmar a nova atribuição sem duplicatas. Configurar o tamanho de página e recarregar. Conferir ordem, tamanho e seleção de filtros após recuperar as preferências.
4. Focar o link do item, conferir a descrição no tooltip e abrir o conteúdo pelo teclado. Em uma execução complementar, abrir pela célula de prazo para verificar que a linha inteira navega ao mesmo item.

## Evidência e inspeção

- Salvar `studio-listas-iniciais`, `studio-filtros-abertos`, `studio-tooltip-teclado` e `studio-listas-estreitas`. Comparar a grade inicial em desktop com referência revisável. Verificar disposição lado a lado no topo, largura integral de Rascunhos e Busca, leitura da data de revisão e acesso aos controles na largura estreita.
- Entregar `apps/web/tests/studio-selection.spec.ts` e roteiro com o acervo usado, datas e IDs de amostra esperados por lista. Comando seletivo `pnpm test:e2e apps/web/tests/studio-selection.spec.ts`.
