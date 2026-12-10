# Tickets da CHG-004

Change responsável por cada ticket deste arquivo: [CHG-004](change.md#specification). Fonte: [Spec do acervo e intercâmbio da Library](../refinement/SPEC-001-primeiro-recorte.md#chg-004-acervo-e-intercâmbio-da-library).

A validação da jornada completa tem ticket próprio. [VAL-004](validation-ticket.md)

## TKT-004-01 Guardar referências no mural

**Resultado.** Na Library, adicionar referência digitando texto ou escolhendo uma imagem local, com título opcional e tags. Os cartões de diferentes alturas aparecem juntos e continuam disponíveis após recarregar.

**Dependência.** [TKT-001-04](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-04-organizar-tags-compartilhadas) fornece a superfície de tags para integração. A Library define suas operações seguindo o desenho de persistência de referências e binários de Engenharia.

**Execução.** No Module Library, ler imagens locais como File ou Blob e persistir os binários no IndexedDB com seus metadados. Montar cartões com DeckJam UI e organizar o mural na própria Library. Consultar nomes de tags pela identidade compartilhada.

**Verificação.** Adicionar texto e uma imagem real do dispositivo, recarregar e conferir ambos. Inspecionar três ou quatro colunas em tela maior, acesso em tela estreita e navegação por teclado. Usar uma tag do Studio e verificar a renomeação refletida no mural.

### Resultado de execução do TKT-004-01

O mural em `/library` guarda texto integral e imagens com Blob e metadados na mesma linha. O App abre a tabela de referências na migração aditiva v4 e oferece navegação entre Studio e Library. Os cartões têm alturas distintas e passam de uma coluna em largura estreita para até quatro em desktop. O seletivo do VAL-004 verificou recarga, imagem decodificada, renomeação reativa de tags entre abas e foco por teclado a 320 px.

## TKT-004-02 Trocar referências selecionadas

**Resultado.** Selecionar referências para importação ou exportação no fluxo próprio da Library. Na prévia, escolher manter a referência local ou substituí-la pela do arquivo quando o identificador coincidir. Levar a imagem selecionada junto com seus dados.

**Dependência.** [TKT-004-01](#tkt-004-01-guardar-referências-no-mural) fornece acervo e operações. Engenharia confirma formato, mídia aceita, representação e limites do arquivo.

**Execução.** Validar e ler a embalagem da Library antes da prévia. Resolver conflitos por identidade e aplicar alterações pelas operações do acervo. A exportação empacota os metadados e binários da seleção conforme o contrato da Library.

**Verificação.** Exportar um subconjunto com texto e imagem e reimportá-lo em outro acervo local. Conferir conteúdo, binário, título e tags. Reimportar dois itens em conflito, manter um e substituir o outro. Uma entrada inválida não deve deixar referência ou binário parcial.

### Resultado de execução do TKT-004-02

Os diálogos importam JSON estrito com prévia de cartões e exportam apenas IDs selecionados de uma leitura consistente. A entrada direta e o arquivo verificam assinatura e decodificação das imagens. O modelo Zod produz o [esquema Library v1](../../apps/web/src/modules/library/library-v1.schema.json). A confirmação relê as revisões e resolve as tags na mesma transação que grava as referências.

Os testes cobriram chaves e IDs repetidos, limite de entrada, cota com reversão do catálogo, conservação de edição concorrente e reimportação do arquivo exportado em contexto limpo. O cenário principal usou PNG e comparou os bytes da imagem baixada com os da amostra.
