---
name: spec-verification
description: Definir e avaliar obrigações de verificação, cenários, oráculos, testes e evidências reproduzíveis com prioridade semântica a jornadas completas.
---
# Verification Engineering

**Acione** para definir ou avaliar a capacidade de demonstrar comportamentos, invariantes, qualidade, estado e sinais. Considere a obrigação em toda Change; use verificação existente quando suficiente.

- Recupere BR/QR, estados e OR autorizados. Identifique VR, cenários e oráculos antes de delegar a implementação correspondente. Um teste existente pode ser a fonte autoritativa; não duplique expectativas.
- Comece por fluxos reais completos relevantes; escolha a fronteira suficiente e complemente com integração, contrato, unidade, propriedades, modelo, simulação, acessibilidade, visual ou outras técnicas justificadas.
- Defina estado inicial, estímulo, condições, resultado, efeitos e oracle independente. Explicite o que é real, simulado e não demonstrado. Prefira checks determinísticos; avaliação independente quando proporcional.
- Avalie a sensibilidade dos testes, regressões, oráculos fracos, mocks inadequados, flakiness e mudanças de expectativa. Red/green quando viável, sem impor TDD universal. Não enfraqueça critérios para passar.
- Delegue testes/checks a executores ou execute checks autorizados via Specs; não altere implementação diretamente. Registre revisão, ambiente, comandos, resultados e lacunas. Não execução ou resultado inconclusivo não equivale a aprovação.

**Referências:** [estratégia e técnicas](references/verification-strategy.md), [cenários e oráculos](references/scenarios-oracles.md), [avaliação de evidência](references/evidence-evaluation.md).

**Saída:** VR, cenários, oráculos, evidências esperadas e resultados na seção Specs. Não crie relatórios separados por padrão. `spec-validation` audita o processo de engenharia, não as garantias do software.
