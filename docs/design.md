# Design — Content Deck

Responsável: Context. O brief de produto e engenharia orienta os princípios. A adoção de `@deckjam/ui` está registrada na [Change 01](changes/01-deckjam-ui.md). A aplicação às superfícies atuais e os limites de verificação estão na [Change 08](changes/08-fundacao-visual-ui.md#resultados-e-evidências).

## Constituição de engenharia
- Behavior-first, autoridade sobre operações e dados identificável, fronteiras antes de abstrações, composição explícita, localidade semântica e acoplamento intencional.
- Vertical slices; evitar abstrações, repositórios genéricos, workflows universais, compartilhamento de domínio ou infraestrutura sem pressão real. Evoluir ou simplificar estruturas proporcionalmente.
- Preservar intenção humana, segurança, integridade, contratos e independência do Content Deck em relação a outros produtos. Propostas não são decisões aprovadas.
- Verificação e observabilidade são obrigações da realização, não adendos. Definir cenários/oráculos antes da implementação correspondente; evidência antes de declaração de sucesso; explicitar lacunas. Checks mecânicos para regras críticas quando viáveis.
- Distinguir estados locais, persistidos e derivados; considerar exceções, impossibilidades, efeitos parciais e recuperação. Não exigir biblioteca de state machine.
- Progressive disclosure, documentação por referência, reconciliação após mudanças, permissões proporcionais ao risco. Ver [contrato compartilhado](../AGENTS.md).

## Direção visual e interação
Identidade de ferramenta criativa profissional: Playful Constructivism (direção artística) e Operational Geometry (linguagem gráfica), alinhadas a Human Infrastructure / DeckJam. Superfícies predominantemente neutras, geometria e modularidade, hierarquia tipográfica, cor semântica, consistência nos temas. Não parecer jogo; padrões de seleção, exploração e composição podem ser inspirados em jogos sem gamificação que prejudique eficiência.

A paleta institucional DeckJam — azul `#2944C8`, verde `#00A785`, laranja `#FF6500` e azul-escuro `#1C2538` — é referência de identidade, não substituição automática dos tokens da UI. Cores de ação, seleção, erro e feedback devem manter significado consistente e contraste nos temas; não depender só de cor para comunicar estado.

| Região | Responsabilidade |
|---|---|
| Sidebar | Navegação |
| Header | Contexto atual e ações principais |
| Workspace | Exploração ou produção |
| Inspector | Propriedades e relações da seleção, quando necessário |
| Dialogs / Popovers | Configurações e operações contextuais |

Manipulação direta, feedback claro, navegação previsível, teclado e acessibilidade, estados vazios úteis, tratamento explícito de falhas e controle do usuário. Evitar dashboards, animações e decoração sem propósito. Temas claro/escuro/sistema e densidade confortável/compacta são necessidades de Foundation. A menor quantidade possível de cliques orienta as ações frequentes no próprio contexto, sem eliminar clareza, operação por teclado ou proteção contra perda de dados.

### Composição da experiência

O shell mantém orientação e acesso às áreas disponíveis. O workspace adapta sua composição à atividade. Para áreas futuras, a direção é oferecer inspector quando uma seleção torna suas propriedades úteis e preservar o acesso à lista e às ações essenciais em telas estreitas. Diálogos identificam o objeto e as consequências das ações, oferecem cancelamento quando aplicável e preservam o foco de forma previsível.

**Referência de layout definida pelo responsável: Notion.** A base é uma navegação lateral recolhível, identidade do workspace e acesso às áreas e configurações; na área principal, cabeçalho contextual discreto e conteúdo com ampla área de trabalho. Em telas estreitas, a navegação pode ser aberta sob demanda e deve permitir retorno ao conteúdo. O inspector é contextual, não uma coluna permanentemente obrigatória. Essa referência orienta composição e densidade visual, sem presumir que cada recurso do Notion faça parte do Content Deck. A [documentação da navegação do Notion](https://www.notion.com/help/navigate-with-the-sidebar) descreve sidebar recolhível e acesso a configurações; o arranjo específico do Content Deck deve ser verificado na implementação.

Estados de carregamento, vazio, erro e sucesso devem ser distinguíveis. O vazio orienta uma próxima ação possível; uma falha de gravação não anuncia sucesso. Nome acessível, foco visível, operação por teclado e leitura em telas estreitas são critérios transversais a controles e jornadas. Densidade altera a apresentação sem remover informação ou capacidade de interação. Tema sistema acompanha a preferência do dispositivo, conforme [Foundation](changes/00-foundation.md).

O loop de capturar, organizar, explorar, selecionar, compor, revisar e reutilizar representa capacidades combináveis, não uma sequência imposta. [Fluxos](flows.md) registra como as áreas cooperam e distingue a fundação do produto futuro.

### Padrões básicos de informação e feedback

Estes padrões orientam novas jornadas e ajustes autorizados; a seção de aplicação abaixo identifica o que já foi observado no produto. Regras de negócio e prioridades específicas permanecem nas Changes correspondentes.

- **Datas e horários.** Identificar o significado do valor pelo rótulo, como criação, última edição ou prazo. Exibir data civil como o dia escolhido, sem deslocá-lo por fuso; apresentar instantes no fuso local do dispositivo, com data e horário quando necessários para distingui-los. Usar formato legível coerente com a localidade da interface. Distinguir “sem prazo” de data desconhecida e de falha de leitura; não apresentar um valor presumido como fato. O contrato técnico está em [Architecture](architecture.md#datas-e-horários); a semântica de prazo e edição continua em refinamento na [Change de datas](changes/datas-editoriais.md).
- **Campos e classificações.** Dar rótulo acessível, indicar regras e obrigatoriedade quando aplicáveis e associar erros ao campo com orientação para correção. Representar tags e categorias como classificações reconhecíveis. Manter um caminho simples para iniciar rascunho e preservar valores ainda não confirmados durante correções e falhas.
- **Operações e recuperação.** Distinguir carregamento, alteração pendente, gravação em andamento, confirmação, falha e conflito quando relevantes. Só anunciar sucesso após confirmação; explicar efeito parcial e próxima ação disponível. Não usar apenas cor, ícone ou posição para comunicar estado. Confirmações devem identificar os dados e consequências da ação quando ela puder substituí-los ou descartá-los.
- **Listas e seleção.** Identificar filtros ativos, distinguir acervo vazio de nenhum resultado e erro, e preservar o acesso aos itens em telas estreitas e por teclado. Operações em lote precisam deixar claras a seleção, o resultado e os itens que exigem atenção. A composição exata e os filtros adicionais dependem da necessidade autorizada de cada jornada.
- **Troca de dados.** Quando houver importação ou exportação, tornar claros os campos selecionados, o formato, limitações e possíveis perdas antes de confirmar a operação. Apresentar conflitos e falhas por item quando pertinente; não presumir que uma exportação parcial seja backup completo. A capacidade e suas escolhas ainda são objeto da [Change de schema](changes/schema-importacao-exportacao.md).

## UI — decisão de adoção
**Usar `@deckjam/ui` como biblioteca de UI do Content Deck.** Para introduzir um componente, verificar exports, contratos, tokens, estilos, exemplos, acessibilidade e suporte a tema e densidade na revisão instalada. O app importa os estilos públicos e usa Button, Dialog, Input, Textarea, Alert e AlertDescription. A origem Git, a resolução no workspace e as condições de instalação estão em [Architecture](architecture.md#topologia-e-estado-observado).

Consumir diretamente os componentes públicos quando apropriado. O responsável autorizou `packages/ui` para componentes de UI mais complexos que a biblioteca não cobre; compor os recursos existentes e manter regras de negócio no produto. Não recriar equivalentes nem criar wrappers genéricos por padrão. Não alterar a biblioteca externa ou seu contrato sem autorização.

O sistema visual usa tokens, temas, componentes e padrões de `@deckjam/ui`. Em `packages/ui`, `WorkspaceShell` compõe cabeçalho, navegação e conteúdo principal e cuida da abertura, do recolhimento e das transições de foco. Padrões de escolha, comparação e outras composições continuam como direções de evolução.

### Aplicação às superfícies atuais

- **Shell.** A navegação é recolhível e a área atual tem indicação semântica e visual. O canto superior direito do cabeçalho tem o botão **Modo escuro**, que alterna a preferência entre Claro e Escuro. A ordem de Tab passa pelo acionador da navegação, pelo botão de tema e pelos itens da navegação quando o painel está aberto. Fechar pelo acionador preserva o foco nele. Se o painel fecha ao passar para a largura estreita com o foco na navegação, o foco retorna ao acionador. Selecionar uma área em tela estreita fecha o painel e leva o foco ao conteúdo principal. [Change 04](changes/04-roteamento-tema.md).
- **Workspace e Configurações.** O atalho de personalização abre Configurações diretamente. Os seletores nativos aplicam tema e densidade na própria alteração. Restaurar preferências requer confirmação e falhas de leitura e gravação usam alertas da biblioteca com a ação de recuperação no fluxo do aviso.
- **Studio.** A área abre nas tabelas de rascunhos, revisão e todas as peças. Cada tabela mostra os filtros ativos e dá acesso à página da peça. Nessa página, título e corpo compartilham a superfície de escrita e o indicador de salvamento fica próximo ao texto. Estado e tags ficam no inspector da peça. Em telas estreitas, a classificação segue a escrita e as tabelas permitem rolagem local quando as colunas não cabem. [Change 03](changes/03-studio-editor-navegacao.md).
- **Visual.** Usar os tokens semânticos de superfície, texto, borda, foco, feedback e controles da biblioteca nos dois temas. A tipografia sustenta hierarquia e leitura. A densidade ajusta o espaçamento e as dimensões dos controles, preservando informação e operação. Indicar seleção pela semântica e por recursos visuais além da cor.

A verificação em Chromium mediu pelo menos 4,5:1 nas amostras de texto e controles ativos, nos dois temas e nas duas densidades. A evidência se limita às larguras e aos estados ensaiados. Library e Lab permanecem direções futuras. Storybook local depende de necessidade real. [Evidências da fundação visual](changes/02-fundacao-visual-ui.md#resultados-e-evidências).

## Verificação e observabilidade
Verificar efeitos observáveis, interação real, acessibilidade, estados visuais, preservação de dados e falhas relevantes. Capturas visuais complementam testes de comportamento, não os substituem. Para persistência local, priorizar resultados explícitos de operações, logs estruturados locais e inspeção de IndexedDB conforme necessidade; não coletar conteúdo privado remotamente. Telemetria de interação somente com finalidade e autoridade.

Mudanças de padrões devem ser registradas por Context após discussão e evidência, não por conveniência de implementação. Ver [Change de alinhamento UI](changes/01-deckjam-ui.md).
