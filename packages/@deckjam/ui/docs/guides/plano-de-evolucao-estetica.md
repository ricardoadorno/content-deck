# Plano de evolução estética do Deck UI

**Direção proposta.** Em Projetos, o olho deve encontrar primeiro o nome do projeto, depois seu estado e a ação disponível. Na criação, a atenção passa para o campo, seu rótulo e a ação de concluir. A expressão gráfica do Atlas pode ganhar escala quando a pessoa chega a uma coleção vazia ou explora o sistema. Essa alternância entre concentração e descoberta orienta a escolha de cor, tipo, espaço e forma.

O primeiro estudo reúne **um botão, um campo, um cartão e um diálogo**. Na referência anterior, o botão padrão e o campo usavam 10 px. Card e Dialog usavam 14 px. O estudo investiga qual diferença de escala ajuda a perceber um controle dentro de uma superfície e a distinguir o diálogo da página ao fundo. A comparação cabe numa prancha e informa várias famílias antes de qualquer alteração global. [Mapeamento atual](../../src/index.css) · [Dossiê, §§ 4 e 7](deck-ui-dossie-timeless-ui.md)

## Elementos visuais

Cada linha descreve uma decisão que pode ser tomada separadamente. Os valores atuais são a referência de comparação. Os valores de estudo vêm do dossiê ou estão identificados como proposta para o piloto.

| Elemento | Direção a experimentar | Onde julgar o resultado |
| --- | --- | --- |
| **Cor de ação** | Concentrar o índigo na ação principal. Comparar “Novo projeto”, o filtro e “Limpar” com dados presentes e com filtros ativos. Avaliar Orange em seu uso de descoberta, com Ink no texto. | Em Projetos, identificar a ação principal à primeira leitura e a ação secundária quando ela passa a ser necessária. Conferir texto, hover, pressão e foco sobre o fundo efetivo. |
| **Cor de estado e de dados** | Usar uma área de cor pequena em torno do rótulo de status. Conservar sinais de forma nos estados. Manter as cores das séries vinculadas à legenda do gráfico. | Ler Planejado, Em andamento e Concluído na lista e no quadro. Fazer a leitura em monocromia e comparar séries com a tabela de valores. |
| **Planos e elevação** | Usar os tokens existentes para distinguir o fundo contínuo, a superfície de trabalho, a área interna, o menu elevado e o diálogo com fundo atenuado. Em escuro, comparar primeiro a luminosidade entre planos. | Abrir um Select em Preferências e um Sheet em Entregas. Ver se a origem, a camada ativa e o limite do conteúdo continuam visíveis, inclusive onde a sombra se perde. |
| **Bordas e divisórias** | Usar o limite de campo para comunicar editabilidade. Experimentar separar grupos por espaço e reservar o traço para divisões que ajudem a acompanhar os dados. | Em uma tabela dentro de Card, retirar uma divisória interna por vez. Verificar se ainda é fácil seguir o título até o valor na mesma linha. |
| **Raios e silhuetas** | Comparar famílias completas de raios por papel. Usar as cápsulas de status e os controles circulares como referências de formas com significado. | Na primeira prancha abaixo, observar encontros entre campo, cartão, diálogo e rodapé. Uma borda interna deve acompanhar a curva externa sem criar quinas ou espessuras visuais irregulares. |
| **Espaço e alinhamento** | Partir da unidade atual de 4 px. Experimentar 8 px entre rótulo e campo, 16 px entre campos e 24 px entre grupos. Alinhar o início do título, do texto e dos controles relacionados. | No formulário inválido, inserir uma mensagem de duas linhas. Ver se ela pertence visualmente ao campo correto e se o próximo grupo continua reconhecível. |
| **Densidade** | No estudo de lista do § 7.3, comparar linhas com mínimos de 48 e 36 px, deixando-as crescer com o conteúdo. Manter altura e área acionável dos controles constantes nessa comparação. | Em Entregas, localizar um nome longo e comparar duas contagens. Registrar quantas linhas inteiras aparecem, onde o nome quebra e se a ação de detalhe permanece fácil de atingir. |
| **Tipografia** | Começar com Inter no trabalho e Bricolage Grotesque nos títulos. Comparar primeiro a hierarquia com as mesmas famílias. Ensaiar corpo de 14–16 px, label de 13–14 px e metadado de 12 px com entrelinha de 18 px. | Colocar “Revisão de produção”, uma descrição com duas linhas e números como “1.234,56” lado a lado. Conferir acentos, alinhamento de algarismos, título a 320 px e leitura a 200%. |
| **Ícones funcionais** | Manter o repertório Lucide de busca, fechar, voltar e abrir detalhe. Comparar glifos de 16 e 20 px no mesmo alvo, alinhando centro óptico e texto. | Na barra de busca e no botão de detalhe, conferir peso do traço em repouso e foco. Usar o nome acessível do botão para a verificação por teclado e leitor de tela. |
| **Pictogramas e ilustração** | No primeiro acesso, experimentar uma carta entrando em uma moldura aberta, gesto de iniciar uma coleção. Comparar com o ícone de pasta existente, conservando título, texto e botão. | Ver se a pessoa identifica o que poderá criar. Reduzir a composição e retirar a cor para julgar silhueta, espaço negativo e relação entre peças. |
| **Movimento** | Partir dos tokens atuais de 140 ms para feedback e 200 ms para sobreposição. Comparar abertura do painel com revelação curta e com mudança imediata. Manter o indicador de seleção legível em repouso. | Em Entregas, abrir e fechar o detalhe em sequência. Com movimento reduzido, verificar se a mudança de plano e o retorno à linha permanecem claros pelo título, pelo foco e pela posição. |

