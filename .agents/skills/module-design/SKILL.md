---
name: module-design
description: Localizar autoridade, operações, dependências e fronteiras; usar ao modificar estrutura ou contratos.
---

# module-design

1. Leia arquitetura atual e Spec §4–5. Comece pelo comportamento, não pela árvore.
2. Identifique quem possui regras, estado e invariantes; diferencie App, Module, Package.
3. Prefira composição explícita e uso direto de ferramentas localizado. Não adicione wrapper para independência hipotética.
4. Preserve contratos públicos, evite ciclos estáticos entre fronteiras independentes; loops de runtime podem ser legítimos.
5. Promova uma unidade somente por pressão concreta. Execute checks e testes de garantias afetadas.
