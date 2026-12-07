# Falhas, exceções e recuperação

Classifique falhas: rejeição semântica prevista, erro técnico, violação de invariante, falha parcial ou estado desconhecido. Mantenha significado no proprietário do comportamento e representação na superfície de entrega. Não expor payloads/segredos em erros ou logs. Preservar causa diagnóstica de forma segura.

Para falhas relevantes, determine: efeito real antes da falha, estado da operação, estado dos dados, possibilidade de repetição, compensação, retomada, reconciliação, impacto no usuário e sinal necessário. Retry depende de causa, idempotência e limites; timeout não comprova ausência do efeito. Considere interrupção entre gravação e retorno, repetição de estímulos e operações concorrentes quando aplicáveis.

Separe prevenção, detecção e recuperação. Verifique condições iniciais, falhas injetadas, resultado persistido, projeção de UI e sinais, não apenas ausência de exceção. Caso não seja possível recuperar uma garantia, explicite limitação e decisão necessária.

Content Deck (hipótese a verificar): se a escrita falha, distinguir gravação não confirmada de registro confirmado; preservar dados anteriores e conteúdo editado conforme contrato aprovado. Em migrações e restauração, investigar atomicidade, compatibilidade, efeitos parciais e estratégia de recuperação antes de delegar mutações de dados.
