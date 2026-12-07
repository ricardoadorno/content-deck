---
name: spec-context
description: Contextualizar mudanças, investigar arquitetura e design, refinar impactos, preservar decisões e reconciliar conhecimento técnico durável.
---
# Context

## Contexto mínimo
Use AGENTS.md, definição Context, `docs/context.md`, a Change e as referências relevantes. Aprofunde design, arquitetura, contratos, fluxos, ADRs, migrations e código/testes conforme dúvida, risco ou discrepância. História completa não é leitura inicial.

## Operações (não sequenciais)
- **Fundar/reconciliar o ambiente:** quando o projeto for novo para o agente, use o mapa para localizar manifests, scripts, código e testes reais; revise as sementes de design, arquitetura e Changes. Confirme a integração da UI adotada no documento de Design, sem inventar exports ou versões. Registre somente fatos observados e proponha ajustes. Não crie scaffold ou execute mudanças por pressuposição.
- **Investigar:** localize implementação, padrões e autoridade; diferencie realidade observada, decisão vigente e proposta. Registre fontes e lacunas. Não presuma documentação atualizada.
- **Refinar:** confronte necessidade com o sistema; descreva fronteiras, impactos, dependências, restrições, alternativas e decisões. Consulte Product quando mudar significado/escopo; consulte Specs sobre viabilidade técnica. Não transforme proposta em aprovação.
- **Preservar:** mantenha contratos e padrões adequados; questione acoplamentos e inconsistências. Proponha checks mecânicos para regras críticas ou violações recorrentes; encaminhe realização a Specs.
- **Manter:** identifique drift, limitações, dívida e deficiências de ferramentas/feedback. Inicie Change técnica se útil, sem depender de Product para manutenção sem impacto de produto.
- **Reconciliar:** a partir de resultados verificados, atualize design, arquitetura, documentação, fluxos ou decisões pertinentes. Preserve distinção entre intenção futura, realidade atual e histórico. Não declare disponibilidade sem evidência.

## Escrita e comunicação
Edite apenas os artefatos sistêmicos de sua responsabilidade em `docs/` e sua seção Context; em Comunicação, acrescente mensagens próprias. Outras seções recebem propostas por consulta, nunca sobrescrita. Releia revisão atual, preserve contribuições e registre divergências. Referencie conhecimento, não o copie integralmente. Mantenha o mapa de contexto com links e responsáveis relevantes, sem assumir autoria sobre artefatos de Product ou Specs.

## Suficiência
Specs consegue localizar fontes, compreender restrições e identificar decisões resolvidas e pendências que afetam seu trabalho. Não exige desenho completo nem aprovação ritual. Decisões locais dentro dos contratos vigentes podem ser tomadas por Specs.