Os temas claro e escuro atravessam todos os estudos. Quiet, Active e Expressive indicam quanta expressão a tarefa comporta. Densidade e movimento são escolhas independentes. [Atlas, §§ 5, 6, 11 e 12](atlas-of-choices.md) · [Dossiê, §§ 4, 6–8 e 13](deck-ui-dossie-timeless-ui.md) · [Valores em uso](../../src/styles/theme.css)

## Aplicação nos componentes do catálogo

A ordem abaixo vai dos componentes que mais compartilham decisões de acabamento até as composições em que essas decisões se tornam visíveis. As famílias correspondem ao catálogo atual. [Índice de componentes e padrões](../../src/components/catalog/pages/catalog-registry.ts)

| Família | Intervenção estética proposta | Estados ou detalhes a comparar |
| --- | --- | --- |
| Button e ações de formulário | Compor primário preenchido, secundário de contorno e ação discreta. Alinhar texto e ícone pelo mesmo eixo e manter uma ação dominante em cada grupo. | Repouso, hover, pressão, foco e desabilitado. Na confirmação de arquivamento, verificar o peso da ação destrutiva ao lado de Cancelar. |
| Field, Label, Input, Textarea e Input Group | Organizar rótulo, valor e ajuda pela proximidade. Ajustar o recuo do valor quando houver ícone. Usar borda, mensagem e posição para que o erro seja localizável. | Vazio, preenchido, somente leitura, inválido e ajuda longa. Comparar com a story TextoLongo de Field e o formulário Novo projeto. |
| Select, Combobox e Dropdown Menu | Alinhar a superfície aberta ao acionador. Aproximar visualmente as opções do mesmo grupo e reservar espaço constante para o indicador de escolha. | Destacar separadamente a opção sob foco e o valor já escolhido. No Combobox, verificar a continuidade entre a consulta e o estado sem resultados. |
| Checkbox, Radio Group, Switch e Slider | Afinar proporção e espessura entre indicador e trilho. Manter silhuetas próprias para marcação, escolha exclusiva, preferência binária e valor contínuo. | Checkbox misto, radio marcado, posições do switch e extremo do slider. O estado precisa ser reconhecível com a cor retirada. |
| Tabs, Separator e navegação | Conservar a linha de seleção em Lista e Por status. Experimentar menos divisórias em torno da barra e mais espaço até o conteúdo seguinte. | Aba atual, foco em outra aba e quebra da barra de ferramentas em tela estreita. A localização atual precisa continuar visível. |
| Card, linhas e Table | Dar ao cartão um contorno externo estável. Dentro dele, alinhar cabeçalhos, textos e números por coluna. Deixar a quebra de título determinar a altura da linha. | Título de 80 caracteres, dados ausentes, ordenação e rolagem interna. Comparar o agrupamento dos mesmos projetos em lista e por status. |
| Badge, Alert e Toast | Dar ao status um sinal compacto, ao alerta espaço próximo da causa e à notificação uma ação localizável. Escalar a área colorida de acordo com a importância da mensagem. | Status estático junto de botão, alerta com recuperação e toast com ação ou fechamento. Ver se cada superfície comunica o que é acionável. |
| Progress, Skeleton e Chart | Alinhar a medida ao rótulo, aproximar o esqueleto da geometria da linha carregada e reduzir o peso visual de grades em relação aos dados. | Barra parcial e concluída, troca de skeleton por conteúdo, legenda e rótulos no gráfico escuro. Comparar números com a tabela acessível. |
| Dialog, Alert Dialog e Sheet | Reservar o centro para a tarefa modal e a borda da tela para o detalhe contextual. Comparar título, corpo, rodapé e atenuação do fundo com o mesmo conteúdo. | Mensagem longa, formulário inválido e confirmação destrutiva. Conferir contraste do painel em escuro, foco inicial e retorno ao acionador. |
| Empty e primeiro acesso | Conservar uma ação verbal clara. Usar o espaço disponível para comparar o pictograma com a composição de cartas. Na busca vazia, destacar o termo ou a recuperação disponível. | Primeiro acesso, resultado vazio e erro recuperável lado a lado. Cada cena deve sugerir o próximo passo adequado ao estado. |

