# Roteiro do VAL-001

A [jornada de escrita](studio-writing.spec.ts) usa o build servido no Chromium. Cada cenário começa em um contexto de navegador limpo e cria dados fictícios. O cenário principal usa a interface do Studio e o IndexedDB real. A data do navegador fica em 9 de dezembro de 2026 no fuso de Bahia. As capturas usam tema claro, fontes carregadas e viewport de 1280 × 900 ou 320 × 900.

## Reprodução

Na raiz do repositório, registre a revisão e as versões usadas. Use Node 26 e pnpm 12.26.0, conforme a [toolchain](../../../docs/contracts/toolchain.md). Em ambiente novo, instale as dependências antes de rodar a jornada.

```sh
git rev-parse HEAD
git status --short
node --version
pnpm --version
pnpm exec playwright --version
pnpm test:e2e apps/web/tests/studio-writing.spec.ts
```

Em um checkout recém-criado, use `pnpm install --frozen-lockfile` e provisione o Chromium e suas bibliotecas com `pnpm exec playwright install --with-deps chromium`. O comando `pnpm test:e2e` inclui essa jornada na suíte completa.

O cenário principal cria um rascunho, escreve e formata o corpo no próprio campo. Move o cursor para revelar o marcador da primeira linha, cria e renomeia uma tag, volta ao Studio, reabre a URL e recarrega. Em seguida agenda a revisão, conclui com data passada, verifica a escrita protegida e desassocia e reassocia a tag. Por fim, reabre para revisão, acrescenta uma linha ao corpo e verifica a edição após nova recarga.

Os outros cenários do mesmo comando verificam dois rascunhos distintos, descrição integral e gravação ao voltar, falha com recuperação, conclusão com data futura e duas confirmações reais do IndexedDB liberadas em sequência. Nesse último caso, a primeira confirmação precisa deixar o badge pendente até a segunda. Os testes de Markdown, conflito entre abas e migração de tags também rodam na suíte completa. [Verificações de implementação](studio-drafts.spec.ts)

## Capturas e inspeção manual

| Captura | Estado esperado |
| --- | --- |
| `editor-salvo` | Título “Roteiro da oficina”, descrição e corpo reaparecem após recarga. A linha “Ideia” está formatada, a tag “Oficina editorial” está associada e o badge indica “Salvo localmente”. |
| `calendario-revisao` | O botão Enviar para Revisão abre o calendário de dezembro de 2026. O botão fica visível e o foco entra no calendário. |
| `editor-concluido` | Metadados à direita mostram Concluído, revisão em 09/12 e publicação em 08/12. Os três campos estão protegidos e a tag continua disponível. |
| `editor-reaberto` | A revisão aparece em 10/12. A publicação foi removida, o corpo é editável e a nova linha reaparece após recarga. |
| `editor-estreito` | O conteúdo e os metadados ficam acessíveis em uma coluna. A tecla Tab move o foco do link Voltar ao Studio ao título e não há rolagem horizontal. |

Para repetir manualmente, rode `pnpm build` e `pnpm --filter @content-deck/web preview --host 127.0.0.1 --port 4173`. Abra `http://127.0.0.1:4173/` em perfil novo e use a interface. Faça o mesmo percurso da tabela, escolhendo uma data de publicação anterior ao dia local e outra data de revisão ao reabrir. Confira os estados, a visibilidade do foco e a reabertura pela URL. A imagem de referência depende da data fixa do teste automatizado.

## Relatório e comparação visual

Abra o relatório com `pnpm exec playwright show-report`. Na jornada principal, os anexos PNG têm os nomes da tabela, mesmo quando o teste passa. Compare a região do editor concluído com a [referência do Chromium em Linux](studio-writing.spec.ts-snapshots/editor-concluido-chromium-linux.png). A comparação tolera até 0,2% de pixels diferentes. A versão do navegador e a rasterização do sistema podem influenciar o resultado.

Se a comparação falhar, o relatório exibe esperado, obtido e diferença. Inspecione esses arquivos antes de registrar se houve mudança de layout ou diferença de ambiente. A reprodução usa a referência versionada. Atualize-a somente se o novo resultado visual tiver sido revisado.

Em caso de falha, veja o passo, o resultado esperado e as capturas que chegaram a ser geradas. O rastro fica em `test-results/` e pode ser aberto com `pnpm exec playwright show-trace <arquivo.zip>`. Ao guardar o resultado, registre a revisão, o comando, as versões, o cenário e quaisquer limitações do ambiente.
