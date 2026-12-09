# Plano de evolução do Deck UI

**Proposta de trabalho · 4 de dezembro de 2026.** Começar pelo percurso de quem encontra e cria projetos no playground. A mesma tarefa põe à prova a hierarquia da lista, a leitura dos controles, a validação do formulário e a continuidade depois da ação. Usar o detalhe de Entregas como segunda referência antes de extrair qualquer padrão de biblioteca. O primeiro resultado esperado é uma comparação reproduzível entre o comportamento atual e uma alternativa.

Para a evolução estética, começar pela prancha comparativa de Button, Input, Card e Dialog. A sequência detalha as escolhas de geometria, espaço, tipografia, cor e expressão para cada família do catálogo. [Plano de evolução estética por elemento](plano-de-evolucao-estetica.md)

## O que orienta as escolhas

O Atlas of Choices define a paleta, os cinco pilares, a geometria operacional e os modos Quiet, Active e Expressive. O dossiê propõe como experimentar essas escolhas em interfaces. Em caso de conflito, preservar primeiro a integridade do conteúdo, o controle da pessoa e a acessibilidade da tarefa. Os valores em uso vêm do tema do repositório. Uma escala de raio, uma fonte ou um alias sugerido pelo dossiê entra como hipótese. [Atlas, §§ 2, 5, 6 e 12](atlas-of-choices.md) · [Dossiê, §§ 1, 4 e 20](deck-ui-dossie-timeless-ui.md) · [Intenção vigente](../../DESIGN.md) · [Tema implementado](../../src/styles/theme.css)

| Pilar do Atlas | Como observá-lo no piloto |
| --- | --- |
| Inteligência estrutural | A pessoa localiza o mesmo projeto em Lista e Por status e entende qual critério organiza cada vista. |
| Calor humano | Um nome longo continua reconhecível. O erro de nome obrigatório explica como prosseguir e mantém a descrição digitada. |
| Curiosidade lúdica | É possível experimentar um agrupamento e voltar à lista com a busca intacta. |
| Escolha e agência | Cancelar devolve a pessoa ao ponto de partida. Depois de criar, ela identifica o que foi adicionado e o que aconteceu com seu filtro. |
| Movimento e transformação | A mudança de contexto tem origem e destino legíveis. Com movimento reduzido, título, foco e confirmação ainda comunicam o resultado. |

Quiet serve à leitura da lista e ao preenchimento do formulário. Active pode tornar visível a relação entre projetos e grupos. A moldura de apresentação do Atlas já oferece um lugar para Expressive. Comparar claro e escuro em cada tarefa. Ao estudar densidade ou movimento, manter o modo de expressão fixo para saber qual mudança produziu o efeito.

## Inventário que determina a ordem

| Família | Implementação disponível | Pergunta para a próxima decisão |
| --- | --- | --- |
| Cor e superfícies | O tema distingue fundo, cartão, popover, borda de campo, foco, ações e feedback. A suíte verifica as cinco âncoras de marca e pares de contraste por tema. [Tema](../../src/styles/theme.css) · [Testes de acessibilidade](../../tests/accessibility.spec.ts) | O foco continua distinto sobre o fundo realmente pintado, inclusive em hover e dentro de uma camada? |
| Tipografia e densidade | Inter nos controles e Bricolage Grotesque nos títulos. O laboratório permite comparar texto, peso, entrelinha, cores e espaço interno. [Laboratório](../../src/features/appearance-lab/appearance-lab.tsx) | O ajuste que melhora uma amostra também ajuda a localizar um nome com acentos, ler uma descrição e comparar números em coluna? |
| Ações e entrada | Button já tem hierarquias, tamanhos e foco. A variante discovery usa Orange de marca e um tom no hover. Field, Input, Textarea e FormActions já compõem o diálogo de criação. [Button](../../src/components/ui/button.tsx) · [Novo projeto](../../src/features/projects/new-project-dialog.tsx) | Quando há uma ação de descoberta, ela compete com a principal? O nome e o propósito de cada ação continuam claros a 320 px? |
| Navegação e objetos | Projetos usa SearchToolbar, Tabs e a mesma coleção nas duas vistas. As linhas exibem nome, descrição e status. Entregas já oferece busca, ordenação e detalhe em Sheet. [Projetos](../../src/features/projects/project-workspace.tsx) · [Entregas](../../src/components/patterns/delivery-table.tsx) | Consultar um item requer abrir outra camada? Em que tarefa as informações da linha já bastam? |
| Feedback e recuperação | ListFeedback oferece primeiro acesso, nenhum resultado, carregamento e erro. WorkspaceActions tem um exemplo de arquivamento reversível. Os gráficos oferecem os valores em tabela. [ListFeedback](../../src/components/patterns/list-feedback.tsx) · [Ações](../../src/components/patterns/workspace-actions.tsx) · [Gráficos](../../src/components/patterns/activity-charts.tsx) | O próximo passo corresponde à causa do estado? A confirmação descreve um efeito que a pessoa consegue verificar ou desfazer? |
| Distribuição | A entrada principal exporta Button, Card e Dialog e suas partes. Há também subcaminhos para componentes, padrões e CSS. O Content Deck consome um pacote privado empacotado. [Manifesto](../../package.json) · [Integração local](../ecosystem-local.md) | Quem é afetado ao mudar o papel de um token, uma variante, um comportamento de foco ou um padrão disponível por subcaminho? |

