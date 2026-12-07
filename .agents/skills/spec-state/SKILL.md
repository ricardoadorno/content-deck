---
name: spec-state
description: Raciocinar sobre estados implícitos e explícitos, invariantes, transições, falhas, concorrência e recuperação sem impor máquinas de estado.
---
# State & Failure Engineering

**Acione** quando comportamento envolve estado mutável, persistência, transições, exceções, concorrência, interrupção, consistência ou recuperação. Não pressuponha necessidade de biblioteca de máquinas de estado.

- Descubra estados existentes, inclusive implícitos: local, persistido, derivado, cache, externo e projeções. Identifique autoridade, origem, duração, mutações, dependências e sincronização.
- Trace trajetórias por operações e fronteiras. Explicite estados iniciais, estímulos, precondições, transições, efeitos e estados finais. Distinga resultado aceito de efeito concluído. Identifique invariantes e estados impossíveis segundo contratos autorizados.
- Modele falhas esperadas, rejeições, exceções técnicas, efeitos parciais, interrupção, duplicidade, retries, concorrência e recuperação conforme risco. Não confunda falha observada com causa confirmada.
- Escolha a menor representação suficiente: tipos, regras locais, transições controladas, ciclo de vida durável, modelo executável ou verificação formal. Avalie segurança (nada proibido acontece) e progresso (resultados esperados podem ocorrer sob condições explicitadas).
- Contribua com BR/QR, estados, invariantes e obrigações de recuperação na Change. Encaminhe cenários à verificação e estados/resultados observáveis à observabilidade. Questões de intenção ou design transversal retornam a Product/Context.

**Referências:** [topologia e ciclo de vida](references/state-topology.md), [transições e formalização](references/transitions-formalization.md), [falhas e recuperação](references/failure-recovery.md).

**Limites:** não promover hipótese de risco a defeito demonstrado, nem formalizar todo o sistema. Não implementar código ou alterar contratos de outros papéis. Preserve autoridade sobre estado e evidências independentes.
