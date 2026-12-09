# Processamento de conteúdo

## Texto editável

Markdown é a direção técnica para texto interoperável. Produto aprovou formatação no próprio campo para o primeiro recorte. A [composição do editor](../flows/primeiro-recorte.md#markdown-no-campo) detalha a apresentação sem modificar a fonte. A infraestrutura mantém estas responsabilidades distintas.

| Responsabilidade | Mecanismo previsto | Representação que atravessa a fronteira |
| --- | --- | --- |
| Edição direta | CodeMirror 6 via `@uiw/react-codemirror` e linguagem Markdown. | Texto e alterações necessárias à edição. Seleção e histórico pertencem ao editor. |
| Análise e transformação | `unified`, `remark-parse`, plugins pertinentes e `remark-stringify`. | Texto entra no parser e estrutura Markdown passa para as operações que precisam manipulá-la. |
| Apresentação | `react-markdown` com `remark-gfm` quando houver renderização GFM. | Conteúdo renderizado com componentes e estilos da interface consumidora. |
| Dados de produto | Module responsável. | Representação e invariantes definidos no contrato da capacidade. |

Operações estruturais podem alterar a formatação ao serializar. Um fluxo que precise preservar a edição original mantém o texto de origem e verifica quais alterações são intencionais. A renderização externa mantém HTML arbitrário e execução de código incorporado desabilitados. URLs passam pela política de links da superfície. Imagens remotas exigem decisão explícita sobre carregamento e privacidade. Sanitização especializada entra caso um fluxo aceite estruturas HTML processadas.

## Troca de arquivos

O Studio recebe JSONC, oferece prévia e seleção, e exporta JSON com o subconjunto escolhido. O parser precisa reconhecer a gramática JSONC e a validação deve ocorrer antes de aplicar operações. Prévia e confirmação são fronteiras diferentes. Entre elas, o estado persistido pode mudar em outra aba. A confirmação valida a versão atual e registra somente as resoluções escolhidas. [Requisitos de troca no Studio](../../changes/refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#importar-e-exportar-conteúdos-do-studio)

A Library tem fluxo próprio para referências de texto e imagem. As APIs File e Blob fornecem os mecanismos do navegador para conteúdo binário. Os [contratos de intercâmbio v1](../contracts/intercambio-local.md) definem formato, metadados, limites e tratamento de entradas inválidas para os dois fluxos.
