# State Topology & Flow

Investigue quais estados existem e onde vivem: componente/UI, memória de módulo, armazenamento persistente, cache, serviço externo ou representação derivada. Para cada estado relevante, identifique proprietário, fonte de verdade, quem pode ler/mutar, origem/derivação, lifetime, durabilidade, visibilidade, consistência e recuperação. Não trate projeção como autoridade. Evite armazenar novamente o que pode ser derivado de fonte confiável quando não houver razão.

State flow é a trajetória de transformação entre fronteiras; topology descreve localização e relações. Uma operação pode ser analisada conceitualmente como `(S, I, C) -> (S', O, E)` (estado, entrada, contexto, resultado, efeitos); isso não implica atomicidade, ausência de concorrência nem função pura. Represente efeitos intermediários e assíncronos quando pertinentes.

Exemplo hipotético Content Deck: formulário contém edição transitória; IndexedDB contém registro confirmado; lista apresenta uma projeção recuperável. Uma tentativa de gravação não equivale a persistência confirmada. Recarregar pode eliminar edição em memória e recuperar registros persistidos. Verifique código e regras vigentes antes de afirmar essas propriedades.

Registre apenas a topologia que explica decisões, falhas ou garantias da mudança. Indique fatos observados, inferências e decisões em separado.
