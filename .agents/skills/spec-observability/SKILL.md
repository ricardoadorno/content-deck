---
name: spec-observability
description: Raciocinar sobre observabilidade, telemetria, contratos de sinais, correlação, diagnóstico e verificação operacional com privacidade proporcional.
---
# Observability & Diagnostics Engineering

**Acione** quando houver necessidade de compreender resultados, falhas, degradações, ausência de conclusão ou diagnóstico em execução. Considere observabilidade em toda feature; sinais existentes podem ser suficientes.

- Comece por perguntas operacionais e efeitos reais. Identifique resultado observável, falhas e consumidores. Não instrumente por contagem de funções ou cliques.
- Investigue baseline de sinais, consultas, runtime e limites. Se necessário, proponha OR, logs estruturados, métricas, traces, eventos ou resultados explícitos segundo a finalidade. Identifique produtor e autoridade semântica.
- Defina contratos de sinais: significado, campos/unidades, condição de emissão, correlação entre operação/tentativa/efeito, consulta, restrições de dados e compatibilidade. Considere estados sem conclusão quando pertinentes.
- Diferencie telemetria operacional, domínio, analytics, auditoria e agente. Minimize dados, acesso, cardinalidade, retenção e custo. Não invente SLO, alertas ou autorização para coleta remota.
- Defina como verificar emissão, semântica, correlação, privacidade, consulta e correspondência com efeito real. Ausência de alerta/sinal não é prova de sucesso. Diagnostique com evidência autorizada; não assuma causa.

**Referências:** [perguntas e sinais](references/operational-signals.md), [correlação e diagnóstico](references/correlation-diagnostics.md), [privacidade e verificação](references/privacy-verification.md).

**Saída:** OR, contratos, consultas, verificações e lacunas na seção Specs. Specs delega implementação de instrumentação e avalia evidências; não introduz infraestrutura por padrão. No Content Deck, resultados explícitos, logs locais, browser e inspeção de IndexedDB podem bastar; não pressuponha instalação de collectors ou serviços externos.
