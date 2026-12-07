# Transições, invariantes e formalização

Para cada transição relevante, descreva estado inicial, evento/estímulo, condição/guarda, estado resultante, efeito e comportamento quando inválida. Identifique estados terminais, cancelamento e ausência de conclusão quando pertinentes. Modele combinações impossíveis por tipos, regras ou modelo explícito conforme custo. Distinga rejeição válida de violação de invariante.

Profundidades possíveis (não são uma escada obrigatória):
0. Estado implícito compreendido por tipos e código.
1. Semântica explícita: estados, autoridade e invariantes.
2. Transições controladas: operações/reducers com guardas.
3. Ciclo de vida durável: persistência, recuperação e consistência.
4. Modelo executável: máquina de estados/statechart ou equivalente.
5. Verificação formal: propriedades, model checking, análise de alcançabilidade.

Escolha pelo risco, combinações de estados, concorrência, necessidade de recuperação e custo de manutenção. Uma máquina explícita não assegura correção sozinha: verifique ligação entre modelo, código e efeitos. Para propriedades de progresso, declare pressupostos de ambiente (por exemplo, serviço disponível ou política de retry finita).

Exemplo candidato: editing → saving → saved/failed; failed → editing para retomar se autorizado. Invariante: não representar sucesso confirmado antes do efeito exigido. Não assumir que edição e persistência são o mesmo estado, ou que duas tentativas concorrentes possuem a mesma identidade.

Use property-based/model-based testing, testes de transição e fault injection conforme risco. A formalização acima é proposta operacional, não escala de maturidade prescrita pela Spec 1.0.
