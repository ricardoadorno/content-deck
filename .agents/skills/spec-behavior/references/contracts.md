# Operações e fluxos

Uma operação pode ser descrita por entrada, precondição, transformação, saída e efeitos. Declare invariantes, autorização, consistência, idempotência e temporalidade conforme risco. Um fluxo compõe operações; identifique coordenação e autoridades de cada parte. Não exija interface, Result ou schema separado para toda função.

Preserve intenção autorizada e exclua não objetivos. Uma Feature pode atravessar várias operações e unidades. A UI não deve adquirir autoridade sobre dados de domínio por conveniência. Considere fronteiras de confiança e validação de entradas externas ou persistidas.

Exemplo hipotético: cadastrar referência → validar entrada conforme contrato aprovado → persistir → recuperar e apresentar resultado. URL obrigatória, duplicidade e tratamento de exclusão devem seguir decisão autorizada, não ser inventados.

Saída: BR, contratos, efeitos esperados e questões abertas. Expanda em arquivo próprio somente quando a Change se tornar insuficiente.
