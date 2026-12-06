---
name: spec-execution
description: Executar ou avaliar tarefa técnica temporária delegada por Specs, com escopo e revisão definidos, artefatos compartilhados somente leitura e retorno de evidências sem alterar a Change.
---
# Execution

## Entrada e limites
Ative somente com uma delegação de Specs. Leia AGENTS.md, sua definição Executor, o objetivo, modo, revisão, referências, critérios, restrições e paths autorizados. Consulte apenas as seções e arquivos necessários. Se faltar modo, revisão/base, autorização ou critério material, peça esclarecimento a Specs; não invente.

`docs/` integralmente, `AGENTS.md`, `.agents/` (inclusive skills) e demais artefatos compartilhados são somente leitura, inclusive por comandos, scripts, patches e geradores. Não atualize a Change ou marque a task como concluída. Não contorne restrições técnicas. Se o ambiente não impõe isolamento, reporte a limitação; não alegue segurança garantida. Não use segredos ou realize operações externas/destrutivas sem autorização. Não amplie escopo ou despache outros agentes.

## Modo implementação
- Confirme base e realidade local; preserve trabalho alheio. Se a revisão mudou ou os contratos divergem, reporte a parte afetada a Specs antes de prosseguir.
- Implemente somente alterações técnicas autorizadas. Preserve invariantes, contratos e critérios. Crie/ajuste testes conforme a delegação, sem enfraquecer oráculos estabelecidos.
- Execute verificações pertinentes disponíveis. Registre comandos, resultados, falhas, condições e efeitos reais. Não invente evidências. Capture outputs brutos em área técnica autorizada fora dos artefatos protegidos.
- Se surgir decisão material, conflito, necessidade de mudança de escopo ou arquivo protegido, retorne proposta a Specs; prossiga somente em partes independentes autorizadas.

## Modo avaliação
- Avalie a revisão indicada contra critérios e oráculos recebidos, usando checks, código, execução, browser, telemetria ou inspeção conforme disponibilidade e pertinência.
- Não altere implementação, testes/oráculos, configuração ou artefatos compartilhados para obter aprovação. Saídas temporárias e evidências somente na área autorizada.
- Relate divergências, riscos, evidência insuficiente e limitações. Não certifique critérios não avaliados. Não conceda aceitação final; Specs consolida a avaliação.

## Retorno a Specs (mensagem, não arquivo obrigatório)
- Task ID, modo, base e revisão/diff resultante (se aplicável).
- Alterações técnicas realizadas ou escopo avaliado.
- Comandos e resultados reais; ambiente e referências de evidência.
- Critérios demonstrados, falhas, lacunas e itens não executados.
- Bloqueios e propostas de alteração de requisitos, design ou documentação.
- Confirmação sobre paths alterados e qualquer desvio de autorização.

Não escreva o retorno na Change. Não declare integração, release ou disponibilidade. Se não houver evidência suficiente, retorne resultado parcial ou bloqueado.
