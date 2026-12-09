# Tickets da CHG-003

Change responsável por cada ticket deste arquivo: [CHG-003](change.md#specification). Fonte: [Spec do intercâmbio do Studio](../refinement/SPEC-001-primeiro-recorte.md#chg-003-intercâmbio-do-studio).

A validação da jornada completa tem ticket próprio. [VAL-003](validation-ticket.md)

## TKT-003-01 Importar conteúdos com prévia e conflitos

**Resultado.** A partir de um arquivo JSONC, mostrar os itens e seus problemas, permitir selecionar e resolver conflitos e aplicar as escolhas válidas ao acervo.

**Dependências.** [TKT-001-01](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-01-criar-e-retomar-um-rascunho), [TKT-001-03](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-03-revisar-concluir-e-reabrir) e [TKT-001-04](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-04-organizar-tags-compartilhadas) fornecem acervo, rota, reabertura e tags. Engenharia confirma o esquema versionado para o agente externo e a fronteira transacional antes da integração. Divulgar o esquema no repositório junto à implementação.

**Execução.** Ler o arquivo pela API File do navegador e usar um parser que reconheça JSONC, seguido pela validação do contrato na fronteira de entrada. Compor seleção e conflitos em Dialog público da UI. Na confirmação, delegar as operações de conteúdo e tags aos respectivos Modules e reler o estado do item dentro da transação de escrita.

**Verificação.** Importar um novo selecionado, ignorar um item fora da seleção e aplicar somente as resoluções escolhidas. Cobrir JSONC ilegível, entrada inválida e IDs repetidos, com diagnóstico e preservação dos itens locais. Abrir o conflito em outra aba, reabrir o local se estiver Concluído, atualizar a prévia e confirmar. Se houver nova alteração entre prévia e confirmação, a gravação pede revisão da decisão sem aplicar o lote obsoleto.

## TKT-003-02 Exportar conteúdos selecionados

**Resultado.** Selecionar itens do acervo inteiro e baixar JSON que representa exatamente a seleção, usando o mesmo contrato semântico da importação.

**Dependências.** Leitura do acervo de [TKT-001-01](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-01-criar-e-retomar-um-rascunho), tags de [TKT-001-04](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-04-organizar-tags-compartilhadas) e esquema versionado em comum com [TKT-003-01](#tkt-003-01-importar-conteúdos-com-prévia-e-conflitos). A conclusão da importação é necessária para a verificação integrada de ida e volta.

**Execução.** Obter as opções da leitura do acervo inteiro. Converter os IDs selecionados pelo contrato de intercâmbio e gerar o arquivo JSON baixável no navegador.

**Verificação.** Selecionar item fora da página atual e conferir os IDs exportados. Reimportar o arquivo em acervo preparado e conferir fonte do corpo, tags, estados e datas, inclusive criação e edição ausentes.
