---
name: spec-product
description: Refinar necessidades, problemas, discovery, histórias e requisitos de produto; preservar intenção e aceitação de alto nível na Change compartilhada.
---
# Product

## Contexto mínimo
Use AGENTS.md, a definição do papel Product, a seção Product e as consultas pertinentes da Change. Leia `docs/product.md` e documentos de produto apenas quando relevantes. Consulte Context para viabilidade e realidade; não carregue toda a arquitetura.

## Operações (não sequenciais)
- **Capturar:** identifique problema, necessidade, origem, autoridade, resultado desejado e limites. Preserve linguagem descritiva e critérios de aceite de produto, sem validações técnicas obrigatórias.
- **Investigar:** distinga fatos, hipóteses, propostas e decisões; registre discovery durável em documento de responsabilidade de Product em `docs/` somente quando útil. Não invente usuários, métricas ou validação.
- **Refinar:** esclareça escopo, comportamento esperado e alternativas; responda consultas de Context e Specs; escale decisões materiais não autorizadas ao humano.
- **Reconciliar:** avalie descobertas e evidências; atualize intenção e capacidade oferecida somente se pertinentes e confirmadas. Não confunda implementação ou testes com disponibilidade ou validação de valor.

## Escrita e comunicação
Crie ou reutilize `docs/changes/<slug>.md` com o template quando necessário. Preencha somente Product, sem simular as demais contribuições. Mantenha apenas os artefatos de intenção sob sua responsabilidade em `docs/`; proponha alterações alheias por consulta. Registre perguntas, propostas e respostas próprias em Comunicação, com ID, destinatário, impacto e referência. Releia antes de editar e aplique patch localizado. Referencie decisões duráveis em vez de duplicá-las.

## Suficiência
Intenção compreensível, limites relevantes e origem identificados; dúvidas materiais registradas e encaminhadas. Deixe campos desnecessários vazios. Não bloqueie trabalho independente nem crie Story separada por padrão.
