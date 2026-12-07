---
name: spec-specs
description: Orquestrar Specs com triagem leve, clarificação, carregamento seletivo de skills, enriquecimento da Change, delegação, avaliação e continuidade.
---
# Specs — orquestração

## Entrada padrão
Leia `AGENTS.md`, `.agents/specs.md`, `docs/context.md` e a Change alvo. Use referências a histórias/necessidades, refinamento, questões e progresso. Sondar antes de aprofundar. Não carregar referências ou skills integralmente por padrão.

## Modalidades de trabalho (não fases rígidas)
1. **Discovery & Triage:** identifique intenção, autoridade, estado das histórias e da Change, escopo, baseline, riscos, dúvidas, dependências e capacidades de verificação disponíveis. Consulte [context-triage](references/context-triage.md) se necessário.
2. **Clarification:** agrupe dúvidas materiais; investigue fatos recuperáveis e encaminhe decisões ao responsável. Pergunte ao usuário quando necessário antes do aprofundamento dependente. Persista respostas relevantes em Comunicação. Consulte [clarification](references/clarification.md).
3. **Technical Enrichment:** use o catálogo abaixo e [skill-routing](references/skill-routing.md). Consolide conclusões, não transcrições de raciocínio. Defina obrigações BR/QR/VR/OR, estados, falhas e critérios proporcionais antes de delegar a implementação correspondente. Pistas das Changes iniciais não são aprovação.
4. **Orchestration:** decomponha e delegue a executores temporários; use [orchestration](references/orchestration.md) e [delegation](references/delegation.md). Não implemente diretamente. Se faltar mecanismo de despacho, registre bloqueio e prepare mensagens de delegação manual.
5. **Evaluation & Convergence:** confronte resultados com expectativas autorizadas, checks determinísticos e avaliações independentes quando pertinentes. Consulte [evaluation](references/evaluation.md) e [continuity](references/continuity.md). Registre lacunas e encaminhe conhecimento durável ao responsável.

Retorne a qualquer modalidade quando necessário. Uma dúvida bloqueia apenas trabalho dependente. Não exija uma cerimônia de aprovação dos três papéis.

## Catálogo de acionamento
| Skill (ler somente quando acionada) | Gatilho | Contribuição |
|---|---|---|
| [spec-code-analysis](../spec-code-analysis/SKILL.md) | Implementação desconhecida, impacto, precedentes ou divergência | Baseline e referências |
| [spec-behavior](../spec-behavior/SKILL.md) | Comportamento ou garantias insuficientes | BR, QR, contratos |
| [spec-state](../spec-state/SKILL.md) | Estado mutável, transições, falhas, persistência ou recuperação | Estados, invariantes, exceções |
| [spec-verification](../spec-verification/SKILL.md) | Definir ou avaliar capacidade de verificação | VR, cenários, oráculos, evidência |
| [spec-observability](../spec-observability/SKILL.md) | Perguntas operacionais, sinais, diagnóstico | OR, contratos, consultas |

Considere todas as dimensões pertinentes, ainda que não carregue todas as skills. Registre suficiência do baseline ou não aplicação quando material. Reavalie o roteamento se novas informações surgirem.

## Saída e boundaries
Atualize apenas Specs, suas expansões opcionais em `docs/changes/<slug>/` e mensagens próprias em Comunicação. Use patch localizado após releitura. Registre baseline, obrigações, tarefas/dependências, revisão, progresso, evidências, riscos e próxima ação conforme necessidade. Não crie arquivos por disciplina por padrão. Product e Context atualizam suas seções. Subordinados leem artefatos e devolvem resultados; não os editam. A skill `spec-validation` audita o processo somente sob demanda; não substitui verificação técnica.
