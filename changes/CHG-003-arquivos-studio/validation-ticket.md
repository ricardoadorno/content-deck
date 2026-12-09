# VAL-003 Validar a troca de arquivos do Studio

**Change responsável.** [CHG-003](change.md#identidade). Este ticket entrega apenas automação e artefatos de reprodução para as necessidades N03, N06, N07 e N08 no intercâmbio do Studio. [Aceitação dos arquivos](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-dos-arquivos-do-studio) · [Spec do intercâmbio](../refinement/SPEC-001-primeiro-recorte.md#chg-003-intercâmbio-do-studio) · [Evidências esperadas](../refinement/SPEC-001-primeiro-recorte.md#execução-e-evidências)

**Dependências.** Os dois [tickets de arquivos do Studio](tickets.md), o contrato de arquivo materializado e as operações da CHG-001 que eles consomem. Versionar amostras sintéticas legíveis de JSONC e a seleção esperada.

## Jornada automatizada

1. Em uma jornada Playwright, preparar um Concluído local e enviar um JSONC que contém uma versão conflitante, um item novo selecionável e outro que ficará fora da seleção. Conferir que o upload apenas monta a prévia e que os itens locais seguem intactos.
2. Abrir o conflito pelo link em outra aba do mesmo contexto. Confirmar que a substituição do Concluído está indisponível e reabri-lo pelo calendário na aba do item. Voltar à prévia, conferir estado atual e escolher a substituição. Confirmar a gravação e conferir os IDs e campos que resultaram, inclusive datas válidas e ausências previstas.
3. Com acervo preparado que ocupe mais de uma página, abrir a exportação, selecionar um subconjunto que inclua item fora da página atual do Studio e baixar o JSON. Conferir o conjunto exato de IDs e a fonte Markdown. Abrir outro contexto limpo e importar o arquivo baixado, conferindo conteúdo, estados, tags e datas.
4. Em casos complementares, validar arquivo ilegível, entrada inválida e IDs duplicados. Alterar um item em outra aba depois da decisão de substituição e antes da confirmação. Conferir atualização da prévia, preservação da versão local e ausência de gravação parcial.

## Evidência e inspeção

- Salvar `studio-importacao-previa`, `studio-conflito-bloqueado`, `studio-conflito-reaberto` e `studio-exportacao-selecao`. Comparar visualmente o diálogo de conflito com referência revisável e conferir título e descrição de ambas as versões, estado da ação e acesso por teclado.
- Entregar `apps/web/tests/studio-exchange.spec.ts`, roteiro e amostras de arquivo. Anexar o JSON baixado e o resultado das comparações ao relatório do cenário. Comando seletivo `pnpm test:e2e apps/web/tests/studio-exchange.spec.ts`.
