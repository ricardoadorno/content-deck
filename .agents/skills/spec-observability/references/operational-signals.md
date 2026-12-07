# Perguntas operacionais e contratos de sinais

Pergunte: o resultado aconteceu? Qual efeito produziu? Onde falhou? Quanto demorou, se relevante? Como localizar a execução? Como detectar ausência de conclusão? Identifique consumidor, decisão/ação possível e lacunas. Use sinais atuais quando respondem à pergunta com fidelidade suficiente.

Logs estruturados ajudam a investigar eventos e falhas; métricas ajudam a observar volumes, duração e tendências; traces ajudam a compreender causalidade e dependências; eventos de domínio representam resultados. Nenhum desses é obrigatório isoladamente. A autoridade do comportamento define semântica; transporte e coleta técnica não assumem significado do domínio.

Contrato proporcional: OR, pergunta, nome/identidade, produtor, esquema, unidades, condições de emissão, correlação, campos permitidos/proibidos, consulta/consumidor, compatibilidade, limitações e verificação. Não exigir documento separado. SLO e alertas dependem de finalidade e autoridade.

Exemplo candidato: distinguir sucesso, rejeição e gravação não confirmada em Library. A tentativa iniciada não é sucesso. Um clique de UI não equivale à alteração de seleção. Product analytics é finalidade distinta, não obrigação automática.