## Sequência das pranchas e decisões

### 1. Comparar a geometria antes de editar o tema

Montar a primeira prancha com **Button padrão, Input com rótulo, Card de entrega e Dialog aberto**. A referência registra o catálogo anterior à adoção. Estes valores são raios em CSS px, considerando a raiz padrão de 16 px. A e B são duas famílias sugeridas no § 7.1 do dossiê. O conjunto C, mais suave, fica disponível caso as duas comparações deixem uma questão de escala em aberto.

| Amostra | Button padrão | Input | Card | Dialog |
| --- | ---: | ---: | ---: | ---: |
| Referência anterior | 10 | 10 | 14 | 14 |
| A · precisa | 5 | 5 | 8 | 12 |
| B · equilibrada | 8 | 8 | 12 | 18 |

Usar o mesmo texto, altura, margem interna, cor e sombra. Incluir o foco no botão e o encontro do rodapé com os cantos do diálogo. Comparar lado a lado em claro e escuro e conferir o conjunto a 320 px. A revisão deve responder **qual combinação torna legível a hierarquia entre controle, conteúdo e camada** e apontar o detalhe que sustentou a escolha. Se o ganho aparecer apenas no diálogo, experimentar um ajuste local de Dialog antes de propor alteração à escala inteira. [Button](../../src/components/ui/button.tsx) · [Input](../../src/components/ui/input.tsx) · [Card](../../src/components/ui/card.tsx) · [Dialog](../../src/components/ui/dialog.tsx)

### 2. Afinar leitura e ritmo na mesma tarefa

Usar a lista de Projetos com um nome longo e o formulário de criação inválido. Na primeira comparação, variar apenas a distância entre título, descrição, rótulo e campo. Na segunda, fixar o espaçamento escolhido e variar peso ou entrelinha. Levar a solução para Entregas e verificar se números e títulos permanecem fáceis de comparar. Documentar um exemplo de hierarquia para leitura, outro para preenchimento e onde cada densidade funciona. [Stories de Projetos](../../src/features/projects/project-workspace.stories.tsx) · [Stories de Field](../../src/components/ui/field.stories.tsx)

### 3. Calibrar cor e profundidade em interação

