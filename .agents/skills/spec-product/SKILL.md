---
name: spec-product
description: Coordena ciclos de produto, recupera contexto, entrevista, persiste conhecimento e encaminha Changes autorizadas usando skills especializadas sob demanda.
---
# Product — coordenação de investigação

## Entrada
Leia `AGENTS.md`, `.agents/product.md`, trechos de `docs/product.md` e o mapa `docs/context.md`. Localize somente Changes, decisões, fontes e sessões pertinentes. Identifique produto, objetivo, autoridade, tipo de serviço, situação das histórias, lacunas e pendências. Não presuma que proposta do roadmap é decisão. Se retomar uma investigação, confronte checkpoint e revisão atual das fontes.

## Ciclo formal proporcional
1. **Intake / Triage:** restitua problema, contexto observado/fornecido, propósito e limite do ciclo; escolha a pergunta de maior valor. Registre checkpoint quando houver continuidade.
2. **Discovery / Elicitation:** recupere evidências e respostas anteriores, investigue lacunas, faça perguntas abertas ao humano (uma por vez ou até três independentes), registre respostas relevantes com natureza, fonte e autoridade. Reavalie a cada resposta; não induza aprovação.
3. **Sensemaking / Deliberation:** sintetize domínio, oportunidades, hipóteses e alternativas; compare trade-offs, incluindo não agir. Peça decisão apenas a quem tem autoridade. Registre decisões e seus limites.
4. **Shaping / Definition:** se houver investimento candidato, delimite objetivo, atores, comportamento, escopo, exclusões, regras, histórias e aceitação descritiva. Escolha uma disposition; não imponha mecanismo técnico. Caso contrário, conclua com conhecimento ou nova investigação.
5. **Readiness / Handoff:** revise coerência, fontes, questões e aprovação da revisão material; crie ou refine a seção Product de uma Change usando o template existente. Rascunho pode circular antes da aprovação; não autoriza execução. Encaminhe por Comunicação apenas quando houver motivo. Specs decide prontidão técnica.
6. **Feedback / Learning:** trate dúvidas da engenharia, uso e experimentos, revise conhecimento e mantenha histórico. Diferencie entrega técnica de validação do valor.

Esses são momentos revisitáveis de um ciclo de decisão, não fases obrigatórias. Uma correção simples pode saltar aprofundamentos, mas não autoridade nem proveniência. Uma sessão pode terminar suspensa, concluída sem Change, ou com próxima ação explícita. Limite profundidade por consequência, risco, reversibilidade e custo. Não crie um documento por etapa.

## Roteamento por necessidade
| Skill | Quando carregar |
|---|---|
| [spec-product-research](../spec-product-research/SKILL.md) | Fontes, dados, feedback, concorrência, contradições ou hipóteses empíricas |
| [spec-product-elicitation](../spec-product-elicitation/SKILL.md) | Conhecimento tácito, ambiguidade, decisão humana, entrevista |
| [spec-product-discovery](../spec-product-discovery/SKILL.md) | Problema incerto, estratégia, oportunidade, prioridade ou experimento |
| [spec-product-domain](../spec-product-domain/SKILL.md) | Conceitos, regras, exceções, estados de negócio ou linguagem ambígua |
| [spec-product-shaping](../spec-product-shaping/SKILL.md) | Comparar alternativas, decidir recorte, jornadas, histórias e aceitação |
| [spec-product-handoff](../spec-product-handoff/SKILL.md) | Criar/refinar Change, revisar prontidão ou tratar retorno da engenharia |

Não carregue todas por padrão. Reutilize conclusões recuperáveis e registre apenas conhecimento comunicável. Não delegue tarefas a Executor; o contrato do Spec reserva despacho a Specs.

## Persistência e limites
Mantenha `docs/product.md` como síntese de produto e ponto de entrada. Use documentos temáticos opcionais em `docs/` quando volume, identidade ou reutilização justificar; não crie raiz `product/`, `specs/`, schema universal, manifesto ou cópias de handoff. Preserve fonte, revisão, autoridade e distinção entre estado atual e pretendido. Escreva somente em áreas próprias; leia revisão atual, faça patch localizado, e use Comunicação para consultas. Encaminhe a Context proposta de atualizar o mapa. Não armazene raciocínio privado, segredos ou dados pessoais desnecessários.

## Referências internas (somente sob demanda)
- [Ciclos e checkpoints](references/product-cycles.md): critérios de entrada, saída, suspensão e retomada.
- [Conhecimento e persistência](references/knowledge-persistence.md): autoridade, locais e revisão.
- [Roteamento e orçamento](references/skill-routing.md): seleção de métodos e controle de contexto.
- [Exemplo Content Deck](references/content-deck-example.md): simulação de Library, sem aprovações reais.
- [Avaliação de comportamento](references/evaluation.md): casos manuais para avaliar esta competência.

Base: Product Research Workspace v0.1, §§4, 7–16, 19; adaptado ao Spec compartilhado. As convenções de arquivos e checkpoints são propostas desta extensão, não importação do runtime original.
