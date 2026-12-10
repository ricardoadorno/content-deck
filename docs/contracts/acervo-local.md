# Contrato do acervo local

Decisão de Engenharia para implementar a SPEC-001. As operações e os tipos descritos aqui são o desenho a materializar. [Integração entre as Changes](../../changes/refinement/SPEC-001-primeiro-recorte.md#integração-entre-as-changes)

## Fronteiras e autoridade

| Unidade local em `apps/web/src` | Superfície e autoridade |
| --- | --- |
| `app` | Compõe a instância Dexie da aba, as operações dos Modules, o relógio e a navegação. Todas as abas da mesma origem abrem o mesmo banco. Resolve `/` para Studio, `/studio/:id` para o conteúdo e `/library` para Library. Disponibiliza a construção da URL do item à UI que a consome. Uma rota de ID ausente mostra estado de item indisponível e permite voltar. |
| `modules/studio` | Cria e lê conteúdos, salva campos, muda estado e aplica importações válidas. A UI do editor coordena a sessão de escrita. |
| `modules/tags` | Possui o catálogo compartilhado, sua normalização e resolução de nomes. Os Modules do acervo são donos das associações de seus itens. |
| `modules/studio-choice` | Deriva as listas e cuida de suas preferências. Depende das leituras públicas do Studio e de tags. |
| `modules/studio-files` | Possui parsing, prévia, seleção e geração de arquivos do Studio. Usa as operações públicas do Studio para ler e gravar. |
| `modules/library` | Possui referências, imagens, mural e seu intercâmbio. Consome a superfície pública de tags. |

Os Modules usam a mesma conexão Dexie com tabelas para conteúdos, tags, preferências do Studio e referências. Cada Module define as tabelas sob sua autoridade. A composição registra as versões do banco e liga as dependências na inicialização. A primeira versão integrada, da CHG-001, contém conteúdos e tags. Preferências e referências entram em migrações aditivas, numeradas na ordem em que forem integradas sobre a última versão em uso. Cada migração preserva os dados e as tabelas existentes. Verificar tanto a criação em perfil limpo quanto a abertura a partir da versão anterior. O armazenamento das referências inclui o Blob na própria linha.

Chaves primárias são os IDs dos registros. Tags têm índice único pela chave de nome. Preferências têm chave de documento fixa. A primeira leitura usa as chaves e o conjunto necessário à derivação. Adicionar índices por consultas reais. Interações usam resultados assíncronos com resultados de domínio distinguíveis. A conexão e as tabelas ficam no código de persistência, com operações de acervo como fronteira para UI, listas, troca de arquivos e testes integrados.

## Identidade datas e revisão

- O Studio e a Library têm espaços independentes de IDs. IDs locais são gerados com `crypto.randomUUID()`. IDs externos aceitam 1 a 128 caracteres ASCII de `A–Z`, `a–z`, `0–9`, `_` e `-`, são sensíveis a maiúsculas e são preservados. Isso permite usar o ID do Studio diretamente como segmento da URL.
- `reviewDate` e `publicationDate` são datas civis válidas `YYYY-MM-DD` no calendário gregoriano. Compare por dia de calendário. Ao receber a seleção, serialize ano, mês e dia escolhidos no horário local. `createdAt` e `updatedAt` são [instantes RFC 3339 preservados e comparados com precisão exata](#instantes-rfc-3339). A criação local preenche apenas `createdAt` e uma edição local efetiva dos campos de escrita preenche `updatedAt`. Transições e tags seguem suas datas e regras próprias.
- Cada conteúdo e referência tem uma revisão interna opaca. Qualquer mutação efetiva da linha, incluindo vínculos de tags, muda sua revisão. A comparação de revisão ocorre dentro da transação que leu a linha atual. Versões internas servem à concorrência e ficam fora do formato de intercâmbio. Renomear uma tag só muda o catálogo. As leituras com nomes consultam o catálogo atual.
- Leituras de UI devem observar as mudanças confirmadas do próprio acervo, inclusive em outra aba. Usar consultas reativas do Dexie onde houver consumidor. Operações que retornam nomes e dados conjuntamente, como exportações, obtêm uma leitura consistente das tabelas necessárias. Usar apenas trabalho IndexedDB ou síncrono dentro da transação. Ler arquivos, decodificar imagens e aguardar decisões da UI ocorre antes dela. O sucesso da escrita é a resolução da transação, inclusive para o badge. [Transações Dexie](https://dexie.org/docs/Dexie/Dexie.transaction())

### Instantes RFC 3339

`createdAt` e `updatedAt` permanecem opcionais. Ao importar um valor válido, guardar e exportar a string decodificada do JSON sem mudar offset, caixa de `T` ou `Z`, dígitos da fração ou zeros finais. Os timestamps com offset `-00:00` têm horário UTC conhecido e usam offset zero para a comparação, preservando a grafia recebida. A fração RFC 3339 tem um ou mais dígitos quando presente. O contrato aceita frações abaixo de 1 ms e segundos intercalares válidos. [RFC 3339 §4.3 e §5.6–5.7](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6) · [RFC 9557 §2](https://www.rfc-editor.org/rfc/rfc9557.html#section-2)

Para comparar, derivar uma chave `(segundo UTC inteiro, fase, dígitos da fração)` em memória. Validar o calendário gregoriano e os campos de hora e offset antes de aplicar o offset em minutos. Usar o segundo UTC sem fração e fase 0 para instantes comuns. Para `:60`, usar como âncora o segundo UTC obtido ao resolver `:59` com o mesmo offset, verificar que esse segundo precede uma inserção confirmada, e usar fase 1. Comparar em ordem a âncora, a fase e a fração como dígitos decimais com zeros implícitos à direita. Assim, todo o segundo intercalar fica depois do segundo comum anterior e antes do próximo segundo comum. A comparação tem igualdade entre offsets equivalentes e entre frações que diferem apenas por zeros à direita. A ordenação descendente de atividade desempata por ID somente quando os instantes forem iguais. Datas ausentes continuam no fim. [RFC 3339 §5.1 e §5.7](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7)

Manter a lista de eventos UTC confirmados junto ao interpretador, com fonte e revisão auditáveis e disponível offline. A lista pode partir dos deltas do boletim IERS, tomando a primeira linha como base. Aplicar a validação de inserções depois de converter o offset. A mesma fonte identifica eventual segundo removido, para invalidar o `:59` inexistente no fim daquele minuto UTC. Para um `:60` posterior à cobertura confirmada, informar que o evento não pôde ser validado pela lista local. Atualizar a lista versionada quando o IERS anunciar novo evento. Instantes ordinários permanecem elegíveis além da cobertura da lista. [Tabela IERS](https://hpiers.obspm.fr/iers/bul/bulc/Leap_Second.dat) · [Bulletin C](https://datacenter.iers.org/data/html/bulletinc-072.html)

A recência continua usando o dia local do navegador, obtido do segundo UTC da chave. No segundo intercalar, a âncora dá o dia local do segundo anterior à virada. Ela é suficiente para projetar o dia. A chave completa continua sendo a fonte da ordem e a string original, da exportação. Se a interface mostra apenas o dia, usar o dia civil projetado como valor de `<time datetime>`, quando representável. A sintaxe HTML tem precisão e segundos diferentes do contrato de arquivo. [Sintaxe HTML de datas e horas](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#times)

## Operações de conteúdo do Studio

A leitura por ID retorna o conteúdo com sua revisão, ou ausência. A leitura reativa do acervo expõe ID, estado, título, descrição, corpo, datas e IDs de tags. A criação fornece novo ID e abre o registro em Rascunho depois do commit, com textos vazios, nenhuma tag e datas de revisão e publicação ausentes. Os três campos de escrita são texto. A descrição mantém o valor integral, sem limite de caracteres no editor neste recorte. A apresentação pode limitar seu espaço visual.

| Operação semântica | Garantia ao confirmar |
| --- | --- |
| Salvar campos de escrita | Recebe ID, revisão esperada e os campos alterados. Confere a existência, o estado editável e a revisão, grava só os campos aceitos e retorna a revisão confirmada. Uma edição igual ao valor persistido é inócua. |
| Enviar para Revisão | Exige Rascunho e data civil válida. Grava Revisão e a data de revisão. |
| Concluir | Exige Revisão e data civil válida, passada, atual ou futura. Grava Concluído e a data de publicação imediatamente. Preserva a data de revisão. |
| Reabrir para Revisão | Exige Concluído e nova seleção de data civil. Grava Revisão, troca a data de revisão e remove a data de publicação na mesma operação. |
| Associar ou desassociar tag | Confere a existência do item e da tag. Altera o conjunto de IDs, inclusive em Concluído. Repetir a mesma intenção é inócuo. |
| Importar seleção do Studio | Recebe apenas escolhas elegíveis e o estado observado para cada alteração. Resolve tags e aplica a seleção inteira conforme o [contrato de intercâmbio](intercambio-local.md#confirmação-e-concorrência). |

Rascunho tem revisão e publicação ausentes. Revisão exige a data de revisão e tem publicação ausente. Concluído exige data de publicação e pode trazer data de revisão quando importado. Conteúdo concluído mantém título, descrição e corpo protegidos no armazenamento, inclusive diante de evento atrasado. Alterar estado pela interface usa a revisão conhecida. Uma linha que mudou recebe resultado de conflito, com releitura, sem sobrescrita.

As falhas distinguem item ausente, operação vedada pelo estado, versão desatualizada, entrada inválida e falha de armazenamento. Em erro de persistência, a operação pode devolver a classe do erro e se o abortamento foi reconhecido como transitório. A UI preserva o texto pendente conforme o [fluxo de escrita](../flows/primeiro-recorte.md#escrita-local-e-transições).

### Forma das fronteiras de leitura e escrita

| Chamador | Dados fornecidos | Resultado necessário |
| --- | --- | --- |
| Rota do editor | ID da URL. | Item com campos de escrita, datas, estado, IDs de tags e revisão interna, ou ausência. |
| Sessão do editor | ID, revisão esperada e alteração parcial de título, descrição ou corpo. Nas transições, ação e data civil. | Item confirmado com revisão nova ou resultado de domínio que preserve a edição pendente. |
| Escolha | Acesso à leitura reativa do Studio e do catálogo. | Coleção de itens e nomes atuais por ID de tag. O Module de escolha mantém a projeção de listas. |
| Prévia | IDs reconhecidos no arquivo. | Para cada ID, ausência observada ou revisão, estado e os dados de exibição atuais. |
| Confirmação | Conjunto de inserções e substituições selecionadas. Cada uma leva o conteúdo validado e a expectativa de ausência ou revisão observada. | Lote confirmado ou falha sem aplicação, com indicação dos IDs que exigem nova prévia quando houver conflito. |
| Exportação | IDs selecionados. | Registros e nomes de tags lidos de uma visão consistente, ou indicação de seleção desatualizada. |

## Superfície compartilhada de tags

Um registro guarda um ID opaco local, o nome de exibição e uma chave única. Preparar o nome com trim e Unicode NFC. A chave usa NFC e caixa minúscula independente de localidade, preservando acentos. Nomes vazios após trim são inválidos. Criar ou resolver reaproveita a tag existente pela chave. Renomear preserva o ID, aceita alteração de caixa de um mesmo nome e rejeita colisão com outra tag sem fundir registros.

Expor catálogo reativo, resolução por IDs e operações de criar ou resolver e renomear. A criação com associação ocorre em uma transação que inclui catálogo e linha proprietária. Itens do Studio e da Library guardam IDs distintos de tag sem duplicatas e exibem sempre o nome do catálogo. Filtros persistem IDs. Tags de arquivos usam nomes para portabilidade. A palavra normalizada para busca textual usa as regras da escolha e tem finalidade diferente da chave única do catálogo. [Arquivo e tags portáveis](intercambio-local.md#convenções-comuns)

## Leitura e preferências da escolha

A capacidade de escolha recebe a leitura do Studio, o catálogo e o dia civil atual do navegador. A derivação é determinística e não grava no acervo. Dá para testá-la com entradas preparadas. Os [padrões e janelas aprovados](../../changes/refinement/SPEC-001-primeiro-recorte.md#chg-002-listas-busca-e-preferências) são a fonte das políticas de produto.

1. Em ordem visual configurada, atribuir cada item à primeira lista em que for elegível. A Geral recebe o saldo.
2. Ordenar dentro de cada lista pela política aplicável. Datas ausentes ficam ao fim onde forem elegíveis. Empatar por comparação estável de ID ascendente. Para a Geral sem ordenação explícita, usar atualização ou criação mais recente, com as mesmas regras de ausência e empate.
3. Na Geral, aplicar termo, estado e todas as tags selecionadas antes de paginar. Normalizar texto para minúsculas, remover marcas diacríticas e dividir a consulta por espaços em branco. Todas as palavras precisam ocorrer no conjunto formado por título, descrição, corpo e nomes atuais das tags. Estado e tags têm filtros próprios.
4. Paginar o resultado de cada grupo e manter sua página no intervalo válido. Mudanças na página não alteram a atribuição. Aplicar a janela de recência de rascunhos ao dia local de atualização, ou de criação se ela estiver ausente. Em Concluídos, aplicar a janela à publicação civil e admitir as datas futuras aprovadas. Usar aritmética de dias civis e recalcular ao trocar o dia local.

Persistir um documento versionado de preferências, inicialmente versão 1, com a ordem visual, IDs de listas, critérios, ordenações, filtros e tamanho de página válido de cada lista configurável. A página corrente fica no estado da interação. Ler os padrões aprovados quando lá não houver configuração válida. A derivação é calculada em memória. A exportação lê o acervo de origem.

## Referências da Library

A Library expõe criação direta, leitura reativa e gravação atômica de importação. Cada referência possui ID, revisão interna, título opcional, IDs de tags e uma variante. Texto guarda a fonte digitada e precisa ter conteúdo além de espaços. Imagem guarda um Blob validado e seu tipo de mídia. O contrato de mídia é comum à entrada direta e ao arquivo. [Mídia e limites](intercambio-local.md#mídia-e-limites-da-library)

O Blob é armazenado com os demais campos da referência, o que permite substituir texto por imagem ou o inverso sem estado intermediário. Na apresentação, criar uma URL de objeto para o Blob atual e liberá-la quando o cartão trocar de Blob ou desmontar. A URL é efêmera para a tela. O intercâmbio serializa o binário armazenado. [URLs de objeto](https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL_static)