Mostrar o filtro fechado, as opções abertas e o detalhe de entrega aberto. Comparar primeiro superfície e contorno, depois sombra, com a cor dos controles fixa. Em seguida, exercitar foco, seleção e erro sobre os planos escolhidos. Registrar os pares de primeiro plano e fundo nos dois temas, incluindo o caso em que um separador discreto é suficiente e o caso em que um campo precisa de limite mais forte. [Seleção por teclado](../../src/components/ui/select.stories.tsx) · [Ordenação e detalhe](../../src/components/patterns/delivery-table.stories.tsx)

### 4. Dosar a expressão do Atlas

Comparar a lista de trabalho em Quiet, o agrupamento Por status em Active e a moldura de apresentação do Atlas em Expressive. Fazer o estudo de primeiro acesso mantendo fixos a mensagem e o botão de criar. A mesma pessoa deve conseguir explicar o que cada versão a convida a fazer. Guardar um exemplo em que a geometria autoral ajuda e outro em que a tarefa pede contenção. [Primeiro acesso e estados de lista](../../src/components/patterns/list-feedback.stories.tsx) · [Composição do catálogo](../../src/styles/catalog.css)

### 5. Adotar o que funcionar em composição

Voltar às famílias afetadas com os valores escolhidos. Para cada mudança proposta, anexar ao PR a dupla de imagens comparáveis, a story e o motivo da escolha. Testar onde o ajuste tem maior custo de regressão, como o foco sobre fundo índigo, os rodapés de diálogo, a leitura em escuro e os alvos nas listas compactas. Registrar as decisões aprovadas e seu alcance. Uma exceção observada só em Entregas pode permanecer nessa composição. [Decisões do projeto](../design-decisions.md) · [Plano geral e validação](plano-de-evolucao-deck-ui.md)

## Adoção nos componentes

A família B, o ritmo dos campos e das listas, as superfícies elevadas e a carta na moldura passaram para os componentes usados pela aplicação. As stories mantêm as referências anteriores para comparar o resultado. A avaliação humana da compreensão do pictograma e a adoção em outros produtos continuam em aberto. [Implementação e decisões](../design-decisions.md)

### Geometria

**Pergunta.** Qual relação entre raios ajuda a identificar controles, cartão e diálogo como partes da mesma interface?

**Comparação.** A prancha preserva a referência anterior e a família A. A família B usa os raios dos próprios componentes. A verificação abrange botão, campo, cartão, popup e rodapé do diálogo, além de Escape e retorno do foco.

**Material.** [Estudo de geometria](../../src/components/catalog/estudo-geometria.stories.tsx), com comparação e uma story de diálogo aberto para cada família.

**Resultado esperado.** Uma decisão fundamentada por papel, com capturas comparáveis e verificação do foco. Registrar se o ajuste deve atingir uma família inteira ou apenas uma superfície.

### Tipografia, ritmo e densidade

**Pergunta.** Quanto espaço facilita a leitura e a associação entre campos sem prejudicar a comparação de dados?

**Comparação.** A candidata usa 16 px entre campos, 24 px de entrelinha nas descrições de Projetos e 4 px de margem interna vertical nas células de Entregas. A story mantém 8 px dentro do Field e compara a área do botão de detalhe nos dois exemplos de tabela.

**Material.** [Estudo de leitura](../../src/components/catalog/estudo-leitura.stories.tsx), com comparações alternáveis de campos, projetos e entregas.

**Resultado esperado.** Registrar quebras de linha, altura real, associação do erro ao campo, leitura dos valores e acesso ao detalhe. Escolher densidade conforme a tarefa e documentar as condições da comparação.

### Cor, estados e camadas

**Pergunta.** A diferença de luminosidade entre planos torna o popup e o painel mais claros sem confundir seleção e foco?

**Comparação.** A referência volta à superfície do Card. A candidata usa o token `popover` em uso para Select “Canal”, Combobox “Equipe responsável” e Sheet “Atlas de interfaces”. As stories medem contraste do texto sobre o fundo renderizado e verificam foco e seleção.

