# Skill Routing

Selecione pela lacuna, não pelo nome da tarefa. A descrição de uma skill basta para decidir se é relevante; leia seu SKILL.md e somente as referências necessárias. Uma análise pode revelar outra necessidade. Não carregue todas por padrão.

| Situação | Candidatas | Observação |
|---|---|---|
| Ajuste visual | code-analysis, behavior, verification | Considerar estado e observabilidade; baseline pode bastar |
| Cadastro/persistência | code-analysis, behavior, state, verification, observability | Aprofundar falhas e recuperação |
| Migração | code-analysis, behavior, state, verification, observability | Integridade, compatibilidade, reversão ou recuperação |
| Bug de estado | code-analysis, state, verification | behavior e observability se houver lacunas |
| Incidente | code-analysis, state, verification, observability | Preservar expectativas; não assumir causa |
| Documentação | code-analysis se necessário | Verificação documental; OR pode não se aplicar |

Registre na Change apenas conclusões, referências e justificativas materiais de suficiência/lacuna, não uma lista burocrática de todas as skills usadas. Se a revisão muda, releia as partes afetadas e descarte conclusões superadas. Contexto de sessão não é fonte autoritativa.
