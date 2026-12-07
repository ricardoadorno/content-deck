# Privacidade, custo e verificação de sinais

Diferencie telemetria operacional, analytics de produto, audit trail e telemetria de agentes; cada finalidade tem autorização, retenção, integridade e acesso próprios. Não registrar segredos, conteúdo privado ou payloads sensíveis por conveniência. Minimize dados, campos, cardinalidade e retenção. Evite IDs únicos como labels de métricas agregadas; use correlação em logs/traces autorizados quando necessário. Avalie overhead, sampling, custo e compatibilidade de consumidores.

Verifique sinais relevantes em cenários reais ou controlados: emissão e não emissão quando aplicável; significado, esquema, unidades, correlação, campos proibidos e consulta recuperável. Use exporter local/em memória se suficiente, verifique pipeline real quando sua garantia importar. Confronte sinal de sucesso com o efeito real por oracle independente. Teste ausência de falso sucesso em falha. Não usar log como substituto de persistência ou audit trail.

Para release relevante, proponha condições de detecção, ação e recuperação proporcionais, com responsabilidade e autorização. Não invente metas numéricas. Evidência pós-release complementa, não é presumida na aceitação pré-release. Registre limitações do ambiente e deficiências de diagnóstico a Context.
