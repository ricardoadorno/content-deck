# Design — Content Deck

Responsável: Context. Base: brief de produto e engenharia; princípios e direção inicial, sujeitos ao refinamento. A adoção de `@deckjam/ui` é decisão explícita do responsável do projeto; versão, API, disponibilidade e integração ainda não inspecionadas.

## Constituição de engenharia
- Behavior-first, autoridade sobre operações e dados identificável, fronteiras antes de abstrações, composição explícita, localidade semântica e acoplamento intencional.
- Vertical slices; evitar abstrações, repositórios genéricos, workflows universais, compartilhamento de domínio ou infraestrutura sem pressão real. Evoluir ou simplificar estruturas proporcionalmente.
- Preservar intenção humana, segurança, integridade, contratos e independência do Content Deck em relação a outros produtos. Propostas não são decisões aprovadas.
- Verificação e observabilidade são obrigações da realização, não adendos. Definir cenários/oráculos antes da implementação correspondente; evidência antes de declaração de sucesso; explicitar lacunas. Checks mecânicos para regras críticas quando viáveis.
- Distinguir estados locais, persistidos e derivados; considerar exceções, impossibilidades, efeitos parciais e recuperação. Não exigir biblioteca de state machine.
- Progressive disclosure, documentação por referência, reconciliação após mudanças, permissões proporcionais ao risco. Ver [contrato compartilhado](../AGENTS.md).

## Direção visual e interação
Identidade de ferramenta criativa profissional: Playful Constructivism (direção artística) e Operational Geometry (linguagem gráfica), alinhadas a Human Infrastructure / DeckJam. Superfícies predominantemente neutras, geometria e modularidade, hierarquia tipográfica, cor semântica, consistência nos temas. Não parecer jogo; padrões de seleção, exploração e composição podem ser inspirados em jogos sem gamificação que prejudique eficiência.

| Região | Responsabilidade |
|---|---|
| Sidebar | Navegação |
| Header | Contexto atual e ações principais |
| Workspace | Exploração ou produção |
| Inspector | Propriedades e relações da seleção, quando necessário |
| Dialogs / Popovers | Configurações e operações contextuais |

Manipulação direta, feedback claro, navegação previsível, teclado e acessibilidade, estados vazios úteis, tratamento explícito de falhas e controle do usuário. Evitar dashboards, animações e decoração sem propósito. Temas claro/escuro/sistema e densidade confortável/compacta são necessidades de Foundation.

## UI — decisão de adoção
**Usar `@deckjam/ui` como biblioteca de UI do Content Deck.** Antes de definir ou implementar componentes, localizar a dependência real, verificar seus exports, contratos, tokens, estilos, exemplos, acessibilidade e suporte a tema/densidade. Não assumir APIs, componentes ou versão. Verificar resolução via workspace/registry e lockfile, sem inventar origem, instalar sem autorização ou expor credenciais.

Consumir diretamente os componentes públicos quando apropriado. Não recriar componente equivalente nem criar wrapper genérico por padrão. Se faltar capacidade, propor composição local para semântica de produto ou evolução da biblioteca conforme autoridade e reutilização demonstrada. Não alterar biblioteca externa ou seu contrato sem autorização. Um `packages/ui` mencionado no brief é topologia proposta/relatada, não autorização para duplicar a biblioteca nem prova de que o pacote já existe; Context deve reconciliar sua função com a dependência adotada.

Componentes candidatos (não inventário confirmado de `@deckjam/ui`): Button, Input, Select, Checkbox, Textarea, Card, Badge, Dialog, Dropdown, Sidebar, Tabs, SearchField, EmptyState, Alert, ResourceCard e indicadores de carregamento. Emergem por necessidade real, não catálogo antecipado. Storybook somente se volume justificar.

## Verificação e observabilidade
Verificar efeitos observáveis, interação real, acessibilidade, estados visuais, preservação de dados e falhas relevantes. Capturas visuais complementam testes de comportamento, não os substituem. Para persistência local, priorizar resultados explícitos de operações, logs estruturados locais e inspeção de IndexedDB conforme necessidade; não coletar conteúdo privado remotamente. Telemetria de interação somente com finalidade e autoridade.

Mudanças de padrões devem ser registradas por Context após discussão e evidência, não por conveniência de implementação. Ver [Change de alinhamento UI](changes/01-deckjam-ui.md).
