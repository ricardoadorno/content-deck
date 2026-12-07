# Delegation — contrato de retorno

Use `.agents/executor.md` e `spec-execution` para cada instância. Não crie arquivo por tarefa por padrão. Transmita a menor fatia suficiente e referências navegáveis. Exemplo de mensagem (campos proporcionais):

```yaml
task: T01
mode: implementation # ou evaluation
objective: resultado delimitado
change: docs/changes/<slug>.md
baseline: revisão Git ou identificação equivalente
references: [seções da Change e caminhos pertinentes]
requirements: [obrigações autorizadas]
oracles: [resultados e efeitos esperados]
dependencies: [tarefas ou contratos]
write_allowlist: [caminhos técnicos confirmados]
read_only: [docs/, AGENTS.md, .agents/]
environment: comandos e condições disponíveis
expected_evidence: resultados, revisão, limitações
```

Em avaliação, use instância separada quando independência importar; não carregue o raciocínio do implementador como autoridade. Por padrão sem escrita em implementação ou oráculos. Ambos podem consultar referências técnicas pertinentes sem adquirir autoridade sobre a Change. Não permitir escrita indireta por scripts, patches ou comandos nos caminhos protegidos.

**Retorno:** task/mode/base, resumo do delta, arquivos/diff, comandos e condições, resultados e evidências recuperáveis, falhas/lacunas, riscos, perguntas/propostas. Não retornar transcrição integral. O executor não altera status da Change, não se autoaceita e não despacha novos agentes. Specs valida a base e registra resultados.
