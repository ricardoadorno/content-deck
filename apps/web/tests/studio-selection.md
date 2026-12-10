# Roteiro do VAL-002

A [jornada de escolha](studio-selection.spec.ts) executa o build servido no Chromium. A tela lê o IndexedDB pela operação pública do Studio. O preparo insere o [acervo fictício versionado](fixtures/studio-selection.ts) no banco real de um perfil limpo, após a inicialização pelo App. Isso permite simular também conteúdos recebidos sem datas. A navegação, as preferências, a busca, os filtros e a renomeação são acionados pela interface.

## Reprodução

Na raiz, registre a revisão, eventuais alterações locais e as versões do ambiente. Em um checkout novo, instale as dependências congeladas e o Chromium indicado na [toolchain](../../../docs/contracts/toolchain.md).

```sh
git rev-parse HEAD
git status --short
node --version
pnpm --version
pnpm exec playwright --version
pnpm test:e2e apps/web/tests/studio-selection.spec.ts
```

O teste principal fixa 9 de dezembro de 2026 em America/Bahia, em tema claro e com viewport de 1280 × 900. Cada cenário começa com um contexto de navegador próprio. A suíte geral também executa essa jornada com `pnpm test:e2e`.

## Acervo e percurso

| Lista | IDs iniciais em ordem |
| --- | --- |
| Revisão | `revisao-1` a `revisao-5` na primeira página. `revisao-6` na segunda. |
| Concluídos | `publicacao-futura`, com publicação em 16/12, e `publicacao-no-limite`, com publicação em 10/11. |
| Rascunhos | `rascunho-recente` e `rascunho-no-limite`. O segundo foi criado à meia-noite local de 03/12, primeiro dia da janela. |
| Busca | `rascunho-antigo`, `publicacao-antiga`, `rascunho-dois-filtros`, `rascunho-sem-data` e `rascunho-um-filtro`. |

A revisão de 07/12 aparece como vencida. De 09 a 12/12, as revisões aparecem como próximas. O item de 15/12 fica na segunda página sem destaque. A descrição da primeira revisão aparece ao apontar para seu título com o mouse.

1. Em **Busca**, abra **Filtros** e pesquise por “roteiro cafe”, depois por “CAFÉ Roteiro”. As duas consultas deixam três resultados no saldo. Selecione Rascunho, Café e Pauta. Permanece apenas “Roteiro de aula”. A revisão prioritária, o rascunho com uma tag e a publicação antiga ficam fora pela atribuição ou pelos filtros.
2. Em **Configurar listas**, acrescente Revisão aos estados de Concluídos, escolha **Qualquer data** e três itens por página. Antes de reordenar, as revisões permanecem na lista Revisão. Suba Concluídos e confirme que as revisões passam para essa lista, uma única vez.
3. Recarregue e confira a ordem das listas, o tamanho de página e os filtros identificados no passo 1. Renomeie Pauta para “Pauta editorial” na página de “Roteiro de aula” em outra aba. A seleção acompanha a identidade da tag.
4. Foco de teclado no link “Publicação futura” exibe sua descrição. Enter abre `/studio/publicacao-futura`. O cenário complementar abre `/studio/revisao-1` clicando na célula de data. Outro cenário avança o relógio de 08/12 para 09/12 sem recarregar e mostra o rascunho imediatamente anterior ao limite passando de Rascunhos para Busca.

## Capturas e inspeção

| Anexo | Estado esperado |
| --- | --- |
| `studio-listas-iniciais` | Revisão e Concluídos lado a lado. Rascunhos e Busca em largura integral. Prazo e urgência de revisão legíveis. |
| `studio-filtros-abertos` | Consulta “CAFÉ Roteiro”, estado Rascunho, tags Café e Pauta selecionadas e apenas “Roteiro de aula” na Busca. |
| `studio-tooltip-teclado` | O link “Publicação futura” está com foco visível e sua descrição aberta. |
| `studio-listas-estreitas` | Listas empilhadas a 320 × 900, campo de busca focado, controles acessíveis e página sem rolagem horizontal. |

Abra o relatório com `pnpm exec playwright show-report`. As capturas nomeadas ficam nos anexos da jornada principal. A grade é comparada com a [referência de Chromium em Linux](studio-selection.spec.ts-snapshots/studio-listas-iniciais-chromium-linux.png), com tolerância de até 0,2% de pixels diferentes. Diferenças de fonte, navegador e sistema podem afetar a rasterização.

Em caso de divergência visual, o relatório apresenta a imagem esperada, a obtida e a diferença. A reprodução normal preserva a referência. Use `pnpm exec playwright show-trace <arquivo.zip>` para abrir o rastro de falha em `test-results/` e examinar o estado da tela e as ações. Registre a revisão, o ambiente, o comando e o cenário junto com o resultado da inspeção.