## Sequência de trabalho

Cada etapa termina com uma decisão que permite encerrar, ajustar ou ampliar a investigação. As prioridades seguem as dependências do piloto. Podem ser revistas quando um produto trouxer uma tarefa mais representativa.

| Ordem | Escopo e entrega | Critério para avançar |
| --- | --- | --- |
| 1. Registrar a referência atual | Executar os roteiros de Projetos e Entregas abaixo. Guardar a story, a revisão do código, os dados, o tema, a largura e o resultado observado. | Outra pessoa consegue repetir o percurso e apontar o momento em que a tarefa termina ou perde contexto. |
| 2. Resolver o primeiro problema de uso | Comparar o retorno após criar um projeto com filtros ativos. Se a perda de contexto for confirmada, experimentar uma alternativa local em Projetos. | A criação acontece uma vez, o resultado é compreensível, cancelar preserva o contexto e o retorno por teclado funciona. Registrar o custo de cada alternativa. |
| 3. Afinar os fundamentos em contexto | Usar as mesmas linhas, campos e sobreposições para os experimentos de densidade, geometria e contraste abaixo. Começar pelo problema observado na etapa 1 ou 2. | Há evidência do efeito em uma tarefa e nos dois temas. Uma escolha pública de token exige identificar seus usos e examinar pelo menos os componentes afetados. |
| 4. Consolidar componentes e padrões | Levar os ajustes confirmados às famílias afetadas. Comparar a solução em Projetos e Entregas antes de propor uma composição compartilhada para busca, retorno ou detalhe. | Stories demonstram o contrato de interação e seus limites. As regras de projeto e entrega continuam a cargo de quem compõe a interface. |
| 5. Explorar expressão localizada | No primeiro acesso, comparar a mensagem e a ação existentes com uma versão que use um pictograma Atlas. Avaliar a mesma composição em monocromia, com nome longo e em escuro. | A pessoa identifica o objeto e a próxima ação. Se o desenho não acrescentar compreensão, manter a versão simples e registrar o resultado. |
| 6. Validar em produto e decidir adoção | Ensaiar no consumidor pertinente apenas a mudança confirmada. Documentar alcance, compatibilidade e modo de adoção. | O fluxo funciona no meio do consumidor. Uma regra transversal tem exemplos reais de reuso e uma decisão registrada com escopo e versão. |

## Primeira rodada executável

**Pergunta de trabalho.** Uma pessoa que está consultando um subconjunto da biblioteca consegue criar um projeto, perceber o resultado e continuar de onde estava? Hoje, a troca de vista conserva busca e filtro. A criação atribui o status Planejado, limpa ambos os critérios e anuncia o nome criado. O teste existente limpa os filtros antes de abrir o formulário. Há espaço para investigar esse caso específico sem repetir a cobertura geral de criação. [Workspace](../../src/features/projects/project-workspace.tsx) · [Stories de Projetos](../../src/features/projects/project-workspace.stories.tsx) · [Fluxo de navegador](../../tests/playground.spec.ts)

