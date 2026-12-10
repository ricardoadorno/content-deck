# Roteiro do VAL-003

A [jornada de troca do Studio](studio-exchange.spec.ts) usa o build servido no Chromium e IndexedDB real. Os cenários automatizados começam em contextos limpos. A jornada principal usa o tema claro, viewport de 1280 × 900 e relógio fixo em 9 de dezembro de 2026 no fuso de Bahia.

## Reprodução

Na raiz do repositório, use a [toolchain](../../../docs/contracts/toolchain.md). Em um checkout novo, instale as dependências e provisione o Chromium com:

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install --with-deps chromium
```

Registre a revisão, o ambiente e o comando usado.

```sh
git rev-parse HEAD
git status --short
node --version
pnpm --version
pnpm exec playwright --version
pnpm test:e2e apps/web/tests/studio-exchange.spec.ts
```

A jornada prepara pela interface um Concluído local com ID `ensaio-local` e seis itens de Revisão. Em seguida abre a [amostra JSONC](fixtures/studio-exchange.jsonc), que contém uma versão conflitante, um artigo novo e um rascunho fora da seleção. A prévia conserva o título local e o artigo ainda está indisponível pela sua URL. A tecla Enter no link da versão local abre outra aba. Reabrir para revisão pelo calendário torna a substituição disponível na prévia. Escolher a substituição, selecionar o artigo e confirmar aplica apenas esses dois conteúdos.

A exportação seleciona `ensaio-local`, `artigo-novo` e `revisao-apoio-6`. A última revisão continua na segunda página da lista quando o diálogo de exportação abre. O JSON contém exatamente os três IDs e conserva a fonte Markdown, as tags por nome, as datas fornecidas e a ausência de datas em rascunhos sem data. A jornada reimporta o arquivo em outro contexto limpo e verifica o conteúdo pela interface.

Os casos complementares mostram que JSONC inválido interrompe a prévia, entradas com data inválida e IDs repetidos são inelegíveis e uma entrada independente pode ser importada. Também verificam que mudar o título numa segunda aba invalida só a substituição antiga, preserva a outra seleção e bloqueia o lote até nova escolha. O teste isolado de armazenamento verifica a proteção transacional de Concluído e o rollback de linhas e tags após falha de gravação.

## Capturas e inspeção

| Captura | Estado esperado |
| --- | --- |
| `studio-importacao-previa` | Conflito mostra títulos e descrições local e recebida. O artigo e o rascunho novos estão desmarcados. |
| `studio-conflito-bloqueado` | Versão local mostra Concluído. Substituir está desabilitado. O link local recebe foco e abre outra aba pelo teclado. |
| `studio-conflito-reaberto` | Versão local mostra Revisão. Substituir está habilitado e selecionado. |
| `studio-exportacao-selecao` | As três escolhas estão marcadas. Revisão de apoio 6 está disponível mesmo fora da página corrente. |

Abra o relatório com `pnpm exec playwright show-report`. A jornada anexa as quatro capturas, o JSON baixado como `studio-arquivo-exportado` e o resultado da comparação como `studio-comparacao-conflito`. A [referência visual do conflito](studio-exchange.spec.ts-snapshots/studio-conflito-bloqueado-chromium-linux.png) usa Chromium Linux e tolera 0,2% de diferença de pixels. O relatório mostra referência, imagem obtida e diferença quando a comparação falha. O rastro de falha fica em `test-results/` e pode ser aberto com `pnpm exec playwright show-trace <arquivo.zip>`.

Para inspecionar manualmente, execute `pnpm build` e `pnpm --filter @content-deck/web preview --host 127.0.0.1 --port 4173`. Em um perfil novo, importe somente a primeira entrada da amostra, abra o Ensaio, envie para revisão e conclua pelo calendário. Importe a mesma amostra outra vez e confira o bloqueio, a abertura do link em outra aba e a atualização da prévia após reabrir. Selecione a versão recebida e o artigo para conferir o registro de importação e as escolhas na exportação. Para a ida e volta, use um perfil independente e importe o arquivo baixado. A referência visual automatizada usa o acervo e as datas fixas do teste.

## Esquema para o agente externo

O [esquema Studio v1](../src/modules/studio-files/studio-v1.schema.json) descreve a estrutura de entrada que o [codec](../src/modules/studio-files/studio-codec.ts) aceita. O aplicativo também confere duplicatas entre entradas, campos repetidos e datas reais. A amostra mostra comentários e vírgula final aceitos na entrada. A exportação é JSON estrito.

Para regenerar o esquema após alteração autorizada do modelo, execute na raiz com Node 26.

```sh
node --input-type=module -e 'import { writeFileSync } from "node:fs"; import { studioJsonSchema } from "./apps/web/src/modules/studio-files/studio-codec.ts"; writeFileSync("./apps/web/src/modules/studio-files/studio-v1.schema.json", JSON.stringify(studioJsonSchema(), null, 2) + "\n");'
pnpm exec prettier --write apps/web/src/modules/studio-files/studio-v1.schema.json
```

O Vitest confere a equivalência entre o esquema publicado e a geração pelo modelo Zod.
