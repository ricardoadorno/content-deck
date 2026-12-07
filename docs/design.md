# Design — Content Deck

Responsável: Context. Base: brief de produto e engenharia; princípios e direção inicial, sujeitos ao refinamento. A adoção de `@deckjam/ui` é decisão explícita; a integração na aplicação ainda não foi demonstrada.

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

Manipulação direta, feedback claro, navegação previsível, teclado e acessibilidade, estados vazios úteis, tratamento explícito de falhas e controle do usuário. Evitar dashboards, animações e decoração sem propósito. Temas claro/escuro/sistema e densidade confortável/compacta são necessidades de Foundation.

### Composição da experiência

O shell mantém orientação e acesso às áreas disponíveis; o workspace adapta sua composição à atividade. O inspector aparece quando uma seleção torna suas propriedades úteis e não deve ser requisito para compreender uma lista. Em telas estreitas, navegação e inspector devem continuar acessíveis sem esconder ações essenciais; o arranjo exato será validado nas jornadas. Diálogos identificam o objeto e as consequências das ações, oferecem cancelamento quando aplicável e preservam o foco de forma previsível.

**Referência de layout definida pelo responsável: Notion.** A base é uma navegação lateral recolhível, identidade do workspace e acesso às áreas e configurações; na área principal, cabeçalho contextual discreto e conteúdo com ampla área de trabalho. Em telas estreitas, a navegação pode ser aberta sob demanda e deve permitir retorno ao conteúdo. O inspector é contextual, não uma coluna permanentemente obrigatória. Essa referência orienta composição e densidade visual, sem presumir que cada recurso do Notion faça parte do Content Deck. A [documentação da navegação do Notion](https://www.notion.com/help/navigate-with-the-sidebar) descreve sidebar recolhível e acesso a configurações; o arranjo específico do Content Deck deve ser verificado na implementação.

Estados de carregamento, vazio, erro e sucesso devem ser distinguíveis. O vazio orienta uma próxima ação possível; uma falha de gravação não anuncia sucesso. Nome acessível, foco visível, operação por teclado e leitura em telas estreitas são critérios transversais a controles e jornadas. Densidade altera a apresentação sem remover informação ou capacidade de interação. Tema sistema acompanha a preferência do dispositivo, conforme [Foundation](changes/00-foundation.md).

O loop de capturar, organizar, explorar, selecionar, compor, revisar e reutilizar representa capacidades combináveis, não uma sequência imposta. [Fluxos](flows.md) registra como as áreas cooperam e distingue a fundação do produto futuro.

## UI — decisão de adoção
**Usar `@deckjam/ui` como biblioteca de UI do Content Deck**, com origem Git indicada na [Change UI](changes/01-deckjam-ui.md). Antes de implementar componentes, verificar exports, contratos, tokens, estilos, exemplos, acessibilidade e suporte a tema/densidade na revisão efetivamente instalada. O checkout local consultado documenta componentes, padrões, Storybook e estilos fonte; não comprova resolução remota ou integração no consumidor.

Consumir diretamente os componentes públicos quando apropriado. O responsável autorizou `packages/ui` para componentes de UI mais complexos que a biblioteca não cobre; compor os recursos existentes e manter regras de negócio no produto. Não recriar equivalentes nem criar wrappers genéricos por padrão. Não alterar a biblioteca externa ou seu contrato sem autorização.

O sistema visual combina tokens, temas, componentes e padrões fornecidos por `@deckjam/ui` com composições locais em `packages/ui`. O pacote local pode conter layouts e interações reutilizáveis que preencham lacunas reais; não é presumido como sede exclusiva dos tokens nem como réplica do design system externo. Padrões de escolha, comparação e composição são direções, não componentes já disponíveis.

Componentes candidatos (não inventário confirmado de `@deckjam/ui`): Button, Input, Select, Checkbox, Textarea, Card, Badge, Dialog, Dropdown, Sidebar, Tabs, SearchField, EmptyState, Alert, ResourceCard e indicadores de carregamento. Emergem por necessidade real, não catálogo antecipado. Storybook somente se volume justificar.

## Verificação e observabilidade
Verificar efeitos observáveis, interação real, acessibilidade, estados visuais, preservação de dados e falhas relevantes. Capturas visuais complementam testes de comportamento, não os substituem. Para persistência local, priorizar resultados explícitos de operações, logs estruturados locais e inspeção de IndexedDB conforme necessidade; não coletar conteúdo privado remotamente. Telemetria de interação somente com finalidade e autoridade.

Mudanças de padrões devem ser registradas por Context após discussão e evidência, não por conveniência de implementação. Ver [Change de alinhamento UI](changes/01-deckjam-ui.md).
