# VAL-001 Validar a jornada de escrita no Studio

**Change responsável.** [CHG-001](change.md#identidade). Este ticket entrega apenas automação e artefatos de reprodução para a validação das necessidades N06 a N09. [Requisitos do editor](../refinement/requirements/REQ-001-primeiro-recorte-content-deck.md#aceitação-do-editor) · [Decisões de produto](change.md#diretrizes-de-produto-para-o-editor) · [Evidências esperadas](../refinement/SPEC-001-primeiro-recorte.md#execução-e-evidências)

**Dependências.** Os quatro [tickets do editor e acervo](tickets.md). A jornada principal usa a superfície de escrita e o IndexedDB do build, com contexto limpo. A instrumentação para testar falha e atraso de escrita pode usar a fronteira de persistência em um caso complementar, sem substituir a persistência da jornada principal.

## Jornada automatizada

1. Em um único teste Playwright, abrir o Studio, criar um rascunho e conferir que título, descrição e corpo começam vazios. Escrever título e descrição distintos. No corpo, digitar `## Ideia`, observar o título formatado com o marcador oculto, voltar à linha para conferir o marcador editável e completar o texto.
2. Criar e associar uma tag pelo botão `+`. Renomeá-la pelo badge e conferir que permanece associada. Aguardar o estado de salvamento confirmado. Voltar ao Studio, abrir a URL do item e recarregar. Conferir título, descrição, corpo e nome atualizado da tag.
3. Enviar para Revisão pelo calendário do botão. Concluir com data passada e conferir conclusão imediata, data de publicação e bloqueio de título, descrição e corpo. Conferir que a tag ainda pode ser desassociada e associada pelo editor.
4. Reabrir com nova data de revisão. Conferir publicação removida, campos editáveis e persistência da reabertura e de uma nova edição após recarga.
5. Em casos complementares, criar dois rascunhos vazios com URLs distintas, concluir com data futura e exercitar uma confirmação de escrita atrasada e uma falha recuperável. Verificar o badge enquanto a edição mais recente está pendente, a preservação do texto e o sucesso após recuperação.

## Evidência e inspeção

- Salvar `editor-salvo`, `calendario-revisao`, `editor-concluido` e `editor-reaberto` em desktop. Capturar `editor-estreito` em viewport móvel. Comparar visualmente a composição estável de `editor-concluido` com referência revisável e conferir campos de escrita, coluna de metadados, badge e tags legíveis. Verificar foco dos controles e ausência de rolagem horizontal no cenário estreito.
- Entregar `apps/web/tests/studio-writing.spec.ts` e um roteiro de execução com os estados esperados em cada captura. Comando seletivo `pnpm test:e2e apps/web/tests/studio-writing.spec.ts`.
