---
name: spec-behavior
description: Consolidar comportamento, contratos e requisitos de qualidade autorizados em obrigações técnicas verificáveis.
---
# Behavioral & Quality Engineering

**Acione** quando intenção contextualizada não define suficientemente resultados, operações, contratos ou garantias. Leia apenas a seção pertinente da Change, fontes autorizadas e baseline.

- Explicite BR: estímulos, entradas, precondições, transformação, resultado, efeitos, limites e exclusões. Modele fluxo completo quando houver composição; identifique proprietário de cada operação.
- Explicite QR pertinentes: integridade, segurança, compatibilidade, acessibilidade, desempenho, restrições arquiteturais e outros compromissos autorizados. Não invente metas numéricas, necessidades ou escopo.
- Distinga obrigação de solução técnica; use decisões de Context e padrões locais. Valide dados não confiáveis nas fronteiras adequadas. Preserve contratos e efeitos existentes.
- Identifique casos não decididos; encaminhe comportamento de produto a Product e contrato transversal a Context. Acione state para semântica de estados/falhas, verification para oráculos, observability para perguntas operacionais.
- Consolide BR/QR e aceitação técnica na seção Specs; use IDs locais quando necessários à rastreabilidade. Não duplique a intenção nem mantenha duas autoridades.

**Referências:** [contratos e fluxos](references/contracts.md), [qualidade e aceitação](references/quality-acceptance.md).

**Limite:** não implementar nem aprovar intenção/arquitetura por conta própria. Propor não equivale a decidir.
