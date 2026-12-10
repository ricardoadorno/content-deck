# Roteiro do VAL-004

A [jornada da Library](library-flow.spec.ts) usa o build servido no Chromium, com armazenamento real do navegador. Cada cenário começa em um contexto limpo. O teste principal cria uma tag no Studio e usa a [imagem sintética de 160 × 100](fixtures/library-synthetic.png). A [amostra de conflitos](fixtures/library-conflicts.json) contém um texto alternativo e um PNG de 92 × 132. O teste preenche os IDs com os do arquivo exportado para encontrar as duas referências no destino.

## Reprodução

Na raiz do repositório, registre a revisão, o estado do checkout e as versões da [toolchain](../../../docs/contracts/toolchain.md). Use Node 26 e pnpm 12.26.0.

```sh
git rev-parse HEAD
git status --short
node --version
pnpm --version
pnpm exec playwright --version
pnpm test:e2e apps/web/tests/library-flow.spec.ts
```

Em ambiente novo, instale as dependências com `pnpm install --frozen-lockfile` e provisione o navegador com `pnpm exec playwright install --with-deps chromium`. A suíte normal `pnpm test:e2e` inclui a jornada.

1. Criar a tag “Pesquisa” no Studio. Na Library, guardar um texto sem título e a imagem “Guia visual”, com essa tag. Recarregar e confirmar os dois cartões e a imagem de 160 × 100.
2. Renomear a tag no Studio para “Pesquisa editorial” em outra aba. Conferir o nome atualizado nos dois cartões. Guardar o texto “Não exportar” e inspecionar o mural em desktop e em tela de 320 px.
3. Exportar apenas o texto sem título e “Guia visual”. Conferir dois IDs distintos, o texto integral, a ausência de título no primeiro objeto, as tags e os bytes do PNG. Importar em um contexto limpo e confirmar que só aparecem essas referências.
4. Enviar a amostra de conflitos com os IDs do arquivo baixado. Manter o texto local e substituir “Guia visual”. Recarregar e confirmar o texto original e “Guia visual atualizado” como imagem de 92 × 132, com a tag preservada.
5. Nos cenários complementares, uma imagem truncada ou com tipo incompatível fica inelegível, enquanto o texto independente pode ser confirmado. Uma alteração concorrente em outra aba invalida apenas a escolha desatualizada e exige nova confirmação antes da gravação do restante do lote.

Para repetir os passos pela interface, rode `pnpm build` e `pnpm --filter @content-deck/web preview --host 127.0.0.1 --port 4173`. Abra o Studio em `http://127.0.0.1:4173/`. Use um novo perfil do navegador para a importação do arquivo baixado. Para a amostra de conflitos, substitua os IDs `texto-existente` e `imagem-existente` pelos campos `id` correspondentes do JSON baixado.

## Evidência e inspeção

| Anexo | Estado esperado |
| --- | --- |
| `library-mural-desktop` | Três cartões em colunas, com alturas diferentes. Texto e imagem apresentam “Pesquisa editorial”. |
| `library-mural-estreito` | Os cartões ficam em uma coluna a 320 px. Tab passa pelos cartões na ordem da lista, com foco visível e sem rolagem horizontal. |
| `library-exportacao-selecao` | O diálogo mostra os três cartões. Só o texto sem título e “Guia visual” estão selecionados. |
| `library-importacao-conflito` | A prévia mostra a versão local e a do arquivo para as duas referências. Os botões de resolução são acionáveis pelo teclado. |
| `library-arquivo-exportado` | JSON v1 com os dois IDs escolhidos e o PNG incorporado. |
| `library-verificacao-de-conteudo-e-midia` | Resultado das verificações de texto, tags, bytes, dimensões e referências importadas. |

As capturas usam tema claro, fontes carregadas e viewport de 1360 × 900 ou 320 × 900. Abra o relatório com `pnpm exec playwright show-report`. A [referência desktop](library-flow.spec.ts-snapshots/library-mural-desktop-chromium-linux.png) foi gerada em Chromium Linux e admite até 0,2% de pixels diferentes. Em divergências, abra os anexos esperado, obtido e diferença para distinguir uma mudança de composição de uma diferença de ambiente. A reprodução normal usa a referência versionada.

Para investigar uma falha, abra o rastro em `test-results/` com `pnpm exec playwright show-trace <arquivo.zip>`. Compare com a referência, confira o passo no relatório e registre a revisão, o ambiente, o comando e o resultado observado.