| Percurso | Condição inicial e ação | Evidência a guardar |
| --- | --- | --- |
| Encontrar e reagrupar | Buscar “Atlas”, filtrar Em andamento e alternar Lista → Por status → Lista. | Nome, contagem, grupo e seleção da aba concordam. Foco e ordem de leitura permitem retornar pela mesma rota. |
| Cancelar e corrigir | Com o filtro ativo, abrir Novo projeto, digitar uma descrição e tentar criar sem nome. Depois cancelar. | Erro associado ao campo, descrição preservada durante a correção, nenhuma inclusão, foco de volta ao acionador e consulta anterior disponível. |
| Criar fora do filtro | Repetir a consulta e criar “Pesquisa de tipografia”. O novo item Planejado fica fora do conjunto originalmente consultado. | Registrar consulta, aba, contagem, item, anúncio e foco antes e depois. Pedir à pessoa que mostre onde está o novo projeto e retome a consulta anterior. |
| Distinguir vazios | Usar a story PrimeiroAcesso e depois buscar um nome inexistente numa coleção com dados. | A primeira ação abre a criação. Na busca sem correspondência, limpar recupera a coleção e permite continuar. |
| Consultar detalhe | Na tabela de Entregas, buscar, ordenar, abrir o detalhe de uma linha e fechar pelo teclado. | A ordem e a consulta persistem. O foco retorna à linha de origem. A rolagem horizontal fica contida na região da tabela em tela estreita. [Stories de Entregas](../../src/components/patterns/delivery-table.stories.tsx) |

**Alternativa para comparar.** Preservar a consulta após criar e oferecer, na confirmação, uma ação explícita para ver o projeto recém-criado. Comparar com a limpeza automática atual usando os mesmos dados. A primeira abordagem favorece a retomada e exige tornar o novo item encontrável. A atual exibe o item de imediato e exige reconstruir a consulta. Observar conclusão sem ajuda, necessidade de repetir a busca e compreensão do destino. Se os resultados divergirem conforme a tarefa, documentar em que contexto cada comportamento faz sentido. A decisão pertence inicialmente à feature de Projetos.

**Tamanho da primeira entrega.** Uma comparação na story de criação com o filtro ativo, acompanhada da descrição do comportamento atual. A evidência pode encerrar a rodada. Se justificar mudança, a próxima entrega deve alterar somente o comportamento decidido e cobrir sua regressão. Ajustes de tipografia, token e componente público podem ser revisados separadamente.

## Experimentos de acabamento e componentes

Usar o laboratório para selecionar candidatos, depois compará-los nas stories com tarefa, textos, largura e tema idênticos. Alterar uma variável por comparação. Os identificadores E remetem ao programa de experimentos do dossiê. [Dossiê, §§ 7–10 e 17](deck-ui-dossie-timeless-ui.md)

| Experimento | Comparação proposta | Sinal para decidir |
| --- | --- | --- |
| E11 · Densidade | Partir dos controles atuais de 40 px e variar primeiro o espaçamento entre linhas de Entregas. Manter os alvos dos botões e usar os mesmos títulos e equipes. | Quantas linhas completas cabem, quais nomes ainda podem ser distinguidos e se a pessoa aciona a linha correta por toque. |
| E01 e E02 · Geometria e camada | Com raio base atual de 10 px, comparar campo, botão e diálogo. Em outra rodada, variar só a separação entre painel e fundo ao abrir o detalhe de Entregas. | O limite do controle é reconhecível e a camada ativa tem leitura clara nos dois temas. Verificar qual elemento recebe o foco ao fechar. |
| E03 e E05 · Tema e acento | Traçar o caminho de Button padrão desde a escala Indigo até `--primary`, hover e pressed. Inspecionar discovery à parte sobre as superfícies em que é usado. | Texto, limite e foco mantêm contraste no componente renderizado. Registrar uma exceção de marca se o uso direto de Orange for intencional. Criar alias somente se houver papel estável que o justifique. |
| E04 · Tipografia | Usar a dupla instalada como referência. Comparar um candidato por vez na mesma lista, no erro de formulário e numa coluna numérica. Incluir “Revisão de produção”, nomes extensos e valores de larguras diferentes. | Observar quebra, distinção entre títulos semelhantes, varredura dos números e leitura ampliada. Registrar a família, o peso e o fallback usados no ensaio. |
| E07 e E12 · Expressão | Comparar ícone funcional e pictograma no primeiro acesso, mantendo texto e ação. Repetir sem assinatura e sem acento Orange. | A pessoa descreve o objeto e sabe como começar. Registrar o que contribuiu para isso e onde a ilustração passaria a disputar atenção. |

Uma biblioteca em cards (E06) ganha prioridade se houver objetos que a pessoa reconheça melhor pela imagem ou por comparação visual. Um workbench (E09) depende de uma tarefa de relacionar objetos em que a posição tenha significado. Até lá, lista, agrupamento por status e detalhe contextual oferecem referências funcionais para comparação. O formulário de preferências e o arquivamento reversível já permitem estudar confirmação, cancelamento e recuperação separadamente do piloto.

