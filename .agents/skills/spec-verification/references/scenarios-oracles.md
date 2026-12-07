# Cenários e oráculos independentes

Modelo proporcional: requisito/VR relacionado; estado inicial; estímulo; fronteira; condições, dados e falhas simuladas; resultado esperado; efeitos persistidos/externos; oracle; referência ao teste e limitações. Defina antes da implementação correspondente. Preserve a independência da expectativa em relação ao código produzido.

Considere caminho válido, rejeição, falhas parciais, duplicidade, concorrência, recuperação, autorização e isolamento conforme risco. Não invente casos de negócio como requisitos aprovados. O oráculo deve confrontar resultado e efeitos reais; ausência de exceção, status HTTP ou evento de sucesso isolado pode ser insuficiente.

Exemplo candidato para Library: criar referência autorizada, recarregar, recuperar pelo identificador e conferir dados persistidos e apresentação. Para falha controlada de escrita, verificar que não houve sucesso falso e que dados anteriores foram preservados conforme contrato. Se houver sinal de conclusão, confrontá-lo com a persistência efetiva. O exemplo não é evidência executada.

Procure reproduzir falha antes da correção ou demonstrar que o teste rejeita defeito relevante quando viável. Não reproduzir a implementação como oracle; use expectativa independente, propriedade ou fixture autorizada.
