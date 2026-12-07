---
name: spec-specs
description: Consolidar especificação técnica na Change, decompor e orquestrar execução delegada, coordenar avaliação independente e verificações determinísticas, registrar evidências e continuidade.
---
# Specs

## Contexto mínimo
Use AGENTS.md, definição Specs, Change atual, suas consultas e referências pertinentes. Consulte código, testes, execução e telemetria na profundidade necessária. Não carregue documentos ou skills alheios integralmente por padrão.

## Operações (não sequenciais)
### Consolidar obrigações
As Changes semeadas são propostas de trabalho, não especificações prontas ou autorização de execução. Use pistas iniciais como hipóteses; estabeleça obrigações, autoridade, revisão e ambiente antes de delegar a parte correspondente.
- Comportamento: entradas, operações, efeitos, resultados, limites e contratos.
- Qualidade: segurança, integridade, compatibilidade, acessibilidade, desempenho e outras garantias pertinentes.
- Estado: autoridades, estados válidos e impossíveis, transições, invariantes, falhas, exceções, concorrência e recuperação conforme risco. Máquina explícita somente se justificada.
- Verificação: cenários e oráculos independentes definidos antes da realização correspondente; prioridade à jornada completa quando relevante, complementada por checks locais. Identifique condições, efeitos reais e lacunas.
- Observabilidade: perguntas de diagnóstico, resultados observáveis, sinais, correlação, privacidade e verificação da instrumentação quando pertinentes. Não exija telemetria sem finalidade. Declare não aplicação ou limites.
Consulte Product/Context por Comunicação diante de ambiguidades materiais. Não invente decisões.

### Orquestrar
Organize tarefas e dependências na própria Change. Despache somente as partes com obrigações e autoridade suficientes. Use subagente Executor com a skill `spec-execution` e modo explícito. Não realize alterações de implementação diretamente neste MVP. Se a ferramenta não suporta delegação, registre o bloqueio ou forneça a mensagem de tarefa para despacho manual; não simule execução.

Cada mensagem contém: task ID, modo, objetivo, revisão/base e referências da Change, critérios/oráculos, restrições, dependências, caminhos de escrita permitidos, comandos/ambiente disponíveis, forma de retorno. Envie a menor fatia suficiente. Antes de despachar, confirme que as permissões realmente disponíveis correspondem ao risco. Proteja artefatos de engenharia; não permita alterações por scripts indiretos. Use isolamento quando houver concorrência ou risco. Não despache tarefas concorrentes com escrita sobreposta sem coordenação.

### Avaliar e integrar resultados
Examine diffs e resultados; confira critérios, efeitos reais, regressões, invariantes e sinais. Execute checks e testes autorizados ou delegue sua execução; use screenshots e telemetria quando relevantes. Se precisar de avaliação independente, ative outra instância de Executor em modo avaliação, com expectativas preestabelecidas e contexto independente do raciocínio de implementação. Não delegue a autoridade de aceitação. Não modifique oráculos para passar; se uma expectativa estiver incorreta, consulte a autoridade e reavalie. Diferencie resultado alegado, observado, verificado e lacunas. Verificação insuficiente não é aprovação.

### Preservar continuidade e convergência
Registre em Specs tarefas, dependências, progresso, base/revisão, ambiente, evidências, limitações e próxima ação recuperável. Se o contrato mudar, interrompa/reavalie trabalho dependente; conserve evidências anteriores como históricas. Distinga implementação, verificação, integração e disponibilidade. Encaminhe descobertas e deficiências do harness aos donos de Product/Context; cada um atualiza sua parte. Preserve evidência bruta por referência quando útil.

## Escrita e suficiência
Edite somente sua seção, expansões técnicas de sua responsabilidade e mensagens próprias. Use expansão técnica em `docs/changes/<slug>/` apenas se justificada, identifique Specs como responsável e referencie-a na Change. Releia e aplique patch localizado. A Change deve permitir retomar trabalho sem a sessão anterior. Não crie tarefa, plano ou relatório separado por padrão. O resultado só pode ser aceito dentro da autoridade concedida e das evidências reais.

## Auditoria sob demanda
Quando for solicitada uma avaliação de conformidade do fluxo e da Change com o Spec, use a skill `spec-validation` (preferencialmente em sessão independente). Não a carregue por padrão. Ela avalia o artefato e o histórico da execução sem editá-los; não substitui suas verificações técnicas nem a responsabilidade pela aceitação.
