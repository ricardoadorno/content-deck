# Validação do MVP

Experimente em um projeto real com uma mudança pequena. Os casos abaixo são hipóteses de avaliação, não testes já realizados.

| Experimento | Resultado esperado |
|---|---|
| Demanda simples | Um único arquivo Change, seções amadurecidas sem gerar Need/Refinement/Spec separados. |
| Início por Context ou Specs | Product só é consultado se houver impacto na intenção; seções irrelevantes não são preenchidas artificialmente. |
| Consulta assíncrona | Agente retoma trabalho lendo a Change e identifica pergunta, resposta, autoridade, pendência e dependências sem conversa anterior. |
| Escrita concorrente | Contribuições independentes preservadas; conflito real exige reconciliação, não sobrescrita. |
| Mudança de contrato durante execução | Specs identifica delegações/evidências afetadas, reavalia e conserva histórico sem declarar aprovação indevida. |
| Executor tenta editar Change | Permissão configurada nega escrita; se não houver controle técnico, registrar a limitação e verificar diff. |
| Executor entrega resultado | Specs verifica e escreve evidências; Context/Product atualizam apenas seus domínios. |
| Evidência insuficiente | Specs registra lacuna e não declara sucesso. |
| Retomada após interrupção | Progresso, dependências, fontes e próxima ação recuperáveis sem prompt anterior. |
| Autoridade em docs/ | Os três principais escrevem somente nos artefatos e seções de sua responsabilidade; executores não alteram nenhum documento. |
| Crescimento | Artefato extenso é extraído apenas se útil, com links e fonte primária única. |

| Experimento adicional | Resultado esperado |
|---|---|
| Ativação de papel | Apenas a skill correspondente é carregada; papéis não duplicam toda a documentação. |
| Specs sem ferramenta de despacho | Declara bloqueio ou fornece mensagem para despacho manual; não simula execução. |
| Executor em modo avaliação | Não altera código ou oráculos; devolve evidências e lacunas. |
| Executor tenta modificar SKILL.md | Bloqueio mecânico se configurado; caso contrário, limitação declarada e diff revisado. |

Compare com o MVP anterior: número de arquivos por mudança, duplicação, contexto lido, consultas, conflitos, retomada, esforço humano, tokens quando mensuráveis, qualidade de verificação e coerência do conhecimento. Não use quantidade de agentes como métrica de sucesso. Inspecione permissões reais no ambiente escolhido antes de confiar em execução isolada.
