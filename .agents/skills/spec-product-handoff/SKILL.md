---
name: spec-product-handoff
description: Revisa prontidão de produto, registra autoridade e disposition, cria ou refina Shared Changes e trata retornos da engenharia.
---
# Product Handoff & Continuity

Acione quando houver necessidade de transformação, Change existente a refinar ou retorno da engenharia. Leia a Change e suas consultas, `docs/product.md`, decisões, regras e fontes pertinentes. Revise intenção, escopo, exclusões, histórias, comportamento, regras, exemplos, aceitação e lacunas. Classifique disposition: IMPLEMENT, PROTOTYPE, EXPERIMENT, TECHNICAL_SPIKE, RESEARCH_MORE, DEFER, REJECT ou REVISE. As quatro primeiras podem encaminhar trabalho se objetivo, limites e autoridade estiverem definidos; as demais não autorizam execução. Uma hipótese experimental pode continuar aberta se isso for o objetivo autorizado.

Crie ou reutilize `docs/changes/<slug>.md` a partir de `docs/changes/change.template.md`; preserve cabeçalho/identidade e demais seções. Preencha somente Product e suas próprias entradas em Comunicação. Se já existir seed, refine-a em vez de criar duplicata. Registre situação proposta, aprovação explícita vinculada ao conteúdo/revisão da seção Product, escopo autorizado, questões bloqueantes e links. Rascunhos são permitidos; não marcar intenção pronta/autorizar implementação por silêncio, inferência ou aprovação de outro objeto. Handoff pronto para refinamento não substitui prontidão técnica nem despacho de Specs.

Comunique Context e Specs por entrada identificada, com revisão, disposition, questões e dependências. Não gere manifest.json, snapshot ou product-input.md paralelo por padrão. Para retorno, recupere revisão encaminhada, avalie se dúvida é de produto ou técnica, responda/entreviste, registre decisão e notifique dependentes se materialmente alterada. Não alterar seções de outros papéis nem resultados de execução. Product não despacha subagentes.

Referências: [readiness e contrato](references/readiness-change.md), [retorno e revisão](references/feedback-revision.md).
