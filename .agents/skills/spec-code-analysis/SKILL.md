---
name: spec-code-analysis
description: Investigar código, contratos, dependências, execução e impacto real de uma mudança sem alterar implementação.
---
# Code & System Investigation

**Acione** quando a realidade técnica, os precedentes, o impacto ou a causa de uma divergência forem desconhecidos. Use a Change e o mapa de Context; não faça inventário completo.

1. Localize entradas, símbolos, exports, consumidores e testes relacionados por busca seletiva. Confirme revisão e ambiente.
2. Trace o comportamento: chamadas, contratos, dados, efeitos, dependências e caminhos de falha. Separe contenção, imports, interação em runtime e autoridade.
3. Investigue precedentes, incluindo bibliotecas adotadas; no Content Deck confirme exports e integração reais de `@deckjam/ui`, sem presumir API nem criar wrapper preventivo.
4. Delimite impacto, regressões potenciais e divergências entre docs, código, testes e runtime. Diferencie fato observado, hipótese e proposta. Não trate código existente como intenção aprovada.
5. Retorne baseline localizado, referências precisas, impactos, lacunas e questões. Specs registra conclusões; Context recebe divergências sistêmicas.

**Referências sob demanda:** [estrutura e autoridade](references/structural-analysis.md), [comportamento e impacto](references/behavioral-impact.md).

**Limites:** investigação somente leitura, checks autorizados quando úteis; não implementar, reestruturar ou decidir arquitetura transversal. Prefira ferramentas determinísticas para fatos verificáveis. Se o repositório for grande, delegue investigação delimitada somente leitura e receba síntese com referências.