**Material.** [Estudo de camadas](../../src/components/catalog/estudo-camadas.stories.tsx), com o Combobox do catálogo incluindo os botões auxiliares de abrir e limpar.

**Resultado esperado.** Uma comparação dos planos e dos estados de interação, com pares de contraste, capturas e decisão sobre eventual ajuste local ou token compartilhado.

### Expressão do Atlas

**Pergunta.** Uma composição autoral ajuda a compreender o primeiro acesso e o próximo passo?

**Comparação.** A story usa duas instâncias de ListFeedback com o mesmo título, descrição e ação. O primeiro acesso da aplicação usa a carta na moldura. A referência com pasta permite comparar a silhueta e o espaço ocupado pela ilustração.

**Material existente.** [Estudo de expressão](../../src/components/catalog/estudo-expressao.stories.tsx), com a referência e a candidata em cor, monocromia e tela estreita. As stories dirigidas passaram nos dois temas. A compreensão do pictograma requer avaliação humana.

**Resultado esperado.** Registrar se a pessoa reconhece o objeto e a ação disponível, além da condição em que a ilustração acrescenta contexto. A decisão sobre um pictograma compartilhado depende dessa comparação.

### Integração e validação

As frentes podem preparar suas referências em paralelo. Começar a revisão por geometria, seguir com leitura e camadas e então avaliar expressão. Recompor as escolhas no mesmo fluxo para observar interferências. Cada frente deve entregar a referência, a candidata, as condições de reprodução, os resultados e a decisão proposta.

Antes de editar UI, seguir as instruções de shadcn e Storybook em [AGENTS.md](../../AGENTS.md). Em uma execução futura, atualizar as stories afetadas, testar teclado, foco, contraste, textos longos e viewports estreitos e executar `pnpm test:stories` nos dois temas e as demais verificações aplicáveis do [README](../../README.md). Registrar decisões aprovadas em [design-decisions.md](../design-decisions.md).

## Coordenação das frentes

Os três subagentes concluíram a inspeção inicial do código na revisão `93829ac`. As medidas abaixo vêm das classes e dos tokens dessa revisão. A primeira entrega de cada frente é uma comparação no navegador, usando o mesmo conteúdo na referência e na candidata. A coordenação reúne as evidências e integra os ajustes escolhidos.

| Responsável | Primeira entrega | Como saber se está pronta para revisão |
| --- | --- | --- |
| **Geometria** (`geometria`) | Prancha 1. Reservar uma story de estudo em `src/components/catalog/estudo-geometria.stories.tsx`. Mostrar a página com o botão focado e, em um segundo quadro, o diálogo aberto com rodapé. Capturar cada família de raios com uma única modal ativa. | As quatro medidas computadas correspondem à tabela A/B. Os cantos do rodapé acompanham o contêiner. O anel de foco é visível e Escape devolve o foco ao acionador. |
| **Tipografia e densidade** (`leitura`) | Prancha 2. Em um estudo local, comparar 20 e 16 px entre campos, preservando o intervalo interno de 8 px. Depois, com o espaçamento fixo, comparar a entrelinha da descrição em Projetos. Em Entregas, comparar separadamente o padding vertical de 8 e 4 px. | A pessoa associa o erro ao campo, consegue ler o título longo e localiza as contagens 0/5 de HIN-31 e 12/12 de HIN-09. Registrar a altura real das linhas, o ponto de quebra e a área do botão de detalhe. |
| **Cor e camadas** (`camadas`) | Prancha 3. Registrar o Select “Canal” com uma opção marcada e outra destacada pelo teclado, o Combobox “Equipe responsável” com resultados e sem correspondência, e o Sheet “Atlas de interfaces” aberto. No primeiro estudo, variar somente a luminosidade do plano elevado. | Em cada tema, identificar qual opção tem foco, qual está selecionada e a qual camada o conteúdo pertence. Medir o contraste sobre o fundo composto. Verificar fechamento e retorno ao acionador onde aplicável. |
| **Coordenação** | Conduzir a prancha 4 de expressão com a geometria já revisada. Comparar a pasta atual com a carta na moldura usando exatamente “Nenhuma coleção criada” e “Criar coleção” da story PrimeiroAcesso. Conduzir a revisão integrada da prancha 5. | A comparação permite decidir onde o pictograma esclarece a ação. Cada ajuste aprovado tem um responsável pela integração, arquivos afetados, teste de regressão e alcance registrados. |

