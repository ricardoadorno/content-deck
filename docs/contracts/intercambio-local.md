# Contratos de intercâmbio local

Versões iniciais para materializar na CHG-003 e na CHG-004. Os exemplos são válidos sob este desenho. Publicar os esquemas legíveis por máquina junto aos respectivos fluxos quando os Tickets os implementarem. As validações semânticas abaixo complementam os esquemas. [Spec de origem](../../changes/refinement/SPEC-001-primeiro-recorte.md)

## Convenções comuns

- UTF-8. Cada formato tem seu próprio discriminador `format`, `version: 1` e sua coleção. Objeto raiz inválido, sintaxe inválida, formato errado ou versão desconhecida impedem a prévia seletiva. Campos desconhecidos no envelope impedem a prévia. Campos desconhecidos de uma entrada a tornam inelegível e apontam seu caminho. Chaves repetidas na árvore do documento são inválidas no envelope ou na respectiva entrada.
- O ID usa a gramática do [acervo](acervo-local.md#identidade-datas-e-revisão). IDs duplicados dentro da mesma coleção tornam todas as suas ocorrências inelegíveis, mesmo se outra parte de uma das ocorrências for inválida. Identificar erros por posição, ID quando reconhecido e campo. Entradas independentes válidas continuam selecionáveis.
- Tags no arquivo são nomes portáveis. Resolver pelo nome normalizado do catálogo na confirmação, reaproveitar a identidade local ou criar uma tag e deduplicar o conjunto. A prévia não cria tags. Um nome antigo ainda presente em arquivo é resolvido pelo catálogo atual. O formato inicial não carrega aliases de renomeação.
- Exportar JSON estrito e somente IDs explicitamente selecionados, por leitura do acervo inteiro, incluindo todos os dados que cada formato promete preservar. Se algum selecionado sumir antes de gerar o arquivo, pedir atualização da seleção. Versões locais de concorrência, preferências e dados internos do navegador ficam no acervo.

## Arquivo Studio versão 1

Entrada JSON ou JSONC. Aceitar comentários e vírgula final e tratar qualquer diagnóstico sintático do parser como erro do arquivo. Usar um parser JSONC com acesso à árvore para detectar propriedades repetidas antes que a conversão em objeto oculte duplicatas. Saída JSON com envelope `content-deck.studio` e coleção `items`. [JSONC Parser](https://github.com/microsoft/node-jsonc-parser)

```json
{
  "format": "content-deck.studio",
  "version": 1,
  "items": [
    {
      "id": "rascunho-1",
      "status": "draft",
      "title": "",
      "description": "Contexto para a próxima sessão",
      "body": "## Ideia\n\nPrimeiro parágrafo.",
      "tags": ["Escrita"]
    }
  ]
}
```

| Campo de item | Valor aceito |
| --- | --- |
| `id`, `status` | Obrigatórios. Estado é `draft`, `review` ou `done`. |
| `title`, `description`, `body` | Strings opcionais na entrada, assumem texto vazio se omitidas. A saída leva os três campos, preservando texto integral e Markdown original. |
| `tags` | Array opcional de nomes na entrada, assume lista vazia. Sempre presente na saída. |
| `createdAt`, `updatedAt` | Strings opcionais de [instantes RFC 3339](acervo-local.md#instantes-rfc-3339), com os dígitos e o offset originais. Omitir quando ausentes, na entrada e na saída. |
| `reviewDate`, `publicationDate` | Datas civis. `draft` omite ambas. `review` exige `reviewDate` e omite `publicationDate`. `done` exige `publicationDate` e pode preservar `reviewDate`. |

Campos opcionais aceitam omissão. Tipo incompatível ou `null` torna a entrada inelegível. A validação verifica datas reais, incluindo dias inválidos e ano bissexto. O JSONC não traz campo de especificação independente ou vencimento separado de revisão.

O esquema publicado descreve a forma dos instantes, incluindo a possibilidade de `:60` e da fração de tamanho variável. O mesmo interpretador usado para a ordenação valida calendário, offset e ocorrência do segundo intercalar em execução. Uma falha fica associada ao campo da entrada. O esquema estrutural precisa aceitar os exemplos válidos do contrato, inclusive quando um validador genérico de datas adota um perfil mais estreito.

A interface de substituição de um conteúdo local Concluído exige reabertura na página desse conteúdo. A regra incide sobre o **estado local atual**. Uma versão de arquivo válida pode representar um Concluído. Sua data de publicação e proteção de escrita valem após a importação.

## Arquivo Library versão 1

Entrada e saída são JSON estrito. A embalagem única `content-deck.library` leva os binários incorporados como base64 padrão com padding, sem prefixo de URL, de modo que a seleção possa ser levada a outro navegador em um arquivo só.

```json
{
  "format": "content-deck.library",
  "version": 1,
  "references": [
    {
      "id": "referencia-1",
      "kind": "text",
      "title": "Nota",
      "text": "Trecho de referência.",
      "tags": ["Escrita"]
    }
  ]
}
```

Cada entrada exige `id` e `kind`, admite `title` opcional e `tags` como no Studio. Em `kind: "text"`, exige `text` com conteúdo e preserva seu valor integral. Em `kind: "image"`, exige `mediaType` e `data`. Os dois formatos de entrada são mutuamente exclusivos. A saída emite as tags e omite título ausente.

### Mídia e limites da Library

A primeira versão aceita PNG, JPEG e WebP, com respectivos tipos `image/png`, `image/jpeg` e `image/webp`. A entrada direta e a importação validam tamanho, formato real e possibilidade de decodificação antes da prévia ou gravação. Nome, extensão e MIME informado pelo arquivo são metadados. A mídia confirmada usa bytes validados e o tipo reconstituído. Validar coerência do tipo declarado no intercâmbio. SVG, URLs remotas e outros formatos ficam fora do formato v1.

Limites técnicos iniciais de **10 MiB por imagem decodificada de base64** (tamanho dos bytes da imagem) e **32 MiB por arquivo Library UTF-8**, inclusive a saída. Medir o arquivo antes de ler, estimar o tamanho binário pelo base64 antes de alocar e verificar o limite novamente após decodificar. Uma entrada acima do limite ou inválida fica inelegível se o envelope puder ser lido. Exceder o limite do arquivo bloqueia a operação com motivo. Se a seleção de exportação ultrapassar o limite, pedir uma seleção menor antes do download. Falha de cota no IndexedDB tem tratamento separado e aborta o lote. Esses tetos limitam o custo da embalagem JSON e mantêm exportações v1 importáveis pelo mesmo fluxo.

## Confirmação e concorrência

A prévia é leitura sem efeitos. Associa a cada item elegível a expectativa observada de ausência ou a revisão da linha local, mais os dados de exibição da decisão. Para conflito, manter preserva a linha inteira e substituir aplica o item válido da versão do arquivo com o mesmo ID. A decisão da pessoa é vinculada à revisão que a prévia mostrou.

1. Ao confirmar, ignorar linhas fora da seleção e escolhas de manter. Abrir uma transação de escrita para os registros a aplicar e para o catálogo de tags.
2. Reler todas as linhas a aplicar. Se a presença ou revisão diferir, abortar as alterações pendentes e atualizar a prévia. Invalidar apenas as escolhas que perderam a referência e pedir confirmação explícita do lote atualizado. Em Studio, se houver Concluído local, abortar a tentativa de substituição ainda que a revisão coincida.
3. Se a versão local for reaberta em outra aba, a prévia pode atualizar a elegibilidade por leitura reativa. O usuário vê a versão atual e confirma a escolha atualizada. Estar elegível na UI não substitui a checagem transacional.
4. Se todas as expectativas e invariantes forem atendidas, resolver nomes de tag e gravar o conjunto integral na mesma transação. Falha em qualquer escrita aborta todo o lote, incluindo novas tags e entradas binárias. A UI só confirma após o commit.

Studio e Library têm formatos, parsers e operações de acervo próprios. Esse protocolo de prévia e confirmação é uma garantia compartilhada. A extração de implementação comum depende do que os dois fluxos efetivamente repetirem.
