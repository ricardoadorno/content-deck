# SPEC-001 — Refinamento técnico do primeiro recorte

Specs para CHG-001 a CHG-005. A composição segue as [fronteiras da aplicação](../../docs/architecture/overview.md#fronteiras-de-execução), a [topologia do monorepo](../../docs/architecture/topology.md) e os [compromissos compartilhados](requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados). Produto aprovou as decisões de listas, arquivos do Studio e Library nesta rodada. Cada Change continua responsável por sua implementação e aceitação.

## Integração entre as Changes

- O App compõe navegação, layout e recursos do navegador. O Studio abre em `/`, com uma URL estável por conteúdo que funciona ao recarregar ou abrir outra aba. A Library tem sua própria rota. A UI usa os exports públicos do [DeckJam UI](../../docs/design/design-system.md#origem-e-superfície-pública).
- A CHG-001 é a primeira consumidora da persistência semântica do Studio e entrega uma superfície local de tags compartilhada com identidade estável. As associações e os filtros referenciam a identidade da tag. Renomear altera o nome na fonte, preservando os vínculos. CHG-002 e CHG-004 leem essa superfície. CHG-003 resolve tags de arquivo pelo mesmo mecanismo, conforme o contrato de intercâmbio.
- O Studio fornece leitura do acervo, leitura por identidade e operações que preservam as regras de edição e transição. CHG-002 deriva a organização das listas. CHG-003 usa as operações do acervo para confirmar alterações. A Library controla suas próprias referências e seu fluxo de arquivos.
- Usar Dexie com IndexedDB e transações nas operações que exigem integridade conjunta. Manter código no App web e nas suas unidades locais conforme a autoridade de cada parte. O desenho de schema, índices e migrações acompanha o primeiro uso real. [Persistência local](../../docs/design/persistence.md#unidade-de-autoridade)
- A CHG-005 fornece a base executável. CHG-002 e CHG-003 podem verificar regras com acervo preparado antes da integração com a CHG-001. A CHG-004 pode verificar texto, imagens e mural independentemente dos arquivos do Studio. A integração de tags depende da superfície comum da CHG-001.

## CHG-001 Editor e persistência

[Change](../CHG-001-escrita-e-revisao-studio/change.md#diretrizes-de-produto-para-o-editor) · [Requisitos](requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio)

- Persistir a fonte Markdown como texto. A formatação é uma apresentação do mesmo campo. Ao digitar `## Ideia`, formatar a linha e ocultar `##`. Ao voltar à linha, expor o marcador para edição. A prova do mecanismo previsto com CodeMirror deve cobrir cursor, seleção, desfazer e reabertura com a fonte intacta. Engenharia compatibiliza a solução com o [desenho de edição e apresentação](../../docs/design/content-processing.md#texto-editável). Remark entra quando houver uso de análise ou transformação estrutural.
- Tratar a descrição como texto de propósito livre. A composição das listas pode limitar o espaço visual mantendo o valor disponível para consulta. Se o contrato pedir um limite de armazenamento que restrinja a escrita, confirmar esse efeito em Produto e aplicá-lo de modo consistente no editor e na importação.
- Serializar a gravação do texto por item, mantendo a edição mais recente pendente até confirmação. Enquanto houver edição posterior, o badge continua pendente. Ao voltar pelo link do Studio ou aplicar uma transição, pedir a gravação da edição em aberto antes de prosseguir. Se houver falha, manter o texto disponível no editor, indicar o erro no badge e reexecutar a gravação quando a falha for recuperável. Registrar diagnósticos locais com categoria e operação, sem incluir conteúdo privado. Engenharia define os erros recuperáveis e os limites de repetição.
- Selecionar data aplica a ação de estado. Concluir aceita data de calendário passada ou futura e bloqueia a escrita assim que a gravação confirma. Reabrir requer nova data de revisão, limpa publicação e libera escrita. Persistir os campos que fazem parte da transição de forma indivisível. Uma escrita atrasada deve respeitar o estado persistido. As tags continuam editáveis em Concluído.
- Verificar dois rascunhos vazios com IDs distintos, reabertura após recarga, sequência de edições com confirmação atrasada, falha de gravação, calendário em cada ação, proteção em Concluído, reabertura e renomeação da mesma tag no Studio e na Library.

## CHG-002 Listas, busca e preferências

[Change](../CHG-002-escolha-no-studio/change.md#context) · [Requisitos](requirements/REQ-001-primeiro-recorte-content-deck.md#escolher-trabalho-no-studio)

- Derivar as listas a partir do acervo e das preferências. Atribuir cada conteúdo à primeira lista configurada para a qual é elegível, em ordem visual. Ordenar e paginar dentro de cada grupo. Aplicar termo, estado e tags ao saldo da Geral. A configuração persiste localmente. A página corrente é estado da interação e volta a uma página válida quando o conjunto diminui.
- Usar a busca textual sem distinção de maiúsculas ou acentos, como no protótipo. Cada palavra pesquisada precisa ocorrer nos campos indexados. Título, descrição, corpo e nomes de tags dão cobertura à escolha e à retomada. Persistir seleção de tags por identidade quando fizer parte da preferência, para que a renomeação conserve o filtro.
- **Padrões aprovados.** Todas as Revisões entram na lista, ordenadas pela data de revisão ascendente, com os vencidos primeiro. Concluídos dos últimos 30 dias aparecem pela data de publicação mais recente, incluindo os já concluídos com data futura. Rascunhos editados nos últimos sete dias aparecem pela edição mais recente. Rascunhos recém-criados usam a criação se ainda não houver edição. Os itens sem data apropriada para recência ficam na Geral. Com várias tags selecionadas, exigir todas. Marcar hoje e os três dias seguintes como próximos e distinguir os vencidos.
- Calcular a recência pelo dia local do navegador. Para janelas de sete e 30 dias, incluir hoje e respectivamente os seis e 29 dias anteriores. Dias de revisão ou publicação selecionados no calendário conservam a data civil informada. Na ordenação, empatar por identidade para manter a paginação estável. Datas ausentes ficam ao fim quando o item for elegível sem data.
- Verificar seis itens numa lista de cinco por página, reordenação de duas listas sobrepostas, busca sobre o saldo da Geral, combinação de filtros, cálculo em torno da virada de dia e restauração de preferências. Conferir navegação e tooltip por teclado no navegador.

## CHG-003 Intercâmbio do Studio

[Change](../CHG-003-arquivos-studio/change.md#context) · [Requisitos](requirements/REQ-001-primeiro-recorte-content-deck.md#importar-e-exportar-conteúdos-do-studio)

- Separar leitura e validação do arquivo, prévia e gravação. JSONC de entrada e JSON de saída compartilham o contrato semântico. Usar identificador obrigatório e estável para cada conteúdo, estado e campos previstos no recorte. Preservar datas válidas informadas e a ausência de datas de criação e edição. Preservar a fonte Markdown. Engenharia fixa a versão, os nomes dos campos, o formato de datas e o esquema legível pelo agente externo.
- Na prévia, uma falha que impede ler o arquivo interrompe a operação. Entradas identificáveis mas inválidas ficam inelegíveis, com indicação do motivo. IDs repetidos no mesmo arquivo ficam inelegíveis até correção do arquivo, evitando selecionar uma versão arbitrariamente. Itens válidos e independentes continuam selecionáveis.
- Ao confirmar, reler as identidades selecionadas na mesma transação que aplica as alterações. Um Concluído local precisa ser reaberto por sua própria operação. Se o item mudar desde a prévia, mostrar a versão atual e pedir nova escolha antes de substituí-lo. A reabertura em outra aba atualiza a elegibilidade do item. Confirmar o lote selecionado com efeito íntegro, sem aplicar resoluções invalidadas nem gravar itens fora da seleção.
- A exportação consulta todo o acervo e materializa apenas os IDs confirmados. Testar ida e volta, datas ausentes, duplicatas no arquivo, seleção parcial, mudança em outra aba e exportação além da página visível.
- **Dados aprovados.** Usar descrição e data de revisão para resumo e prazo. A primeira versão do arquivo tem esses campos como referência para o agente externo. O contrato de entrada deve indicar campos fora do esquema para evitar descarte silencioso.

## CHG-004 Acervo e intercâmbio da Library

[Change](../CHG-004-referencias-library/change.md#context) · [Requisitos](requirements/REQ-001-primeiro-recorte-content-deck.md#guardar-referências-na-library)

- Modelar referência como texto ou imagem com identidade estável e associações às mesmas tags do Studio. Persistir imagem como binário com tipo de mídia, de modo que renderização, recarga e exportação funcionem sem rede. Gravar referência e binário juntos quando forem armazenados separadamente. O mural adapta o número de colunas, preservando acesso aos cartões em tela estreita e pelo teclado.
- Separar leitura do arquivo e validação da seleção e da gravação. Usar formato da Library com identificação própria e levar os binários das imagens selecionadas no arquivo exportado. A confirmação usa as operações da Library para preservar identidades e tags. Engenharia define embalagem, mídia aceita e limites depois de confirmar a experiência de entrada.
- **Fluxo aprovado.** Adicionar diretamente com texto digitado ou imagem selecionada do dispositivo. Usar título opcional e tags como metadados de organização. Na troca, selecionar cartões na prévia ou exportação e escolher manter a versão local ou substituir a referência quando houver conflito de identidade.
- Verificar texto e imagem real após recarga, coexistência no mural, tag renomeada no Studio e refletida na Library, exportação seletiva e reimportação dos itens com seus textos, imagens e associações.

## CHG-005 Fundação e evidência

[Spec da fundação](../CHG-005-scaffold-tecnico/spec.md#checkout-executável-e-verificável) · [Integração da UI no workspace](../CHG-005-scaffold-tecnico/change.md#integração-da-ui-no-workspace)

- O checkout já contém Vite, React Router, DeckJam UI via workspace e o workflow compartilhando os comandos locais. A integração local superou a dependência Git que bloqueava a validação histórica. A verificação hospedada continua sem evidência no registro atual.
- Durante o refinamento, `pnpm check` passou no checkout local sobre `687c148`. Os dois testes Playwright passaram após carregar as bibliotecas e a configuração de fontes do Chromium previamente extraídas em diretório temporário. Essas verificações usam a infraestrutura instalada no ambiente local.
- As jornadas de produto entram nas Changes proprietárias, reutilizando a toolchain, o grafo e os testes de navegador. A próxima avaliação independente da CHG-005 usa o checkout atual, a instalação congelada e o workflow com a origem local do Package como referência. [Verificação do scaffold](../CHG-005-scaffold-tecnico/plan.md#verificação-do-scaffold)

## Decomposição inicial

| Change | Unidades de execução | Dependência para integração |
| --- | --- | --- |
| CHG-001 | [Escrita local](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-01-criar-e-retomar-um-rascunho), [Markdown](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-02-formatar-markdown-no-campo), [transições](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-03-revisar-concluir-e-reabrir) e [tags](../CHG-001-escrita-e-revisao-studio/tickets.md#tkt-001-04-organizar-tags-compartilhadas). | Base executável da CHG-005. |
| CHG-002 | [Listas](../CHG-002-escolha-no-studio/tickets.md#tkt-002-01-escolher-trabalho-nas-listas) e [busca e preferências](../CHG-002-escolha-no-studio/tickets.md#tkt-002-02-buscar-e-personalizar-o-studio). | Leitura, URL de item e identidade de tags da CHG-001. |
| CHG-003 | [Importação](../CHG-003-arquivos-studio/tickets.md#tkt-003-01-importar-conteúdos-com-prévia-e-conflitos) e [exportação](../CHG-003-arquivos-studio/tickets.md#tkt-003-02-exportar-conteúdos-selecionados). | Operações do acervo, tags e reabertura da CHG-001. |
| CHG-004 | [Acervo e mural](../CHG-004-referencias-library/tickets.md#tkt-004-01-guardar-referências-no-mural) e [intercâmbio](../CHG-004-referencias-library/tickets.md#tkt-004-02-trocar-referências-selecionadas). | Identidade compartilhada de tags da CHG-001. |
| CHG-005 | [Reavaliação independente da fundação existente](#chg-005-fundação-e-evidência). | Checkout com o Package local e acesso à evidência de CI. |

Handoff incorpora as decisões de produto aos requisitos, incluindo as [diretrizes da CHG-001](../CHG-001-escrita-e-revisao-studio/change.md#diretrizes-de-produto-para-o-editor). Engenharia confirma os contratos incidentes antes de executar os tickets que dependem deles. As regras de listas podem ser verificadas com dados preparados enquanto o contrato de leitura converge. A avaliação hospedada da fundação segue com Validator e é independente do refinamento de produto.

## Validação automatizada por Change

Cada ticket de validação entrega uma jornada executável pela fronteira real da Change, com roteiro de reprodução e capturas. O Executor materializa a automação e registra a execução do ticket. Validator reexecuta a jornada no checkout avaliado, examina os estados e as evidências e decide o veredito da Change. Os testes de unidade e integração dos tickets de implementação continuam úteis para isolar regras e falhas.

| Change | Necessidades verificadas pela jornada | Ticket de validação |
| --- | --- | --- |
| CHG-001 | Escrever, preservar e retomar um conteúdo, organizar tags e mudar de estado. | [VAL-001](../CHG-001-escrita-e-revisao-studio/validation-ticket.md#val-001-validar-a-jornada-de-escrita-no-studio) |
| CHG-002 | Escolher e abrir um trabalho pela organização das listas e da busca. | [VAL-002](../CHG-002-escolha-no-studio/validation-ticket.md#val-002-validar-a-escolha-de-trabalho-no-studio) |
| CHG-003 | Trazer conteúdo de um agente externo e levar exatamente os itens escolhidos. | [VAL-003](../CHG-003-arquivos-studio/validation-ticket.md#val-003-validar-a-troca-de-arquivos-do-studio) |
| CHG-004 | Guardar, consultar e trocar referências de texto e imagem usando tags compartilhadas. | [VAL-004](../CHG-004-referencias-library/validation-ticket.md#val-004-validar-o-acervo-e-a-troca-da-library) |
| CHG-005 | Reproduzir a fundação executável e verificar o consumo do DeckJam UI. | [VAL-005](../CHG-005-scaffold-tecnico/validation-ticket.md#val-005-validar-a-fundação-e-o-deckjam-ui) |

### Execução e evidências

1. Rodar pelo [contrato existente da toolchain](../../docs/contracts/toolchain.md), com Playwright e Chromium sobre o build servido. As jornadas usam armazenamento real do navegador e, onde pertinente, upload, download e uma segunda aba no mesmo contexto. Uma jornada de ida e volta usa outro contexto limpo para comprovar portabilidade. Dados sintéticos podem preparar o estado inicial. As operações que o ticket pretende validar são acionadas pela interface ou pela fronteira pública indicada.
2. Cada ticket entrega um roteiro versionado junto ao teste. Documentar o comando seletivo, ambiente, preparo dos dados, sequência observável, resultados esperados e localização das saídas. Incluir como abrir o relatório ou rastreamento, interpretar falhas e repetir os pontos de inspeção manual. Reutilizar o comando integral `pnpm test:e2e` para a execução normal.
3. Anexar as capturas nomeadas de cada ponto indicado ao resultado da execução, inclusive quando os testes passam. Usar dados fictícios, dimensões e tema definidos, fontes prontas e horário fixado onde o resultado depende do calendário. Nos estados com composição estável, comparar por imagem regiões relevantes com uma referência revisável. Registrar diferenças visuais para inspeção. Usar asserções de geometria, visibilidade ou foco e axe onde o ticket os indicar.
4. Produzir relatório com sucesso ou falha, capturas e rastros de falha. Identificar revisão, comando, ambiente e cenário. As saídas podem ficar em `test-results/` ou no armazenamento de artefatos do runner. Validator escolhe quais resultados referenciar no registro de evidências da Change. Divergências no comportamento observado são registradas e encaminhadas à responsabilidade que pode corrigi-las.

Usar o nome de captura indicado no ticket como nome do anexo Playwright. Nos pontos de comparação por imagem, expor a referência e os arquivos esperado, obtido e diferença no relatório quando houver divergência. A reprodução normal preserva as imagens de referência para permitir a inspeção do resultado. O roteiro informa como visualizar o relatório HTML com `pnpm exec playwright show-report` e abrir um rastro de falha com `pnpm exec playwright show-trace <arquivo.zip>`.
