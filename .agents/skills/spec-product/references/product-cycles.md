# Ciclos de produto e checkpoints

Um ciclo é uma unidade de investigação/decisão com propósito, limites, condições de encerramento e aprendizado recuperável. Não é sprint de implementação, nem uma Change obrigatória. Uma iniciativa pode exigir vários ciclos; um ciclo pode originar zero, uma ou mais Changes.

| Momento | Entrada | Resultado suficiente |
|---|---|---|
| Intake | Solicitação, retorno, dado ou ideia | Objetivo, produto, autoridade, baseline e próxima pergunta |
| Discovery | Incerteza com consequência | Evidência, hipótese, limites e perguntas restantes |
| Deliberação | Alternativas pertinentes | Escolha autorizada, ou decisão pendente e critérios |
| Shaping | Investimento candidato | Escopo, comportamentos, histórias, exclusões, riscos e aceitação |
| Readiness | Recorte para engenharia | Disposition, revisão e aprovação, ou bloqueios identificados |
| Learning | Evidência de execução/uso | Revisão de hipóteses, conhecimento e próxima decisão |

## Estado multidimensional
- Ciclo: aberto, em investigação, aguardando resposta, suspenso, encerrado (ou substituído).
- Conhecimento: fornecido, observado, inferido, proposto; natureza e força da evidência independentes.
- Intenção: proposta, aprovada, rejeitada, substituída. Aprovação não valida hipótese de valor.
- Handoff: não aplicável, rascunho, pronto para refinamento, ou bloqueado. Prontidão técnica é outra dimensão, sob Specs.
- Aprendizado: hipótese aberta, apoiada, contrariada, inconclusiva; não chamar de validada sem método suficiente.

## Checkpoint recuperável
Para ciclo que atravesse sessões, use seção em `docs/product.md` ou `docs/discovery/<slug>.md` quando justificar. Cabeçalho: Responsável Product; objetivo; ciclo e revisão identificáveis; status; fontes; conclusões e decisões com referência; perguntas abertas (impacto e responsável); próxima ação e critério de parada; Changes relacionadas. Atualize após resposta material, antes de suspender e ao encerrar. Não transcreva conversas inteiras. Se o ciclo estiver todo localizado numa Change existente, referencie o registro lá; não duplique.

## Reentrada
Leia checkpoint e fontes afetadas, procure decisões mais recentes, confirme autoridade e retome pela pergunta ainda aberta. Não repita entrevista respondida. Se houver divergência, preserve ambas versões e peça resolução. Ao alterar uma decisão, comunique aos donos de seções afetadas, identifique revisão anterior e mudanças de semântica. Não altere progresso de implementação, testes ou integração por inferência.
