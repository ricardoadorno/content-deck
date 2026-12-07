# Orchestration

Specs é responsável pela realização integrada, não pela autoria do código. Defina tarefas pequenas o suficiente para delimitar autoridade, mas coesas o suficiente para preservar comportamento e evidência. Inclua implementação, testes e instrumentação aplicáveis; não deixe VR/OR para depois por conveniência.

Antes de despachar a parte correspondente: intenção/escopo autorizados; baseline conhecido; obrigações e oráculos definidos; dependências satisfeitas ou explicitamente separadas; ambiente e escrita autorizada compatíveis com risco. Não exija resolução de questões independentes.

Use execução sequencial quando dependências ou escrita se sobrepõem; paralelize somente tarefas realmente isoláveis, com revisão/base e integração explícitas. Não transfira ao executor a responsabilidade por decidir contratos transversais. Em conflito, pause/replaneje tarefas afetadas. Preserve trabalho alheio.

Specs pode executar checks autorizados para avaliar, mas delega alterações técnicas. Integração de resultados respeita permissões e políticas do projeto; não implica deploy. Sem recurso de subagentes, prepare despacho manual e declare não executado. Sem proteção de arquivos efetiva, declare risco; não despache operação de risco incompatível com o isolamento disponível.