## Evidência e revisão

Para cada componente afetado, registrar tarefa, anatomia, variantes em uso, papéis de tokens, interação por teclado, estados relevantes e exemplo de uso inadequado. Distinguir foco, seleção e expansão do estado do objeto, como Planejado. Carregamento e falha de transporte cabem em fixtures identificadas quando o fluxo real é síncrono. A criação do playground é local e em memória.

| Camada de validação | Como revisar uma mudança futura |
| --- | --- |
| Componente e composição | Antes de editar UI, consultar shadcn, `/component-docs` e `/write-stories` conforme o repositório. Compor as primitivas Base UI instaladas. Exercitar as stories afetadas com `pnpm exec storybook tools test run --changed` e o catálogo nos dois temas com `pnpm test:stories`. |
| Acessibilidade e uso | Usar `pnpm test:a11y` para os pares de cor e auditorias axe. Percorrer a tarefa com teclado, leitor de tela, zoom de 200% e movimento reduzido. Em 320 px e em desktop, verificar foco visível, ordem de leitura e nomes longos. Na tabela, alcançar ações também por rolagem e teclado. |
| Integração | Exercitar o caminho pela aplicação com `pnpm test:e2e`. Rodar lint, tipagem e builds da aplicação e do Storybook quando aplicáveis. Para uma alteração de export ou CSS distribuído, conferir também o pacote gerado e um fluxo no consumidor. |
| Revisão visual e humana | Usar `/ui-review` para inspecionar as stories alteradas. Comparar antes e depois no mesmo estado. Anotar o que a pessoa conseguiu fazer, onde errou, qual foi a consequência e qual alteração resolveu o problema. |

Registrar cada conclusão junto à story ou PR com **tarefa, revisão, condições, evidência, decisão e pendências**. Por exemplo, no ensaio de criação, uma captura mostra a lista após o envio. O teste de interação registra foco e filtro. A observação da tarefa indica se a pessoa entendeu a mudança. Para os critérios G1–G7 do dossiê, marcar o que passou, falhou, ficou sem verificação ou não se aplica ao ensaio. Perda de dados, uma ação essencial inacessível ou uma confirmação que descreve um efeito inexistente exigem correção antes da adoção. [Fluxo do repositório](../../AGENTS.md) · [Comandos e escopo dos testes](../../README.md) · [Dossiê, § 16](deck-ui-dossie-timeless-ui.md)

## Adoção pelos produtos e registro das decisões

| Produto | Primeira oportunidade de validação |
| --- | --- |
| Content Deck | Conferir uma tarefa de biblioteca no consumidor React que já instala o pacote privado. Para uma mudança compartilhada, testar o artefato empacotado com o tema e a densidade do produto. |
| Learning Deck | Quando houver uma tarefa de prática ou revisão selecionada, verificar se navegação, foco e retomada atendem à trilha antes de escolher componentes para adoção. |
| Roguelike Deck | Validar distinção de posição, seleção e movimento no renderer próprio. A parte compartilhável pode ser um token ou uma especificação de estado. |
| Agent Deck | Partir de um fluxo especificado de revisão e autorização. A demonstração de uma ação precisa corresponder a uma capacidade efetivamente disponível no produto. |

Experimentos de projeto ficam em `src/features` ou no repositório do produto. Um padrão transversal pode ir para `src/components/patterns` quando seus usos compartilharem tarefa, semântica e comportamento e houver uma composição reutilizável. Examinar também quem importa os subcaminhos existentes. Uma mudança incompatível precisa identificar o contrato anterior, seu substituto e o caminho de migração do consumidor. [Fronteiras e integração dos produtos](../ecosystem-local.md)

Uma hipótese começa como experimental. Com evidência reproduzível, passa a candidata à revisão. Quando houver aprovação, registrar escopo, versão, alternativas consideradas e motivo da escolha em `docs/design-decisions.md`. Refletir o uso aprovado no DESIGN.md, nas stories e, se pertinente, nos tokens. Uma hipótese descartada merece uma frase sobre a condição que a tornou inadequada. Mudanças à paleta nuclear, à gramática do Atlas ou à tipografia oficial exigem decisão explícita de marca. [Decisões do projeto](../design-decisions.md) · [Dossiê, § 20](deck-ui-dossie-timeless-ui.md)
