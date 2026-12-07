# Correlação e diagnóstico

Identifique, quando pertinente, identidades distintas de operação, requisição, workflow e tentativa. Propague contexto nas fronteiras relevantes; não confunda retry com nova operação semântica. Em trabalhos duráveis, correlacione estados e efeitos mesmo entre sessões, sem exigir trace único longo. Considere atraso, sampling e perda de sinais.

Para diagnóstico: delimite revisão/ambiente e janela, recupere sintomas e sinais autorizados, correlacione estados/efeitos e alterações, formule hipóteses, procure evidências contrárias e reproduza de forma controlada quando possível. Distingua causa demonstrada de inferência. Não executar ações destrutivas nem acessar produção por padrão.

Quando resultado pode ficar pendente, considere idade do estado, ausência de conclusão, backlog, reconciliação ou outro indicador proporcional. Não deduza sucesso pela ausência de erro. Telemetria incompleta pode limitar inferência; registre lacunas. Encaminhe achados sobre estado a `spec-state` e regressão a `spec-verification`.

No Content Deck local-first, investigar resultado de operação, browser e IndexedDB pode responder à pergunta sem rede. Evite incluir texto de referências, conteúdo criativo ou URL privada nos sinais sem finalidade/autorização.