**Ordem de trabalho.** As três frentes podem capturar a referência em paralelo, em claro e escuro, a 320 px e em desktop. Geometria apresenta a primeira candidata. Leitura e Camadas podem experimentar sobre a mesma referência enquanto isso. Na revisão conjunta, recompor os candidatos escolhidos na mesma tarefa para detectar interferências. Por exemplo, um raio adequado ao campo isolado pode cortar o foco dentro do cartão, e uma linha mais compacta pode dificultar o acesso ao detalhe.

**Divisão da escrita.** Geometria cuida da sua story de estudo. Leitura cuida das comparações de Field, Projetos e densidade de Entregas. Camadas cuida das amostras de Select, Combobox e Sheet aberto. A story de DeliveryTable pertence a Leitura durante a comparação de densidade. Camadas pode usar a mesma fixture em uma story separada para o painel. A coordenação integra mudanças em `theme.css`, `index.css`, CSS do catálogo e API compartilhada depois da comparação. Em worktrees temporárias, cada frente entrega seu diff com a revisão de origem para integração individual pelo coordenador.

**Detalhes que afetam a montagem.**

- **Geometria.** Card e Dialog usam o mesmo raio derivado na referência, mas recebem raios distintos nos dois candidatos. Aplicar os valores por papel nas instâncias da story. O diálogo usa portal, portanto o estudo deve atingir o popup e o rodapé mesmo fora do contêiner do exemplo. [Card](../../src/components/ui/card.tsx) · [Dialog](../../src/components/ui/dialog.tsx)
- **Leitura.** A story TelaEstreita termina na vista Por status. Selecionar Lista antes de medir a linha. Para observar o formulário inválido, abrir Novo projeto a partir da story Projetos e enviar sem nome. A story Criacao já corrige o erro durante a execução. [Stories de Projetos](../../src/features/projects/project-workspace.stories.tsx) · [Dados de Entregas](../../src/components/catalog/delivery-samples.ts)
- **Camadas.** O menu e o painel usam a superfície de popover, que hoje resolve para a cor do cartão. O Sheet acrescenta fundo atenuado. As stories de seleção por teclado e de detalhe terminam com a camada fechada. Capturar também o instante aberto em que se julga a separação dos planos. [Select](../../src/components/ui/select.stories.tsx) · [Sheet](../../src/components/ui/sheet.tsx) · [Detalhe de Entregas](../../src/components/patterns/delivery-table.stories.tsx)

**Entrega para integração.** Cada frente apresenta a referência e a candidata na mesma condição, o caminho para reproduzir o estado, o que observou e a menor mudança que os resultados justificam. Para edições visuais, consultar as habilidades shadcn e Storybook antes de editar, atualizar as stories e executar os testes afetados. A coordenação valida o conjunto com `pnpm test:stories` nos dois temas e as verificações aplicáveis do README. [Instruções do repositório](../../AGENTS.md) · [Validação](../../README.md)

## Como revisar uma prancha

Fixar revisão do código, story, dados, largura, tema e estado. Nomear a variável que mudou e guardar a referência ao lado da candidata. Registrar separadamente **o que se vê** (“o foco se confunde com a borda do painel”) e **o que se verificou em uso** (“ao avançar com Tab, a pessoa perdeu a posição neste campo”). A conclusão pode ser adotar, ajustar e repetir, ou conservar a referência. A captura sustenta a crítica de forma, cor e composição. O comportamento de foco, a leitura assistiva e a recuperação de erros exigem percorrer a interação. [Critérios de revisão do dossiê, §§ 16–18](deck-ui-dossie-timeless-ui.md) · [Fluxo de Storybook e testes do projeto](../../AGENTS.md)
