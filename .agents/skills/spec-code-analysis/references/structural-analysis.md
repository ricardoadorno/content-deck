# Estrutura, fronteiras e precedentes

Comece por manifests, exports públicos, imports e arquivos locais ligados ao alvo. Verifique qual unidade possui semântica, dados e invariantes; uma pasta não implica autoridade. Distinga App (entrega), Module (capacidade) e Package (recurso composável); não force correspondência feature/módulo.

Trace dependências estáticas e consumidores, detecte ciclos entre fronteiras independentes e imports internos indevidos. Diferencie ciclos legítimos de runtime. Verifique convenções locais e contratos efetivamente utilizados antes de propor alterações. Procure composição direta e localização de acoplamento antes de abstrair.

No Content Deck, investigue versão e exports de `@deckjam/ui`, exemplos de uso, tokens e contratos acessíveis no ambiente; declare acesso indisponível se necessário. Não inferir existência de componente a partir do brief.

Saída: caminhos/símbolos, autoridade, dependências relevantes, precedentes e questões de design. Use Context para decisões transversais.
