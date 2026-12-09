# CHG-001 — Escrita e revisão no Studio

## Identidade

- Necessidades ativas [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio), [N07 Preservação e continuidade](../refinement/problems/PRB-001-content-deck.md#n07-preservação-e-continuidade), [N08 Eficiência de interação](../refinement/problems/PRB-001-content-deck.md#n08-eficiência-de-interação) e [N09 Continuidade cognitiva e contextual](../refinement/problems/PRB-001-content-deck.md#n09-continuidade-cognitiva-e-contextual).

## Context

O usuário consegue criar, retomar, editar e guardar um rascunho local, organizar suas tags e avançar por Revisão, Concluído e reabertura na própria página do conteúdo.

- **Situação.** Engenharia fechou rotas, leitura e escrita, Markdown no próprio campo e catálogo compartilhado. A descrição permanece integral. Os contratos orientam os quatro tickets do Studio. [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)
- **Dependências operacionais.** A garantia de persistência local e a identidade compartilhada das tags fazem parte do recorte. O editor pode ser avaliado a partir de um rascunho novo ou existente. Listas, arquivos e mural têm escopos próprios.
- **Referências.** [Criação e revisão no Studio](../refinement/problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Escrever e revisar no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio) · [Compromissos compartilhados](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#compromissos-compartilhados)

### Linhagem contextual

| Batch no [registro](../registry/batches.yaml) | Relação | Contribuição |
| --- | --- | --- |
| BATCH-001 | co-refined | [N06 Studio](../refinement/problems/PRB-001-content-deck.md#n06-studio) e necessidades acima |
| BATCH-003 | co-refined | [Foco e frequência de escrita](../refinement/problems/PRB-001-content-deck.md#foco-e-frequência-de-escrita) |
| BATCH-010 e BATCH-011 | co-refined | [Criação e revisão no Studio](../refinement/problems/PRB-001-content-deck.md#criação-e-revisão-no-studio) · [Calendário direto e estado de sincronização](../refinement/problems/PRB-001-content-deck.md#calendário-direto-e-estado-de-sincronização) |
| BATCH-012 | co-refined | [Necessidades de UX confirmadas no protótipo](../refinement/problems/PRB-001-content-deck.md#necessidades-de-ux-confirmadas-no-protótipo) |
| BATCH-013 | co-refined | [Escrever e revisar no Studio](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#escrever-e-revisar-no-studio) |
| BATCH-019 | co-refined | [Refinamento para planejamento](#refinamento-para-planejamento) |
| BATCH-020 | co-refined | [Diretrizes de produto para o editor](#diretrizes-de-produto-para-o-editor) |
| BATCH-021 | co-refined | [CHG-001 Editor e persistência](../refinement/SPEC-001-primeiro-recorte.md#chg-001-editor-e-persistência) |
| BATCH-022 | co-refined | [VAL-001 Validar a jornada de escrita no Studio](validation-ticket.md) |
| BATCH-023 | co-refined | [Passagem para execução](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução) |

## Registro da transformação

### Problem & Requirements

A primeira rotina de escrita precisa funcionar a partir de um rascunho vazio e preservar o trabalho entre sessões. Os comportamentos observáveis do editor e das transições estão nos [requisitos do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) e na [aceitação do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-do-editor).

### Engineering

A Engenharia definiu as superfícies de acervo e tags, transições com datas civis e confirmação de escrita por revisão. A descrição permanece integral. CodeMirror usa a fonte Markdown com formatação na apresentação do próprio campo.

[Operações de conteúdo](../../docs/contracts/acervo-local.md#operações-de-conteúdo-do-studio) · [Tags](../../docs/contracts/acervo-local.md#superfície-compartilhada-de-tags) · [Escrita e transições](../../docs/flows/primeiro-recorte.md#escrita-local-e-transições) · [Markdown](../../docs/flows/primeiro-recorte.md#markdown-no-campo) · [Passagem por ticket](../refinement/plans/PLN-001-integracao-primeiro-recorte.md#passagem-para-execução)

### Specification

A automação de jornada e a coleta de evidências estão no [VAL-001](validation-ticket.md).

[Unidades de execução da CHG-001](tickets.md).

O refinamento conjunto detalha as interfaces de acervo, tags e persistência em [CHG-001 Editor e persistência](../refinement/SPEC-001-primeiro-recorte.md#chg-001-editor-e-persistência).

#### Refinamento para planejamento

Os [requisitos do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) permitem organizar a verificação em três resultados:

| Resultado | Verificação proposta |
| --- | --- |
| Criar e retomar escrita local | Criar dois rascunhos vazios distintos, editar um deles e recuperar a edição ao recarregar. Digitar `## Ideia`, verificar a formatação automática e voltar à linha para editar os marcadores. Exercitar uma falha de escrita e confirmar que uma gravação anterior não sinaliza sucesso para a edição mais recente. |
| Avançar e reabrir no editor | Abrir o calendário diretamente em cada ação. Conferir as datas após concluir e reabrir, a proteção dos campos em Concluído e a retomada da escrita em Revisão. |
| Organizar tags compartilhadas | Criar, associar, desassociar e renomear tags, inclusive em Concluído. Conferir que a renomeação conserva as associações e propaga o nome onde a mesma tag é usada. |

- **Engenharia.** Definir como o autosave local confirma a edição mais recente, trata falhas e alimenta o badge. A [direção de persistência](../../docs/design/persistence.md#unidade-de-autoridade) distingue pendência, confirmação e erro.
- **Engenharia.** Detalhar o contrato que sustenta as transições com data e a identidade compartilhada das tags. A verificação da propagação pode usar consumidores já disponíveis ou o contrato compartilhado, conforme o desenho aprovado para o recorte.

O próximo insumo para a decomposição em Specs e Tickets é a estratégia da CHG-001. Os resultados acima são uma proposta de organização da verificação baseada nos requisitos existentes.

#### Diretrizes de produto para o editor

- **Corpo.** A pessoa escreve texto e digita os símbolos de Markdown para aplicar formatação automaticamente no próprio campo. Ao digitar `## Ideia`, o campo formata a linha como título e oculta o `##`. Ao voltar à linha, o marcador reaparece e pode ser editado. Todas as alterações acontecem nesse campo, sem barra de formatação. A experiência é a prioridade para avaliar o mecanismo técnico. [Direção técnica de texto](../../docs/design/content-processing.md#texto-editável)
- **Descrição.** Campo de uso livre para sinopses, contexto e outras anotações. O refinamento ainda não estabeleceu um limite de caracteres.
- **Autosave.** O tratamento se restringe à gravação local. Produto indicou repetir tentativas de gravação quando houver recuperação possível e registrar erros de implementação no console. Engenharia detalha as condições de tentativa e o vínculo com o badge existente.
- **Conclusão.** A data de publicação pode ser passada ou futura. A escolha da data muda o estado para Concluído imediatamente, conforme ESC-04. A aceitação de datas passadas substitui a orientação inicial de datas exclusivamente futuras.

#### Passagem para planejamento

- **Handoff.** Incorporar as diretrizes de produto ao [comportamento do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#comportamento-do-editor) e à [aceitação do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-do-editor). Registrar a aplicação imediata de Concluído ao escolher uma data passada ou futura.
- **Engenharia.** Definir o mecanismo do Markdown no próprio campo, a regra de tamanho da descrição, o comportamento do autosave local e o contrato de estados, datas e tags. Se a regra de tamanho restringir o uso livre da descrição, confirmar o impacto com Produto.
- **Specs.** Após a definição da estratégia técnica, converter os três resultados do [refinamento](#refinamento-para-planejamento) em Specs verificáveis e decompor a execução em Tickets da CHG-001.
