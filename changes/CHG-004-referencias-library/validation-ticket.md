# VAL-004 Validar o acervo e a troca da Library

**Change responsável.** [CHG-004](change.md#identidade). Este ticket entrega apenas automação e artefatos de reprodução para as necessidades N02, N03, N07 e N08 na Library. [Aceitação da Library](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-da-library) · [Spec do acervo](../refinement/SPEC-001-primeiro-recorte.md#chg-004-acervo-e-intercâmbio-da-library) · [Evidências esperadas](../refinement/SPEC-001-primeiro-recorte.md#execução-e-evidências)

**Dependências.** Os dois [tickets da Library](tickets.md), o contrato de arquivo e a operação de renomear tags da CHG-001. Usar uma imagem sintética local no formato aceito, com dimensões e conteúdo conhecidos.

## Jornada automatizada

1. Abrir a Library e adicionar uma referência com texto digitado e outra com imagem selecionada do dispositivo. Usar título opcional e associar uma tag existente do Studio. Recarregar e conferir textos e imagem decodificada no mural.
2. Renomear a tag no Studio e voltar à Library. Conferir o nome novo nas referências, com as associações presentes. Verificar a largura e as alturas dos cartões nos tamanhos de tela previstos.
3. Adicionar uma terceira referência e deixá-la fora da seleção. Exportar texto e imagem das duas primeiras, baixar o arquivo e importar em outro contexto limpo. Conferir que apenas a seleção aparece, com os textos, o título opcional, as tags e os dados da imagem.
4. Reimportar um arquivo que conflite com duas identidades conhecidas. Escolher manter a primeira e substituir a segunda. Conferir as duas decisões e a imagem da referência substituída após recarga. Em caso complementar, verificar que um binário inválido não deixa referência ou imagem parcial.

## Evidência e inspeção

- Salvar `library-mural-desktop`, `library-mural-estreito`, `library-exportacao-selecao` e `library-importacao-conflito`. Comparar visualmente o mural em desktop com referência revisável. Verificar três ou quatro colunas em tela maior, cartões de alturas distintas, leitura e acesso por teclado em tela estreita.
- Entregar `apps/web/tests/library-flow.spec.ts`, roteiro, amostra de imagem e dados de conflito. Anexar o arquivo exportado e o resultado da verificação de conteúdo e mídia. Comando seletivo `pnpm test:e2e apps/web/tests/library-flow.spec.ts`.
