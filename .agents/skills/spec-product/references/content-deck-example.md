# Exemplo — Library (simulação, não decisão real)

Base: `docs/product.md` e `docs/changes/02-library.md` do scaffold Content Deck. A seed prevê captura, consulta, edição e exclusão de referências, tipos candidatos e preservação de relações. Não comprova uso, código ou aprovação das políticas abaixo.

## Entrada e sondagem
Objetivo candidato: delimitar o primeiro recorte de captura e manutenção. Ler apenas a intenção existente, consultas e decisões associadas. Descobrir se há tarefa criativa real que exige captura de links ou notas. Questões que alteram o recorte: URL obrigatória por tipo? Qual consequência de excluir uma referência usada em coleção/investigação? Duplicatas são proibidas, permitidas ou sinalizadas? Uma nota sem fonte externa é referência ou outro conceito?

## Entrevista (perguntas exemplificadas, sem respostas inventadas)
Começar por: “Em uma atividade criativa real, que material você precisa conseguir salvar e recuperar primeiro?” A partir da resposta, aprofundar tipos e exemplos. Se regras de exclusão afetarem relações, perguntar sobre manter histórico, impedir exclusão ou desvincular; explicitar consequências sem escolher política pelo usuário. Investigar realidade técnica com Context se necessário. Registrar questões/respostas reais no ciclo e Comunicação pertinente, com status.

## Possíveis saídas
- Sem uso concreto identificado: disposition RESEARCH_MORE; checkpoint com tarefa a observar. Nenhuma Change nova.
- Protótipo autorizado: PROTOTYPE; recorte e limite de aprendizado, sem declarar solução final.
- IMPLEMENT: somente após decisão sobre comportamento e exclusões do recorte, aceitação descritiva e aprovação da revisão correspondente. Reutilizar `02-library.md` se identidade preservada; caso precise separar captura e exclusão, propor mudanças e obter acordo de escopo, sem apagar seções dos outros agentes.

## Exemplo de preenchimento (ainda rascunho)
Na seção Product: origem seed; objetivo recuperar material útil em uma atividade criativa; escopo candidato captura/consulta dos tipos decididos; exclusões a confirmar; história US-07; aceitação candidata: cadastrar referência válida e recuperá-la em outra sessão; questões de tipos e duplicatas pendentes; aprovação não registrada; não despachar implementação. Se exclusão ficar fora do recorte, comunicar impacto em US-08 e referências; não fingir que escopo já mudou.

Context investiga viabilidade e design (inclui `@deckjam/ui` conforme restrição existente); Specs define operações, persistência, estados, testes, telemetria e orquestra. Product não inventa contratos técnicos. Retorno da engenharia sobre referência em uso reabre somente decisão afetada. Nenhuma entrevista, execução, evidência ou aprovação ocorreu neste exemplo.
